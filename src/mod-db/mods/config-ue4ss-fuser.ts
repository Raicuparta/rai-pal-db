import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-fuser", () =>
	ue4ssConfig({
		gameName: "Fuser",
		configFolder: "Fuser",
		gameIds: {
			Steam: ["1331440"],
			Epic: [
				"6f8da58694dc4624876024ccc91b1c54",
				"2939f4752d4b4ace95a8e1b16e79d3f5",
			],
			NormalizedTitle: ["fuser"],
		},
	}),
);
