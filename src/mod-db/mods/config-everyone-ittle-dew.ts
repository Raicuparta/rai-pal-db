import { defineMod } from "../mod.ts";
import { everyone } from "../helpers/everyone.ts";

export default defineMod("config-everyone-ittle-dew", () =>
	everyone.config({
		gameSlug: "ittle-dew",
		gameName: "Ittle Dew",
		gameIds: {
			Gog: ["1207659258"],
			NormalizedExecutable: ["dew"],
			Steam: ["241320"],
		},
	}),
);
