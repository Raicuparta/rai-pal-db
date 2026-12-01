import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-returnal", () =>
	ue4ssConfig({
		gameName: "Returnal",
		configFolder: "Returnal",
		gameIds: {
			Steam: ["1649240"],
			NormalizedTitle: ["returnal"],
		},
	}),
);
