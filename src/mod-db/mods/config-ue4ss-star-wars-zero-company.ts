import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-star-wars-zero-company", () =>
	ue4ssConfig({
		gameName: "Star Wars: Zero Company",
		configFolder: "StarWarsZeroCompany",
		gameIds: {
			Steam: ["2075800", "3701350"],
			NormalizedTitle: ["starwarszerocompany"],
		},
	}),
);
