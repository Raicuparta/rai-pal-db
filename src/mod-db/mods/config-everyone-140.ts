import { defineMod } from "../mod.ts";
import { everyone } from "../helpers/everyone.ts";

export default defineMod("config-everyone-140", () =>
	everyone.config({
		gameSlug: "140",
		gameName: "140",
		gameIds: {
			Gog: ["1096313866", "1087788668"],
			NormalizedExecutable: ["140"],
			Steam: ["242820"],
		},
	}),
);
