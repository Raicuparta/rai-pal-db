import { defineMod } from "../mod.ts";

export default defineMod("balatro-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["2379780"],
	},
	title: "Balatro VR",
	author: "Under the VRadar",
	website: "https://github.com/alextreumer/BalatroVRMod",
	description: "Balatro VR mod with full motion controls.",
}));
