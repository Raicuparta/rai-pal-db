import { defineMod } from "../mod.ts";

export default defineMod("teardown-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["1167630"],
	},
	title: "Teardown VR",
	author: "VR Games For All / markos12900-beep",
	website:
		"https://www.patreon.com/VRGamesForAll/posts/teardown-vr-v1-1-172191906",
	description: "Teardown VR mod with full motion controls.",
}));
