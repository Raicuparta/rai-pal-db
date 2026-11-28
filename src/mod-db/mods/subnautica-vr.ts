import { defineMod } from "../mod.ts";

export default defineMod("subnautica-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["264710", "1619300"],
		Epic: ["3257e06c28764231acd93049f3774ed6"],
	},
	title: "Subnautica VR",
	author: "Okabintaro",
	website: "https://github.com/Okabintaro/SubmersedVR",
	description: "Subnautica VR mod with full motion controls.",
}));
