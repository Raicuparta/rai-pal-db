import { defineMod } from "../mod.ts";
import { everyone } from "../helpers/everyone.ts";

export default defineMod("config-everyone-neon-white", () =>
	everyone.config({
		gameSlug: "neon-white",
		gameName: "Neon White",
		gameIds: {
			NormalizedExecutable: ["neonwhite"],
			Steam: ["1533420"],
		},
	}),
);
