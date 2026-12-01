import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-whiskerwood", () =>
	ue4ssConfig({
		gameName: "Whiskerwood",
		configFolder: "Whiskerwood",
		gameIds: {
			Steam: ["2489330"],
			NormalizedTitle: ["whiskerwood"],
		},
	}),
);
