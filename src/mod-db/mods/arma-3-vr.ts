import { defineMod } from "../mod.ts";

export default defineMod("arma-3-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["107410"],
	},
	title: "Arma 3 VR",
	author: "gborgogno",
	website: "https://github.com/gborgogno/a3vr-arma3",
	description: "Arma 3 VR mod with full motion controls.",
}));
