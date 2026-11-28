import { defineMod } from "../mod.ts";

export default defineMod("my-friendly-neighborhood-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["1574260"],
		Epic: ["d84808f282b84dcbabf5a2600933ff60"],
	},
	title: "My Friendly Neighborhood VR",
	author: "LeviGaming1248",
	website: "https://github.com/LeviGaming1248/MyFriendlyNeighborhoodVR",
	description: "My Friendly Neighborhood VR mod with full motion controls.",
}));
