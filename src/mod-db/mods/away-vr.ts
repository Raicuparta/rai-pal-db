import { defineMod } from "../mod.ts";

export default defineMod("away-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["573110"],
		Gog: ["2049669635"],
	},
	title: "AWAY VR",
	author: "Pk-c",
	website: "https://github.com/Pk-c/AwayVR",
	description: "AWAY VR mod with full motion controls.",
}));
