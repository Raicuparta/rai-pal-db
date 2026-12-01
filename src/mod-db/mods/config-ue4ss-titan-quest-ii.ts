import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-titan-quest-ii", () =>
	ue4ssConfig({
		gameName: "Titan Quest II",
		configFolder: "TitanQuest2",
		gameIds: {
			Steam: ["1154030"],
			Epic: [
				"3a0b586d9a3f4a0aa96dcc602b23b491",
				"84f9595192cb492dbf122e014a6b33f4",
			],
			NormalizedTitle: ["titanquestii"],
		},
	}),
);
