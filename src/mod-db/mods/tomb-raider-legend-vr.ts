import { defineMod } from "../mod.ts";

export default defineMod("tomb-raider-legend-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["7000"],
	},
	title: "Tomb Raider: Legend VR",
	author: "RototRobot",
	website: "https://github.com/RototRobot/Tomb-Raider-Legend-VR-Port",
	description: "Tomb Raider: Legend VR mod with full motion controls.",
}));
