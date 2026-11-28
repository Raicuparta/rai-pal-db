import { defineMod } from "../mod.ts";

export default defineMod("heretic-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["2390"],
	},
	title: "Heretic VR",
	author: "hh79",
	website: "https://github.com/hh79/gzdoomvr",
	description: "Heretic VR mod with full motion controls.",
}));
