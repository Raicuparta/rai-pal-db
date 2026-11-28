import { defineMod } from "../mod.ts";

export default defineMod("aliens-versus-predator-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["3730"],
		Gog: ["1207665883"],
	},
	title: "Aliens versus Predator VR",
	author: "Bassquake",
	website: "https://github.com/Bassquake/Aliens-Versus-Predator-VR",
	description: "Aliens versus Predator VR mod with full motion controls.",
}));
