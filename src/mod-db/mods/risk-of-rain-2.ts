import { defineMod } from "../mod.ts";

export default defineMod("risk-of-rain-2", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["632360", "1236890", "1607890", "1905390"],
		Epic: ["9a8a170855694da7a868190aaae9f8f9"],
	},
	title: "Resurrected VRMod",
	author: "Blowntobytes",
	website:
		"https://thunderstore.io/c/riskofrain2/p/Blowntobytes/Resurrected_VRMod/",
	description: "Risk of Rain 2 VR mod with full motion controls.",
}));
