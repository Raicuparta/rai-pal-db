import { defineMod } from "../mod.ts";

export default defineMod("doom-2-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["2300"],
		Gog: ["1426071866"],
	},
	title: "Doom 2 VR",
	author: "hh79",
	website: "https://github.com/hh79/gzdoomvr",
	description: "Doom 2 VR mod with full motion controls.",
}));
