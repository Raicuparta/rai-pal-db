import { defineMod } from "../mod.ts";

export default defineMod("cyberpunk-2077", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["1091500"],
		Gog: ["1423049311", "2093619782"],
	},
	title: "CyberpunkVR Port",
	author: "dariulone",
	website: "https://github.com/dariulone/cyberpunk-vr-port",
	description: "Cyberpunk 2077 VR mod with full motion controls.",
}));
