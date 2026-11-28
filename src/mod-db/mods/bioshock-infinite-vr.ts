import { defineMod } from "../mod.ts";

export default defineMod("bioshock-infinite-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["8870", "214930", "214931", "214932", "214933"],
		Gog: ["1752654506"],
	},
	title: "BioShock Infinite VR",
	author: "balouza",
	website: "https://github.com/mohamad-balouza/bioshock-vr",
	description: "BioShock Infinite VR mod with full motion controls.",
}));
