import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-voidling-bound", () =>
	ue4ssConfig({
		gameName: "Voidling Bound",
		configFolder: "VoidlingBound",
		gameIds: {
			Steam: ["2004680"],
			NormalizedTitle: ["voidlingbound"],
		},
	}),
);
