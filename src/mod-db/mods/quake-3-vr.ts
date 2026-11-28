import { defineMod } from "../mod.ts";

export default defineMod("quake-3-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["2200"],
	},
	title: "Quake 3 VR",
	author: "RippeR37",
	website: "https://ripper37.github.io/q3vr/",
	description: "Quake 3 VR mod with full motion controls.",
}));
