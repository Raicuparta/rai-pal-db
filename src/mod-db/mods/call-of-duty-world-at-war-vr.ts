import { defineMod } from "../mod.ts";

export default defineMod("call-of-duty-world-at-war-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["10090"],
	},
	title: "Call of Duty: World at War VR",
	author: "RyanCraighead",
	website: "https://github.com/RyanCraighead/WorldWarVR-Releases",
	description: "Call of Duty: World at War VR mod with full motion controls.",
}));
