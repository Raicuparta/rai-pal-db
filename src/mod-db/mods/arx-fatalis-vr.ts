import { defineMod } from "../mod.ts";

export default defineMod("arx-fatalis-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["1700"],
	},
	title: "Arx Fatalis VR",
	author: "cmpayc",
	website: "https://github.com/cmpayc/ArxLibertatisVR",
	description: "Arx Fatalis VR mod with full motion controls.",
}));
