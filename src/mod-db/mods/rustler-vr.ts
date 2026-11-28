import { defineMod } from "../mod.ts";

export default defineMod("rustler-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["844260"],
		Gog: ["2058719826"],
	},
	title: "Rustler VR",
	author: "King-EJ",
	website: "https://github.com/King-EJ/Rustler-VR",
	description: "Rustler VR mod with full motion controls.",
}));
