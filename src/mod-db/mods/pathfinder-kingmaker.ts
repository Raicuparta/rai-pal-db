import { defineMod } from "../mod.ts";

export default defineMod("pathfinder-kingmaker", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: [
			"640820",
			"1041820",
			"965950",
			"951520",
			"947090",
			"945272",
			"945271",
			"945270",
			"937800",
			"900448",
			"900447",
			"900446",
			"900445",
			"900444",
			"900443",
			"900442",
			"900441",
			"900440",
		],
		Gog: ["1127581981", "1229613329", "2113123723", "1432782902"],
		Epic: ["9f6257d9cfa04686917b7a3980703219"],
	},
	title: "VRMaker",
	author: "PinkMilkProductions",
	website: "https://github.com/PinkMilkProductions/VRMaker",
	description: "Pathfinder: Kingmaker VR mod with full motion controls.",
}));
