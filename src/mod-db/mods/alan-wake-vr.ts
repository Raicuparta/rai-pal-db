import { defineMod } from "../mod.ts";

export default defineMod("alan-wake-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["108710"],
	},
	title: "Alan Wake VR",
	author: "fholger",
	website: "https://alanwake.vrmods.eu/",
	description: "Alan Wake VR mod with full motion controls.",
}));
