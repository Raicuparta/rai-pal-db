import { defineMod } from "../mod.ts";

export default defineMod("far-cry-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["13520"],
	},
	title: "Far Cry VR",
	author: "fholger",
	website: "https://github.com/fholger/farcry_vrmod",
	description: "Far Cry VR mod with full motion controls.",
}));
