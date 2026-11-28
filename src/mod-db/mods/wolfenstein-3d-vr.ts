import { defineMod } from "../mod.ts";

export default defineMod("wolfenstein-3d-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["2270"],
	},
	title: "Wolfenstein 3D VR",
	author: "Ben McLean",
	website: "https://benmclean.itch.io/wolfsharp",
	description: "Wolfenstein 3D VR mod with full motion controls.",
}));
