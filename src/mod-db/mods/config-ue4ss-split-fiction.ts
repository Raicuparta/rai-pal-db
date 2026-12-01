import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-split-fiction", () =>
	ue4ssConfig({
		gameName: "Split Fiction",
		configFolder: "Split Fiction",
		gameIds: {
			Steam: ["2001120", "3052150", "4110950"],
			NormalizedTitle: ["splitfiction"],
		},
	}),
);
