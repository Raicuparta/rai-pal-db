import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-final-fantasy-vii-remake-intergrade", () =>
	ue4ssConfig({
		gameName: "Final Fantasy VII Remake Intergrade",
		configFolder: "Final Fantasy 7 Remake",
		gameIds: {
			Steam: ["1462040"],
			Xbox: ["9NRQVQ7ZRM7Z"],
			NormalizedTitle: ["finalfantasyviiremakeintergrade"],
		},
	}),
);
