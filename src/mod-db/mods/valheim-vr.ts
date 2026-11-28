import { defineMod } from "../mod.ts";

export default defineMod("valheim-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["892970", "1620250"],
	},
	title: "Valheim VR",
	author: "brandonmousseau",
	website: "https://github.com/brandonmousseau/vhvr-mod",
	description: "Valheim VR mod with full motion controls.",
}));
