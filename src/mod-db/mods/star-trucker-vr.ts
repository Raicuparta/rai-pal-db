import { defineMod } from "../mod.ts";

export default defineMod("star-trucker-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["2380050", "2738410", "2873570", "3218640", "3285520", "3088950"],
		Gog: [
			"1179639449",
			"1607462097",
			"1604133055",
			"1709975468",
			"1321054807",
			"1140914202",
			"1655619245",
		],
		Xbox: ["9MT19Q3CRMQZ"],
	},
	title: "Star Trucker VR",
	author: "Destroyjevski",
	website: "https://www.nexusmods.com/startrucker/mods/17",
	description: "Star Trucker VR mod.",
}));
