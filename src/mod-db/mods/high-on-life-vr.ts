import { defineMod } from "../mod.ts";

export default defineMod("high-on-life-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["1583230", "2447000"],
		Gog: ["2040120327"],
		Epic: ["e90781f75b4649068644af2be394708d"],
	},
	title: "High on Life VR",
	author: "Luke Ross",
	website: "https://www.patreon.com/realvr",
	description: "High on Life VR mod.",
}));
