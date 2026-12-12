import type { ModBase, ModPath } from "../mod.ts";
import { sharedModFolder } from "../paths.ts";

const base = {
	tags: ["everyone", "everyone-players"],
	title: "Everyone",
	author: "Raicuparta",
	website: "https://github.com/Raicuparta/everyone-client",
	description: "Universal multiplayer with proximity voice chat.",
} satisfies Pick<
	ModBase,
	"tags" | "title" | "author" | "website" | "description"
>;

/**
 * Shared mod data and paths for the Everyone clients.
 *
 * @param nativeFolder The `native` folder of the Everyone client for the current engine.
 */
export function everyoneModBase(nativeFolder: string) {
	const config: ModPath = {
		path: `${nativeFolder}/my-config.json`,
		type: "File",
	};

	const sceneDumps: ModPath = {
		path: `${nativeFolder}/scene-dumps`,
		type: "Folder",
	};

	const sharedSettings: ModPath = {
		path: `${sharedModFolder("everyone")}/global-settings.json`,
		type: "File",
	};

	return {
		base,
		paths: {
			config,
			sceneDumps,
			sharedSettings,
		},
	};
}
