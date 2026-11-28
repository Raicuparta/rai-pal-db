import { defineMod } from "../mod.ts";

export default defineMod("gothic-3-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["39500"],
		Gog: ["1207658986"],
	},
	title: "Gothic 3 VR",
	author: "PeCOS2k5",
	website: "https://github.com/PeCOS2k5/Gothic3VR-Releases",
	description: "Gothic 3 VR mod with full motion controls.",
}));
