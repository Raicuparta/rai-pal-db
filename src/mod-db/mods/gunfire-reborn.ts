import { defineMod } from "../mod.ts";

export default defineMod("gunfire-reborn", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["1217060"],
	},
	title: "Gunfire Reborn VR Mod",
	author: "PureDark + Astienth",
	website:
		"https://github.com/Astienth/gunfire-reborn-bhaptics/releases/tag/1.0.0",
	description: "Gunfire Reborn VR mod with full motion controls.",
}));
