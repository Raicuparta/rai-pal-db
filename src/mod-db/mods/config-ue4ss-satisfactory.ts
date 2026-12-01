import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-satisfactory", () =>
	ue4ssConfig({
		gameName: "Satisfactory",
		configFolder: "Satisfactory",
		gameIds: {
			Steam: ["526870"],
			Epic: ["b915dfe8dcf74770841c82a4162dc954", "CrabEA"],
			NormalizedTitle: ["satisfactory"],
		},
	}),
);
