import { defineMod } from "../mod.ts";

export default defineMod("ghostwire-tokyo-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["1475810", "1702820", "1702821", "1944840", "2650130"],
		Gog: ["1180670910", "1772404570", "1486490536", "1203320424", "1383417467"],
	},
	title: "Ghostwire: Tokyo VR",
	author: "Luke Ross",
	website: "https://www.patreon.com/realvr",
	description: "Ghostwire: Tokyo VR mod.",
}));
