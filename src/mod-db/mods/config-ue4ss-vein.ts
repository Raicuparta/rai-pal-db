import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-vein", () =>
	ue4ssConfig({
		gameName: "VEIN",
		configFolder: "Vein",
		gameIds: {
			Steam: ["1857950"],
			NormalizedTitle: ["vein"],
		},
	}),
);
