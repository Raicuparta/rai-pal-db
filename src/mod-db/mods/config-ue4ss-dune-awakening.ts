import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-dune-awakening", () =>
	ue4ssConfig({
		gameName: "Dune: Awakening",
		configFolder: "DuneAwakening",
		gameIds: {
			Steam: [
				"1172710",
				"3596810",
				"3596920",
				"3596930",
				"4156640",
				"3604200",
				"3596900",
			],
			Xbox: ["9PJ6FV3130QZ"],
			NormalizedTitle: ["duneawakening"],
		},
	}),
);
