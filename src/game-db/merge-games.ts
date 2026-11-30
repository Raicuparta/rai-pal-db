import type { Engine, Game, IdMap } from "./game.ts";
import type { GameIdKind } from "../common/game-provider.ts";
import {
	getAllNormalizedTitles,
	getPrimaryNormalizedTitle,
} from "./normalized-title.ts";

function findConnectedComponents(games: Game[]): Game[][] {
	const idToGamesMap = new Map<string, Game[]>();
	const visited = new Set<Game>();
	const components: Game[][] = [];

	function getKey(idKind: GameIdKind, id: string): string {
		return `${idKind}\0${id}`;
	}

	// Helper function to perform DFS and find all connected nodes
	function dfs(game: Game, component: Game[]): void {
		visited.add(game);
		component.push(game);

		for (const [idKind, idSet] of Object.entries(game.ids) as [
			GameIdKind,
			Set<string> | undefined,
		][]) {
			for (const id of idSet ?? []) {
				for (const connectedGame of idToGamesMap.get(getKey(idKind, id)) ?? []) {
					if (!visited.has(connectedGame)) {
						dfs(connectedGame, component);
					}
				}
			}
		}
	}

	// Populate idToGamesMap to quickly find connections
	games.forEach((game) => {
		for (const [idKind, idSet] of Object.entries(game.ids) as [
			GameIdKind,
			Set<string> | undefined,
		][]) {
			for (const id of idSet ?? []) {
				const key = getKey(idKind, id);
				const gamesForId = idToGamesMap.get(key) ?? [];
				gamesForId.push(game);
				idToGamesMap.set(key, gamesForId);
			}
		}
	});

	// Find all connected components
	games.forEach((game) => {
		if (!visited.has(game)) {
			const component: Game[] = [];
			dfs(game, component);
			components.push(component);
		}
	});

	return components;
}

function mergeAllEngines(
	enginesA: Engine[] | undefined,
	enginesB: Engine[] | undefined,
): Engine[] | undefined {
	const mergedEngines: Engine[] = [];
	const allEngines = [...(enginesA ?? []), ...(enginesB ?? [])];
	for (const engine of allEngines) {
		if (
			mergedEngines.some(
				(mergedEngine) =>
					mergedEngine.brand === engine.brand &&
					mergedEngine.version === engine.version,
			)
		) {
			continue;
		}

		if (
			!engine.version &&
			mergedEngines.some((mergedEngine) => mergedEngine.brand === engine.brand)
		) {
			continue;
		}

		const engineWithSameBrand = mergedEngines.find(
			(mergedEngine) =>
				mergedEngine.brand === engine.brand && !mergedEngine.version,
		);
		if (engineWithSameBrand) {
			engineWithSameBrand.version = engine.version;
			continue;
		}

		mergedEngines.push(engine);
	}

	if (mergedEngines.length === 0) return undefined;

	return mergedEngines;
}

function hasEngineData(component: Game[]): boolean {
	return component.some((game) => game.engines && game.engines.length > 0);
}

function getPrimaryTitles(component: Game[]): Set<string> {
	const titles = new Set<string>();
	for (const game of component) {
		if (!game.title) continue;
		const primaryTitle = getPrimaryNormalizedTitle(game.title);
		if (primaryTitle) titles.add(primaryTitle);
	}
	return titles;
}

// Components without engine data (usually Epic/Xbox store entries) don't need
// to become separate rows in the DB. Attach them to an engine component when
// exactly one of their title variants matches a primary title of that component.
// This keeps e.g. DLC/add-on store entries attached to their base game, without
// letting aggressive variants merge two different engine-bearing games.
function attachComponentsWithoutEngines(
	components: Game[][],
	variantsByGame: Map<Game, Set<string>>,
): Game[][] {
	const primaryToEngineComponents = new Map<string, Set<number>>();

	components.forEach((component, index) => {
		if (!hasEngineData(component)) return;
		for (const title of getPrimaryTitles(component)) {
			const engineComponents = primaryToEngineComponents.get(title) ?? new Set();
			engineComponents.add(index);
			primaryToEngineComponents.set(title, engineComponents);
		}
	});

	const mergedComponents = [...components];

	components.forEach((component, index) => {
		if (hasEngineData(component) || component.length === 0) return;

		const candidates = new Set<number>();
		for (const game of component) {
			for (const variant of variantsByGame.get(game) ?? []) {
				for (const engineComponentIndex of
					primaryToEngineComponents.get(variant) ?? []) {
					candidates.add(engineComponentIndex);
				}
			}
		}

		if (candidates.size !== 1) return;

		const [targetIndex] = candidates;
		mergedComponents[targetIndex].push(...component);
		mergedComponents[index] = [];
	});

	return mergedComponents.filter((component) => component.length > 0);
}

function getHardIds(component: Game[]): IdMap {
	const ids: IdMap = {};
	for (const game of component) {
		for (const [idKind, idSet] of Object.entries(game.ids) as [
			GameIdKind,
			Set<string> | undefined,
		][]) {
			if (idKind === "NormalizedTitle") continue;
			for (const id of idSet ?? []) {
				const idsForKind = ids[idKind] ?? new Set();
				idsForKind.add(id);
				ids[idKind] = idsForKind;
			}
		}
	}
	return ids;
}

export function mergeGames(games: Game[]): Game[] {
	const variantsByGame = new Map<Game, Set<string>>();

	// First pass: only exact primary titles are used as merge keys.
	for (const game of games) {
		if (!game.title) {
			delete game.ids.NormalizedTitle;
			continue;
		}

		const allVariants = getAllNormalizedTitles(game.title);
		variantsByGame.set(game, allVariants);

		const primaryTitle = getPrimaryNormalizedTitle(game.title);
		game.ids.NormalizedTitle = primaryTitle
			? new Set([primaryTitle])
			: undefined;
	}

	const primaryComponents = findConnectedComponents(games);
	const components = attachComponentsWithoutEngines(
		primaryComponents,
		variantsByGame,
	);

	// Only keep a non-primary variant when it identifies exactly one final
	// component. Otherwise it is ambiguous and would either create duplicate
	// normalized IDs or match the wrong game.
	const variantCounts = new Map<string, number>();
	for (const component of components) {
		const variants = new Set<string>();
		for (const game of component) {
			for (const variant of variantsByGame.get(game) ?? []) {
				variants.add(variant);
			}
		}
		for (const variant of variants) {
			variantCounts.set(variant, (variantCounts.get(variant) ?? 0) + 1);
		}
	}

	return components.map((connectedGames) => {
		let mergedGame: Game = connectedGames[0];
		for (const game of connectedGames.slice(1)) {
			mergedGame = {
				ids: {},
				title: mergedGame.title || game.title,
				engines: mergeAllEngines(mergedGame.engines, game.engines),
				releaseDate: mergedGame.releaseDate ?? game.releaseDate,
			};
		}

		const ids = getHardIds(connectedGames);
		const normalizedTitles = getPrimaryTitles(connectedGames);
		for (const game of connectedGames) {
			for (const variant of variantsByGame.get(game) ?? []) {
				if (
					!normalizedTitles.has(variant) &&
					variantCounts.get(variant) === 1
				) {
					normalizedTitles.add(variant);
				}
			}
		}
		if (normalizedTitles.size > 0) {
			ids.NormalizedTitle = normalizedTitles;
		}

		return {
			...mergedGame,
			ids,
		};
	});
}
