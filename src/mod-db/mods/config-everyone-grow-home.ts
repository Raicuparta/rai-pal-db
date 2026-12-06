import { defineMod } from "../mod.ts";
import { everyone } from "../helpers/everyone.ts";

export default defineMod("config-everyone-grow-home", () =>
	everyone.config({
		gameSlug: "grow-home",
		gameName: "Grow Home",
		gameIds: {
			Gog: ["1533865045"],
			NormalizedExecutable: ["growhome"],
			Steam: ["323320"],
		},
	}),
);
