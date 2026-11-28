import { defineMod } from "../mod.ts";

export default defineMod("red-faction-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["20530"],
	},
	title: "Red Faction VR",
	author: "CactusVRStudios",
	website: "https://github.com/CactusVRStudios/alpinefactionVR",
	description: "Red Faction VR mod with full motion controls.",
}));
