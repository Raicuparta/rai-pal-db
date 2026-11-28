import { defineMod } from "../mod.ts";
import { everyoneConfig } from "../helpers/everyone.ts";

export default defineMod("config-everyone-ittle-dew", () =>
	everyoneConfig({
		gameSlug: "ittle-dew",
		gameName: "Ittle Dew",
		gameIds: {
			Gog: ["1207659258"],
			NormalizedExecutable: ["dew"],
			Steam: ["241320"],
		},
	}),
);
