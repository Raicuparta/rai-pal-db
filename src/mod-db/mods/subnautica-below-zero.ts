import { defineMod } from "../mod.ts";

export default defineMod("subnautica-below-zero", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["848450"],
		Epic: ["a5d79a34555b4d55ac4e09b4dde35897"],
	},
	title: "SubmersedVR Below Zero",
	author: "jbusfield",
	website: "https://github.com/jbusfield/SubmersedVR_BZ",
	description: "Subnautica: Below Zero VR mod with full motion controls.",
}));
