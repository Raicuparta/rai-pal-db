import { defineMod } from "../mod.ts";

export default defineMod("alba-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["1337010"],
		Gog: ["1892014768"],
		Epic: ["3297b71137cf46e0ac5ad35683787eb6"],
	},
	title: "Alba VR",
	author: "wouterpleizier",
	website: "https://github.com/wouterpleizier/AlbaVR",
	description: "Alba VR mod.",
}));
