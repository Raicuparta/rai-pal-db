import { defineMod } from "../mod.ts";

export default defineMod("morrowind-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["22320"],
	},
	title: "Morrowind VR",
	author: "madsbuvi",
	website: "https://github.com/madsbuvi/openmw/releases",
	description: "Morrowind VR mod with full motion controls.",
}));
