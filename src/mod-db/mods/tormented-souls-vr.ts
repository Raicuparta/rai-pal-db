import { defineMod } from "../mod.ts";

export default defineMod("tormented-souls-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["1367590", "1782240"],
		Gog: ["1243021945"],
	},
	title: "Tormented Souls VR",
	author: "cybensis",
	website: "https://github.com/cybensis/TormentedSoulsVR",
	description: "Tormented Souls VR mod with full motion controls.",
}));
