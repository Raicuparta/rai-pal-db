import { defineMod } from "../mod.ts";

export default defineMod("receiver-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["234190"],
	},
	title: "Receiver VR",
	author: "ShadowBrian",
	website: "https://github.com/ShadowBrian/7DFPS",
	description: "Receiver VR mod with full motion controls.",
}));
