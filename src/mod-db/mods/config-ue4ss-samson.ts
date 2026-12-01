import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-samson", () =>
	ue4ssConfig({
		gameName: "Samson",
		configFolder: "Samson",
		gameIds: {
			Steam: ["3634520", "4540000", "4540060"],
			NormalizedTitle: ["samson"],
		},
	}),
);
