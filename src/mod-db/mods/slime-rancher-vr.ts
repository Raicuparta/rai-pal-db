import { defineMod } from "../mod.ts";

export default defineMod("slime-rancher-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["433340"],
		Gog: ["1459259227"],
		Epic: ["1e38b618d106430db94b474abbfecc16"],
	},
	title: "Slime Rancher VR",
	author: "Atmudia",
	website: "https://github.com/Atmudia/SRVR",
	description: "Slime Rancher VR mod with full motion controls.",
}));
