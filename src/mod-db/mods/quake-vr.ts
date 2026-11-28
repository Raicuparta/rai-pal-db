import { defineMod } from "../mod.ts";

export default defineMod("quake-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["2310"],
	},
	title: "Quake VR",
	author: "Vittorio Romeo / GameOrDie007",
	website: "https://github.com/vittorioromeo/quakevr",
	description: "Quake VR mod with full motion controls.",
}));
