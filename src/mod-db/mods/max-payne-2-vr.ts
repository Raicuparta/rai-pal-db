import { defineMod } from "../mod.ts";

export default defineMod("max-payne-2-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["12150"],
	},
	title: "Max Payne 2 VR",
	author: "evilSheep / betotron",
	website: "https://github.com/evilSheep/max-payne-2-vr",
	description: "Max Payne 2 VR mod with full motion controls.",
}));
