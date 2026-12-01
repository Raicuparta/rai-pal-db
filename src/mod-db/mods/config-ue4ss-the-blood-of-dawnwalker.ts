import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-the-blood-of-dawnwalker", () =>
	ue4ssConfig({
		gameName: "The Blood of Dawnwalker",
		configFolder: "TheBloodOfDawnwalker",
		gameIds: {
			Steam: ["3751260", "4417550"],
			Gog: ["1889754300", "1117162862", "1760234784", "2108573629"],
			NormalizedTitle: ["thebloodofdawnwalker"],
		},
	}),
);
