import { defineMod } from "../mod.ts";
import { uuvrConfig } from "../helpers/uuvr.ts";

export default defineMod("config-uuvr-zerograve", () =>
	uuvrConfig({
		gameSlug: "zerograve",
		gameName: "Zerograve",
		gameIds: {
			NormalizedExecutable: ["zerograve"],
			Steam: ["1218580"],
		},
	}),
);
