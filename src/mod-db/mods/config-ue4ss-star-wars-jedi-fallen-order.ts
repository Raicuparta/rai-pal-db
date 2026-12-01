import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-star-wars-jedi-fallen-order", () =>
	ue4ssConfig({
		gameName: "Star Wars Jedi: Fallen Order",
		configFolder: "Star Wars Jedi Fallen Order",
		gameIds: {
			Steam: [
				"1172380",
				"1178730",
				"1179140",
				"1179141",
				"1179142",
				"1179200",
				"1192320",
			],
			Epic: ["90b0009374c14ce18caa3f193aeee861", "shoebill"],
			NormalizedTitle: ["starwarsjedifallenorder"],
		},
	}),
);
