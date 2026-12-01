import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-far-far-west", () =>
	ue4ssConfig({
		gameName: "Far Far West",
		configFolder: "Far Far West",
		gameIds: {
			Steam: ["3124540"],
			NormalizedTitle: ["farfarwest"],
		},
	}),
);
