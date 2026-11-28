import { defineMod } from "../mod.ts";

export default defineMod("project-zomboid-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["108600"],
	},
	title: "Project Zomboid VR",
	author: "axizt / GingasVR",
	website: "https://steamcommunity.com/sharedfiles/filedetails/?id=3816830877",
	description: "Project Zomboid VR mod with full motion controls.",
}));
