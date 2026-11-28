import { defineMod } from "../mod.ts";
import { everyoneConfig } from "../helpers/everyone.ts";

export default defineMod("config-everyone-lake-haven-chrysalis", () =>
	everyoneConfig({
		gameSlug: "lake-haven-chrysalis",
		gameName: "Lake Haven - Chrysalis",
		gameIds: {
			NormalizedExecutable: ["lakehavenchrysalis"],
			Steam: ["1696960"],
		},
	}),
);
