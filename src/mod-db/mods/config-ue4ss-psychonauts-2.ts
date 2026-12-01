import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-psychonauts-2", () =>
	ue4ssConfig({
		gameName: "Psychonauts 2",
		configFolder: "Psychonauts 2",
		gameIds: {
			Steam: ["607080"],
			Gog: ["1508046796", "1731504234"],
			Xbox: ["9NBR2VXT87SJ"],
			NormalizedTitle: ["psychonauts2"],
		},
	}),
);
