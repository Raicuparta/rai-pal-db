import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-fatekeeper", () =>
	ue4ssConfig({
		gameName: "Fatekeeper",
		configFolder: "Fatekeeper",
		gameIds: {
			Steam: ["2186990"],
			NormalizedTitle: ["fatekeeper"],
		},
	}),
);
