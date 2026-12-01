import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-drainsim", () =>
	ue4ssConfig({
		gameName: "DrainSim",
		configFolder: "Drainsim",
		gameIds: {
			Steam: ["2963800", "4075050", "4188470"],
			NormalizedTitle: ["drainsim"],
		},
	}),
);
