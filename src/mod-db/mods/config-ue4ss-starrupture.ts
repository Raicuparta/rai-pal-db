import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-starrupture", () =>
	ue4ssConfig({
		gameName: "StarRupture",
		configFolder: "StarRupture",
		gameIds: {
			Steam: ["1631270"],
			NormalizedTitle: ["starrupture"],
		},
	}),
);
