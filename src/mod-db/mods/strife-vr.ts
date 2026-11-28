import { defineMod } from "../mod.ts";

export default defineMod("strife-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["317040"],
	},
	title: "Strife VR",
	author: "hh79",
	website: "https://github.com/hh79/gzdoomvr",
	description: "Strife VR mod with full motion controls.",
}));
