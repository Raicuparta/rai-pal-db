import { defineMod } from "../mod.ts";

export default defineMod("blood-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["299030"],
	},
	title: "Blood VR",
	author: "Game Or Die",
	website: "https://github.com/GameOrDie007/RazeXR-PCVR",
	description: "Blood VR mod with full motion controls.",
}));
