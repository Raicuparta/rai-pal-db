import { defineMod } from "../mod.ts";

export default defineMod("fallout-new-vegas-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["22380"],
		Gog: ["1454587428", "1312824873"],
	},
	title: "Fallout: New Vegas VR",
	author: "df4l / KUPOkinz",
	website: "https://github.com/df4l/FNVVR",
	description: "Fallout: New Vegas VR mod with full motion controls.",
}));
