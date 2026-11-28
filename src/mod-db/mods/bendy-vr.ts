import { defineMod } from "../mod.ts";

export default defineMod("bendy-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["622650", "622661", "622660", "730000"],
		Gog: ["1351324631"],
	},
	title: "Bendy VR",
	author: "StrikeZoneVR / Team Beef",
	website: "https://github.com/StrikeZoneVR-hub/InkVR",
	description: "Bendy VR mod with full motion controls.",
}));
