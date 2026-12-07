import { defineMod } from "../mod.ts";
import { everyone } from "../helpers/everyone.ts";

export default defineMod("config-everyone-escape-from-duckov", () =>
	everyone.config({
		gameSlug: "escape-from-duckov",
		gameName: "Escape from Duckov",
		author: "3nigma",
		gameIds: {
			NormalizedExecutable: ["duckov"],
			Steam: ["3167020"],
		},
	}),
);
