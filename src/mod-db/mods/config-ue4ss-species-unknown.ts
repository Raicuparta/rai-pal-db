import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-species-unknown", () =>
	ue4ssConfig({
		gameName: "Species: Unknown",
		configFolder: "SpeciesUnknown",
		gameIds: {
			Steam: ["2747330", "4030870"],
			NormalizedTitle: ["speciesunknown"],
		},
	}),
);
