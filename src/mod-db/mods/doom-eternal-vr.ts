import { defineMod } from "../mod.ts";

export default defineMod("doom-eternal-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["782330"],
	},
	title: "Doom Eternal VR",
	author: "Luke Ross",
	website: "https://www.patreon.com/realvr",
	description: "Doom Eternal VR mod.",
}));
