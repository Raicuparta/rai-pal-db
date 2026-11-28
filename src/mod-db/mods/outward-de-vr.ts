import { defineMod } from "../mod.ts";

export default defineMod("outward-de-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["794260", "983420"],
		Gog: [
			"1091409855",
			"2147483078",
			"1077792303",
			"1821002034",
			"1181883665",
			"1427038628",
		],
		Epic: ["b9fcb93638bc4ff4baa77cc0a71ded42"],
	},
	title: "Outward DE VR",
	author: "CompoundVR / cybensis",
	website: "https://compoundvr.com/games/outward/",
	description: "Outward DE VR mod with full motion controls.",
}));
