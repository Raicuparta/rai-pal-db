import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-halo-campaign-evolved-game-pass", () =>
	ue4ssConfig({
		gameName: "Halo: Campaign Evolved (Game Pass)",
		configFolder: "Halo Campaign Evolved/gamepass",
		gameIds: {
			Xbox: ["9N6J4RNFPKKL"],
		},
	}),
);
