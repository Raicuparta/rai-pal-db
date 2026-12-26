import { defineMod } from "../mod.ts";

export default defineMod("call-of-duty-2-vr", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["2630"],
	},
	title: "Call of Duty 2 VR",
	author: "lambda-gab",
	website: "https://github.com/lambda-gab/cod2-vr",
	description: "Call of Duty 2 VR mod.",
}));
