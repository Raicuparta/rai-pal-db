import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-star-wars-jedi-survivor", () =>
	ue4ssConfig({
		gameName: "Star Wars Jedi: Survivor",
		configFolder: "Star Wars Jedi Survivor",
		gameIds: {
			Steam: ["1774580"],
			NormalizedTitle: ["starwarsjedisurvivor"],
		},
	}),
);
