import { defineMod } from "../mod.ts";

export default defineMod("outlast-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["238320"],
		Gog: ["1207660064", "1207664463"],
	},
	title: "Outlast VR",
	author: "Halcyon / T-Diamond / StrikeZoneVR",
	website: "https://www.patreon.com/dhalcyon/posts/nowhere-to-hide-165840706",
	description: "Outlast VR mod.",
}));
