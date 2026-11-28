import { defineMod } from "../mod.ts";

export default defineMod("escape-from-tarkov-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["3932890"],
	},
	title: "Escape from Tarkov VR",
	author: "cybensis",
	website: "https://github.com/cybensis/SPT-VR",
	description: "Escape from Tarkov VR mod with full motion controls.",
}));
