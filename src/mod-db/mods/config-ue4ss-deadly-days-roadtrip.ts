import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-deadly-days-roadtrip", () =>
	ue4ssConfig({
		gameName: "Deadly Days: Roadtrip",
		configFolder: "Deadly Days Roadtrip",
		gameIds: {
			Steam: ["3026450", "3883820", "3883810"],
			NormalizedTitle: ["deadlydaysroadtrip"],
		},
	}),
);
