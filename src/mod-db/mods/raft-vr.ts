import { defineMod } from "../mod.ts";

export default defineMod("raft-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["648800"],
	},
	title: "Raft VR",
	author: "DrBibop",
	website: "https://www.raftmodding.com/mods/raftvr",
	description: "Raft VR mod with full motion controls.",
}));
