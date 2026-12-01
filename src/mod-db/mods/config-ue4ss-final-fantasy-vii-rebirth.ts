import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-final-fantasy-vii-rebirth", () =>
	ue4ssConfig({
		gameName: "Final Fantasy VII Rebirth",
		configFolder: "Final Fantasy 7 Rebirth",
		gameIds: {
			Steam: ["2909400", "1186130", "1186125", "1186112"],
			NormalizedTitle: ["finalfantasyviirebirth"],
		},
	}),
);
