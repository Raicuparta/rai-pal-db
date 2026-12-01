import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-conan-exiles", () =>
	ue4ssConfig({
		gameName: "Conan Exiles",
		configFolder: "Conan Exiles Enhanced",
		gameIds: {
			Steam: ["440900"],
			Epic: [
				"9506c92959b746f5b368510eefcc32ca",
				"58f6418842a842bfb0a01ef135ae464a",
				"a767a15fafc74c569ffa6ab759a7eae9",
				"8efabb9c553b4a43a7ec95d452307429",
			],
			NormalizedTitle: ["conanexiles", "conanexilesdedicatedserver"],
		},
	}),
);
