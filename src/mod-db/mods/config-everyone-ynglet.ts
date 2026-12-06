import { defineMod } from "../mod.ts";
import { everyone } from "../helpers/everyone.ts";

export default defineMod("config-everyone-ynglet", () =>
	everyone.config({
		gameSlug: "ynglet",
		gameName: "Ynglet",
		gameIds: {
			NormalizedExecutable: ["ynglet"],
			Steam: ["1015920"],
		},
	}),
);
