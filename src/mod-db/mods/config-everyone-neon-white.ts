import { defineMod } from "../mod.ts";
import { everyoneConfig } from "../helpers/everyone.ts";

export default defineMod("config-everyone-neon-white", () =>
	everyoneConfig({
		gameSlug: "neon-white",
		gameName: "Neon White",
		gameIds: {
			NormalizedExecutable: ["neonwhite"],
			Steam: ["1533420"],
		},
	}),
);
