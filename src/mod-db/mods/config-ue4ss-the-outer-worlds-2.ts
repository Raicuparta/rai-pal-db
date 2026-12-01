import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-the-outer-worlds-2", () =>
	ue4ssConfig({
		gameName: "The Outer Worlds 2",
		configFolder: "The Outer Worlds 2",
		gameIds: {
			Steam: ["1449110"],
			Xbox: ["9P8RMKXRML7D"],
			NormalizedTitle: ["theouterworlds2"],
		},
	}),
);
