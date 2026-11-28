import { defineMod } from "../mod.ts";

export default defineMod("tinykin-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["1599020", "2110960", "2110850"],
		Gog: ["1129992472"],
		Epic: ["426fbf6c99624636a5c54adc713dc30e"],
	},
	title: "Tinykin VR",
	author: "Astienth",
	website:
		"https://discord.com/channels/1001138422972432597/1276919154678693908/1276919154678693908",
	description: "Tinykin VR mod.",
}));
