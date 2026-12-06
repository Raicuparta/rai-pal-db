import { defineMod } from "../mod.ts";
import { everyone } from "../helpers/everyone.ts";

export default defineMod("config-everyone-grow-up", () =>
	everyone.config({
		gameSlug: "grow-up",
		gameName: "Grow Up",
		gameIds: {
			Gog: ["2032258750"],
			NormalizedExecutable: ["growup"],
			Steam: ["426790"],
		},
	}),
);
