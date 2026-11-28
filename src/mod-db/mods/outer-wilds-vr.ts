import { defineMod } from "../mod.ts";

export default defineMod("outer-wilds-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["753640", "1622100"],
		Epic: ["c1c2d06bb0b24b7cb820e8e03ae5c3d2"],
	},
	title: "NomaiVR",
	author: "Raicuparta & Artum",
	website: "https://outerwildsmods.com/mods/nomaivr/",
	description: "Outer Wilds VR mod with full motion controls.",
}));
