import { defineMod } from "../mod.ts";

export default defineMod("half-life-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["1908720"],
	},
	title: "Half-Life VR",
	author: "Max Vollmer",
	website: "https://store.steampowered.com/app/1908720/HalfLife_VR_Mod/",
	description: "Half-Life VR mod with full motion controls.",
}));
