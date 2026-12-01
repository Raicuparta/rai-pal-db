import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-mortal-shell-ii", () =>
	ue4ssConfig({
		gameName: "Mortal Shell II",
		configFolder: "MortalShell2",
		gameIds: {
			Steam: ["2584270", "4711740", "4711720"],
			NormalizedTitle: ["mortalshellii"],
		},
	}),
);
