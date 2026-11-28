import { defineMod } from "../mod.ts";

export default defineMod("half-life-2-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["658920"],
	},
	title: "Half-Life 2 VR",
	author: "fholger",
	website: "https://store.steampowered.com/app/658920/",
	description: "Half-Life 2 VR mod with full motion controls.",
}));
