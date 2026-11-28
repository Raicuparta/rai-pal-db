import { defineMod } from "../mod.ts";

export default defineMod("ready-or-not-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["1144200", "840820", "888330", "3015760"],
		Epic: ["cb63ceaaf1614190956f92ad8f3c2b63"],
	},
	title: "Ready Or Not VR",
	author: "VR Oasis & KITT",
	website: "https://www.nexusmods.com/readyornot/mods/6914",
	description: "Ready Or Not VR mod with full motion controls.",
}));
