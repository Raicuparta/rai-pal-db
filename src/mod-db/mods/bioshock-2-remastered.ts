import { defineMod } from "../mod.ts";

export default defineMod("bioshock-2-remastered", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["409720", "8850", "244610", "525720"],
		Gog: ["1111208428"],
	},
	title: "BioShock 2 VR",
	author: "balouza",
	website: "https://github.com/mohamad-balouza/bioshock-vr",
	description: "BioShock 2 Remastered VR mod with full motion controls.",
}));
