import { defineMod } from "../mod.ts";

export default defineMod("killing-floor-2-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["232090"],
		Epic: ["b51279fe75d841dd9a0dcb1a1b85bf4b"],
	},
	title: "Killing Floor 2 VR",
	author: "Kvasir94",
	website: "https://github.com/Kvasir94/Killing-Floor-2-VR",
	description: "Killing Floor 2 VR mod with full motion controls.",
}));
