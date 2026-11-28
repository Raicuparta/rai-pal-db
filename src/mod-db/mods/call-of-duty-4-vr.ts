import { defineMod } from "../mod.ts";

export default defineMod("call-of-duty-4-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["7940"],
	},
	title: "Call of Duty 4 VR",
	author: "jplakon",
	website: "https://github.com/jplakon/CallOfDuty4_VR",
	description: "Call of Duty 4 VR mod with full motion controls.",
}));
