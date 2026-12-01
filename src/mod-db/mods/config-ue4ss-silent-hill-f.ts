import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-silent-hill-f", () =>
	ue4ssConfig({
		gameName: "Silent Hill f",
		configFolder: "Silent Hill F",
		gameIds: {
			Steam: ["2947440"],
			Epic: [
				"4b7caabaef724da78f1ce32772ea1639",
				"5cc1049c68ce49beaae489c09aac03f4",
			],
			Gog: ["1901861030", "1763303612", "1662307978"],
		},
	}),
);
