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
				"dc2af50022074452a20293a88da9940f",
				"baf6b1ea04a84fb58411bff61b343b11",
			],
			Gog: ["1901861030", "1763303612", "1662307978"],
			NormalizedTitle: ["silenthillf", "silenthillfbonuscontent"],
		},
	}),
);
