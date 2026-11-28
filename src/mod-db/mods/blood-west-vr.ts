import { defineMod } from "../mod.ts";

export default defineMod("blood-west-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["1587130", "3158590"],
		Gog: ["1901494026", "1732956308", "1556560608"],
		Epic: ["8122ff0d6f8244eda9ea0e90c464cd38"],
	},
	title: "Blood West VR",
	author: "King-EJ",
	website: "https://github.com/King-EJ/Blood-West-VR",
	description: "Blood West VR mod with full motion controls.",
}));
