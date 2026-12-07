import { defineMod } from "../mod.ts";
import { everyone } from "../helpers/everyone.ts";

export default defineMod("config-everyone-egging-on", () =>
	everyone.config({
		gameSlug: "egging-on",
		gameName: "Egging On",
		author: "3nigma",
		gameIds: {
			NormalizedExecutable: ["eggingon"],
			Steam: ["2897610"],
			Xbox: ["9PDKDBQGG2N2"],
		},
	}),
);
