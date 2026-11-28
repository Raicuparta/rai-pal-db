import { defineMod } from "../mod.ts";

export default defineMod("road-redemption-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: [
			"300380",
			"524890",
			"625500",
			"725880",
			"727050",
			"727440",
			"1180010",
		],
		Gog: [
			"1293472819",
			"1099740426",
			"1900293362",
			"2069506895",
			"2081693308",
			"1580530983",
			"1875799615",
		],
		Epic: ["230d479147064e2bb1199685c8bda03a"],
	},
	title: "Road Redemption VR",
	author: "Astienth",
	website: "https://github.com/AstienVR/Road_Redemption_VR_bHaptics",
	description: "Road Redemption VR mod.",
}));
