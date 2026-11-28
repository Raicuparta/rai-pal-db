import { defineMod } from "../mod.ts";

export default defineMod("bannerlord-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["261550"],
	},
	title: "Mount & Blade II: Bannerlord VR",
	author: "NotLooky",
	website: "https://github.com/NotLooky/BannerlordVR",
	description: "Mount & Blade II: Bannerlord VR mod with full motion controls.",
}));
