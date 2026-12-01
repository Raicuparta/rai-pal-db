import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-grounded-2", () =>
	ue4ssConfig({
		gameName: "Grounded 2",
		configFolder: "Grounded2",
		gameIds: {
			Steam: ["2661300", "3784940", "3788090"],
			Xbox: ["9P77PG7DK0W2"],
			NormalizedTitle: ["grounded2", "grounded2gamepreview"],
		},
	}),
);
