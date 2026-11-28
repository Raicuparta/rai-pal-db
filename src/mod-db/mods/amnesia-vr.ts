import { defineMod } from "../mod.ts";

export default defineMod("amnesia-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["57300"],
		Gog: ["1207659259"],
	},
	title: "Sclerosis: an Amnesia VR remake",
	author: "CreaTeam",
	website: "https://createam.itch.io/sclerosis-an-amnesia-vr-remake",
	description: "Amnesia VR mod with full motion controls.",
}));
