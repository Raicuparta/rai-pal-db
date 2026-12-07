import type { ModBase, ModData, ModPath } from "../mod.ts";
import { sharedModFolder } from "../paths.ts";
import { bepinexConfigPath } from "./bepinex-paths.ts";
import { configDownload, type ConfigModOptions } from "./config-database.ts";

const configFileName = "raicuparta.everyone.json";

const sharedSettingsPath: ModPath = {
	path: `${sharedModFolder("everyone")}/global-settings.json`,
	type: "File",
};

export const everyone = {
	base: {
		tags: ["everyone", "everyone-players"],
		title: "Everyone",
		author: "Raicuparta",
		website: "https://github.com/Raicuparta/everyone-client",
		description: "Universal multiplayer with proximity voice chat.",
	} satisfies Pick<
		ModBase,
		"tags" | "title" | "author" | "website" | "description"
	>,

	paths: {
		unityConfig(): string {
			return bepinexConfigPath(configFileName);
		},
		godotConfig(modFolder: string): string {
			return `${modFolder}/${configFileName}`;
		},
		unrealConfig(modFolder: string): string {
			return `${modFolder}/scripts/${configFileName}`;
		},
		sharedSettings(): ModPath {
			return sharedSettingsPath;
		},
	},

	async config({
		gameSlug,
		gameName,
		gameIds,
		author = "Raicuparta",
	}: ConfigModOptions & { author?: string }): Promise<ModData> {
		const destination = everyone.paths.unityConfig();

		return {
			...everyone.base,
			tags: ["everyone-config"],
			author,
			gameIds,
			title: `Everyone Config for ${gameName}`,
			description: `Recommended Everyone config for ${gameName}.`,
			download: await configDownload(`everyone/${gameSlug}.json`),
			install: {
				installKind: "PerGame",
				dependencyOnly: true,
				copy: [{ destination }],
			},
			paths: [{ path: destination, type: "File" }],
		};
	},
};
