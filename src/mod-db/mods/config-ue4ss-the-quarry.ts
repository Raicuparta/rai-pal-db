import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-the-quarry", () =>
	ue4ssConfig({
		gameName: "The Quarry",
		configFolder: "The Quarry",
		gameIds: {
			Steam: ["1577120", "1877110", "1877111", "1891950", "2101870"],
			NormalizedTitle: ["thequarry"],
		},
	}),
);
