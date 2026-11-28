import { defineMod } from "../mod.ts";

export default defineMod("hexen-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["2360"],
	},
	title: "Hexen VR",
	author: "hh79",
	website: "https://github.com/hh79/gzdoomvr",
	description: "Hexen VR mod with full motion controls.",
}));
