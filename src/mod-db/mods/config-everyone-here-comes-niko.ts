import { defineMod } from "../mod.ts";
import { everyone } from "../helpers/everyone.ts";

export default defineMod("config-everyone-here-comes-niko", () =>
	everyone.config({
		gameSlug: "here-comes-niko",
		gameName: "Here Comes Niko!",
		gameIds: {
			NormalizedExecutable: ["herecomesniko"],
			Steam: ["925950"],
		},
	}),
);
