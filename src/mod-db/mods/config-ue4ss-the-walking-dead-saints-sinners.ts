import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-the-walking-dead-saints-sinners", () =>
	ue4ssConfig({
		gameName: "The Walking Dead: Saints & Sinners",
		configFolder: "Walking Dead Saints & Sinners",
		gameIds: {
			Steam: ["916840", "1237830"],
			NormalizedTitle: ["thewalkingdeadsaintssinners"],
		},
	}),
);
