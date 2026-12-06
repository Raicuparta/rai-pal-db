import { defineMod } from "../mod.ts";
import { everyone } from "../helpers/everyone.ts";

export default defineMod("config-everyone-risk-of-rain", () =>
	everyone.config({
		gameSlug: "risk-of-rain",
		gameName: "Risk of Rain",
		gameIds: {
			Gog: ["1207660563"],
			NormalizedExecutable: ["riskofrain"],
			Steam: ["248820"],
		},
	}),
);
