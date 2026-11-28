import { defineMod } from "../mod.ts";

export default defineMod("singularity-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["42670"],
		Gog: ["1207659239"],
		Epic: ["e42a0921fcba428b9bff87e8c2d015a8"],
	},
	title: "Singularity VR",
	author: "letsgosportsteam / Trilex",
	website: "https://github.com/letsgosportsteam/singularity-vr-mod",
	description: "Singularity VR mod with full motion controls.",
}));
