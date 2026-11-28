import { defineMod } from "../mod.ts";

export default defineMod("spec-ops-the-line-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["50300", "204980"],
		Gog: ["1710761915"],
	},
	title: "Spec Ops: The Line VR",
	author: "Mavic-Pro",
	website: "https://github.com/Mavic-Pro/SpecOpsTheLineVR",
	description: "Spec Ops: The Line VR mod with full motion controls.",
}));
