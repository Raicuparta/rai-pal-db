import { defineMod } from "../mod.ts";

export default defineMod("hitman-contracts-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["247430"],
		Gog: ["1207660853"],
	},
	title: "Hitman: Contracts VR",
	author: "andreystashev",
	website: "https://github.com/andreystashev/hitman-contracts-vr-showcase",
	description: "Hitman: Contracts VR mod with full motion controls.",
}));
