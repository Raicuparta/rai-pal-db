import { defineMod } from "../mod.ts";

export default defineMod("life-is-strange-bts", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["554620", "1265930"],
		Gog: ["2131041921", "1109523731", "2135294930"],
	},
	title: "DawnVR",
	author: "TrevTV",
	website: "https://github.com/TrevTV/DawnVR",
	description: "Life is Strange: BtS VR mod with full motion controls.",
}));
