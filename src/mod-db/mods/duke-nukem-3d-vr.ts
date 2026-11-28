import { defineMod } from "../mod.ts";

export default defineMod("duke-nukem-3d-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["434050", "225140"],
	},
	title: "Duke Nukem 3D VR",
	author: "Game Or Die",
	website: "https://github.com/GameOrDie007/RazeXR-PCVR",
	description: "Duke Nukem 3D VR mod with full motion controls.",
}));
