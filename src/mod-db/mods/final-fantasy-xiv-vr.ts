import { defineMod } from "../mod.ts";

export default defineMod("final-fantasy-xiv-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["39210"],
	},
	title: "Final Fantasy XIV VR",
	author: "WesleyLuk90",
	website: "https://github.com/WesleyLuk90/ffxiv-vr",
	description: "Final Fantasy XIV VR mod with full motion controls.",
}));
