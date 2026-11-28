import { defineMod } from "../mod.ts";

export default defineMod("metal-hellsinger-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["1061910", "2252490", "2392613", "2386360"],
		Gog: ["2040522527", "1347852284", "2099900144", "1141915110", "1079168140"],
	},
	title: "Metal: Hellsinger VR",
	author: "LivingFray",
	website: "https://github.com/LivingFray/HellsingerVR",
	description: "Metal: Hellsinger VR mod with full motion controls.",
}));
