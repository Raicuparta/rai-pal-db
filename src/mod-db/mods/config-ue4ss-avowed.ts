import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-avowed", () =>
	ue4ssConfig({
		gameName: "Avowed",
		configFolder: "Avowed",
		gameIds: {
			Steam: ["2457220"],
			Xbox: ["9MSVPJCHHRPR"],
			NormalizedTitle: ["avowed", "avowedstandardedition"],
		},
	}),
);
