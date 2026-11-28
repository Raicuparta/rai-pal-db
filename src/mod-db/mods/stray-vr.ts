import { defineMod } from "../mod.ts";

export default defineMod("stray-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["1332010", "2086160"],
	},
	title: "Stray VR",
	author: "Luke Ross",
	website: "https://www.patreon.com/realvr",
	description: "Stray VR mod.",
}));
