import { readdir } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { hash } from "canonical-json/hash";
import { isModDefinition } from "./mod.ts";
import type { Mod, ModBase, ModDefinition } from "./mod.ts";
import { getPreviousMods } from "./previous-mods.ts";
import { validateModExtracts } from "./validate-extracts.ts";

const modsFolder = join(import.meta.dirname, "mods");

type BuiltMods = {
	mods: Mod[];
	failedModIds: Set<string>;
};

export async function buildMods(): Promise<BuiltMods> {
	const entries = await readdir(modsFolder, { withFileTypes: true });

	const unexpectedFiles = entries.filter(
		(entry) => !entry.isFile() || !entry.name.endsWith(".ts"),
	);
	if (unexpectedFiles.length > 0) {
		throw new Error(
			`Only .ts mod files are allowed in ${modsFolder}, found: ${unexpectedFiles
				.map((entry) => entry.name)
				.join(", ")}`,
		);
	}

	const fileNames = entries.map((entry) => entry.name).sort();
	const definitions = new Map<
		string,
		{ file: string; definition: ModDefinition }
	>();

	for (const fileName of fileNames) {
		const modUrl = pathToFileURL(join(modsFolder, fileName));

		let module: Record<string, unknown>;
		try {
			module = await import(modUrl.href);
		} catch (error) {
			throw new Error(`Failed to load mod file ${fileName}: ${error}`);
		}

		const exportNames = Object.keys(module);
		if (exportNames.length !== 1 || exportNames[0] !== "default") {
			throw new Error(
				`${fileName}: mod files must export only a default mod, found exports: ${exportNames.join(", ")}`,
			);
		}

		const definition = module.default;
		if (!isModDefinition(definition)) {
			throw new Error(
				`${fileName}: default export must be wrapped in defineMod()`,
			);
		}

		const existing = definitions.get(definition.id);
		if (existing) {
			throw new Error(
				`${fileName}: mod id "${definition.id}" is already used by ${existing.file}`,
			);
		}

		definitions.set(definition.id, { file: fileName, definition });
	}

	const previousById = new Map(
		(await getPreviousMods()).map((mod) => [mod.id, mod]),
	);
	const mods: Mod[] = [];
	const failedModIds = new Set<string>();

	for (const { file, definition } of definitions.values()) {
		try {
			const mod: ModBase = {
				...(await definition.build()),
				id: definition.id,
			};
			await validateModExtracts(mod, previousById.get(definition.id));
			mods.push({ ...mod, hash: hash(mod) });
		} catch (error) {
			failedModIds.add(definition.id);
			console.error(
				`Failed to update mod ${definition.id} (${file}): ${error instanceof Error ? error.message : String(error)}`,
			);

			const previous = previousById.get(definition.id);

			if (previous) {
				console.warn(`Keeping previous version of mod ${definition.id}`);
				mods.push(previous);
			} else {
				console.warn(
					`Skipping new mod ${definition.id} because it has no previous version`,
				);
			}
		}
	}

	return { mods, failedModIds };
}
