import { defineMod } from "../mod.ts";

export default defineMod("call-of-duty-black-ops-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["42700"],
	},
	title: "Call of Duty: Black Ops VR",
	author: "BigManLucaVR",
	website: "https://github.com/BigManLucaVR/BO1VR",
	description: "Call of Duty: Black Ops VR mod with full motion controls.",
}));
