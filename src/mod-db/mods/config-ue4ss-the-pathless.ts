import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-the-pathless", () =>
	ue4ssConfig({
		gameName: "The Pathless",
		configFolder: "The Pathless",
		gameIds: {
			Steam: ["1492680"],
			Epic: ["5acc7a7675aa4d2786d6bfaad1920b60", "geum"],
			NormalizedTitle: ["thepathless"],
		},
	}),
);
