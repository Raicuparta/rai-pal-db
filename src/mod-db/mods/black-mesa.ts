import { defineMod } from "../mod.ts";

export default defineMod("black-mesa", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["362890"],
	},
	title: "Black Mesa VR",
	author: "Hochgeschwindigkeitsrennfahrer",
	website: "https://github.com/Hochgeschwindigkeitsrennfahrer/black-mesa-vr",
	description: "Black Mesa VR mod with full motion controls.",
}));
