import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-abiotic-factor", () =>
	ue4ssConfig({
		gameName: "Abiotic Factor",
		configFolder: "Abiotic Factor",
		gameIds: {
			Steam: ["427410", "3018120", "3641780", "4687390"],
			Xbox: ["9P4NV23Q6QC2"],
			NormalizedTitle: ["abioticfactor"],
		},
	}),
);
