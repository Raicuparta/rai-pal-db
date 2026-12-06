import { defineMod } from "../mod.ts";
import { everyone } from "../helpers/everyone.ts";

export default defineMod("config-everyone-lake-haven-chrysalis", () =>
	everyone.config({
		gameSlug: "lake-haven-chrysalis",
		gameName: "Lake Haven - Chrysalis",
		gameIds: {
			NormalizedExecutable: ["lakehavenchrysalis"],
			Steam: ["1696960"],
		},
	}),
);
