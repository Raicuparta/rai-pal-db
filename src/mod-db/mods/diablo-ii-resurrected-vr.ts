import { defineMod } from "../mod.ts";

export default defineMod("diablo-ii-resurrected-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["2536520"],
	},
	title: "D2R VR",
	author: "natpoh / BodyWalkVR",
	website: "https://github.com/natpoh/diablo2-vr-port",
	description: "Diablo II: Resurrected VR mod with full motion controls.",
}));
