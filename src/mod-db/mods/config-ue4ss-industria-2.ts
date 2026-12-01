import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-industria-2", () =>
	ue4ssConfig({
		gameName: "Industria 2",
		configFolder: "INDUSTRIA2",
		gameIds: {
			Steam: ["2154070", "4063300"],
			Epic: [
				"6ab5bea549b9476caa2af8e4ee9a0dd0",
				"6dd00fe0955d4ea2ae2ef83cfd4e5f89",
			],
			Gog: ["2085256842"],
			NormalizedTitle: ["industria2"],
		},
	}),
);
