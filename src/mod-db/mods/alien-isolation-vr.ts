import { defineMod } from "../mod.ts";

export default defineMod("alien-isolation-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["214490"],
	},
	title: "Alien: Isolation VR",
	author: "Nibre + JayP",
	website: "https://www.alienisolationvr.com/",
	description: "Alien: Isolation VR mod with full motion controls.",
}));
