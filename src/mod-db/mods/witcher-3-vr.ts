import { defineMod } from "../mod.ts";

export default defineMod("witcher-3-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["292030"],
	},
	title: "Witcher 3 VR",
	author: "tig3rmast3r",
	website: "https://github.com/tig3rmast3r/witcher3-vr",
	description: "Witcher 3 VR mod.",
}));
