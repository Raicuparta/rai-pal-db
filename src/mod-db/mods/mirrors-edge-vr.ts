import { defineMod } from "../mod.ts";

export default defineMod("mirrors-edge-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["17410"],
		Gog: ["1893001152"],
		Epic: ["e942018b506d4cfc98c10d92bc9f9a53"],
	},
	title: "Mirror's Edge VR",
	author: "LetsGoSportsTeam",
	website: "https://github.com/letsgosportsteam/mirrors-edge-vr-mod",
	description: "Mirror's Edge VR mod with full motion controls.",
}));
