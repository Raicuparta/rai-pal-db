import { defineMod } from "../mod.ts";

export default defineMod("yooka-laylee-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["360830", "426750"],
		Gog: ["1445853962", "1354053863"],
	},
	title: "Yooka-Laylee VR",
	author: "Eusth",
	website: "https://github.com/Eusth/VookaRaylee",
	description: "Yooka-Laylee VR mod.",
}));
