import { defineMod } from "../mod.ts";

export default defineMod("days-gone-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["1259420", "3238470"],
		Gog: ["1127395101", "1183726056"],
		Epic: ["45aac344cbfe40a5acb856999117d5fe"],
	},
	title: "Days Gone VR",
	author: "Luke Ross",
	website: "https://www.patreon.com/realvr",
	description: "Days Gone VR mod.",
}));
