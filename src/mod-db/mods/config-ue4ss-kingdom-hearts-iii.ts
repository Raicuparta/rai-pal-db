import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-kingdom-hearts-iii", () =>
	ue4ssConfig({
		gameName: "Kingdom Hearts III",
		configFolder: "Kingdom Hearts 3",
		gameIds: {
			Steam: ["2552450"],
			NormalizedTitle: ["kingdomheartsiii"],
		},
	}),
);
