import { defineMod } from "../mod.ts";
import { everyone } from "../helpers/everyone.ts";

export default defineMod("config-everyone-toem", () =>
	everyone.config({
		gameSlug: "toem",
		gameName: "TOEM",
		gameIds: {
			Gog: ["1436499377"],
			NormalizedExecutable: ["toem"],
			Steam: ["1307580", "1655680"],
		},
	}),
);
