import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-gothic-1-remake", () =>
	ue4ssConfig({
		gameName: "Gothic 1 Remake",
		configFolder: "Gothic1Remake",
		gameIds: {
			Steam: ["1297900", "3448280", "2671240"],
			Gog: ["1537831577", "1913243335"],
			NormalizedTitle: ["gothic1remake"],
		},
	}),
);
