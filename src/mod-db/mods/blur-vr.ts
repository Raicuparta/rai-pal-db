import { defineMod } from "../mod.ts";

export default defineMod("blur-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["42640"],
	},
	title: "Blur VR",
	author: "TwoAyEm",
	website: "https://github.com/TwoAyEm/BlurVR",
	description: "Blur VR mod.",
}));
