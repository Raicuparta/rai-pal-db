import { defineMod } from "../mod.ts";

export default defineMod("iron-lung-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["1846170", "1877810"],
		Gog: ["1310178756"],
	},
	title: "Iron Lung VR",
	author: "Jack Randolph",
	website: "https://jackaapacka.itch.io/iron-lung-vr",
	description: "Iron Lung VR mod with full motion controls.",
}));
