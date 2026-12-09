import type { ModBase, ModPath } from "../mod.ts";
import { sharedModFolder } from "../paths.ts";

const configFileName = "my-config.json";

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
		unityConfig(modFolder: string, clientFolder: string): string {
			return `${modFolder}/${clientFolder}/native/${configFileName}`;
		},
		godotConfig(modFolder: string): string {
			return `${modFolder}/native/${configFileName}`;
		},
		unrealConfig(modFolder: string): string {
			return `${modFolder}/scripts/native/${configFileName}`;
		},
		sharedSettings(): ModPath {
			return sharedSettingsPath;
		},
	},
};
