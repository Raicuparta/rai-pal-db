import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-the-sinking-city-2", () =>
	ue4ssConfig({
		gameName: "The Sinking City 2",
		configFolder: "TheSinkingCity2",
		gameIds: {
			Steam: ["2825860", "4684710", "4265340", "4265420", "4265460"],
			Epic: [
				"ba10966009334ab1b14502b6370c4d0e",
				"84fc53693e2642c5804c7481e093feb6",
				"b428ed1a4519414faa04ba26ee058058",
			],
			Gog: [
				"1653226562",
				"1207836582",
				"1310231644",
				"1320520340",
				"1571927298",
				"2062079148",
			],
			NormalizedTitle: [
				"thesinkingcity2",
				"thesinkingcity2deluxeeditioneditionaudience",
			],
		},
	}),
);
