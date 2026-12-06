import { defineMod } from "../mod.ts";
import { everyone } from "../helpers/everyone.ts";

export default defineMod("config-everyone-gris", () =>
	everyone.config({
		gameSlug: "gris",
		gameName: "Gris",
		gameIds: {
			Gog: ["2078272297", "1322407652"],
			NormalizedExecutable: ["gris"],
			Steam: ["683320"],
		},
	}),
);
