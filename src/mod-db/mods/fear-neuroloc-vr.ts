import { defineMod } from "../mod.ts";

export default defineMod("fear-neuroloc-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["21090"],
		Gog: ["1423058413"],
	},
	title: "F.E.A.R. VR (NeuroLoc)",
	author: "NeuroLoc",
	website: "https://github.com/NeuroLoc/FEAR-VR-Mod-Extraction_Point-Perseus_Mandate",
	description: "F.E.A.R. VR mod by NeuroLoc, based on TheFreeMike's work.",
}));
