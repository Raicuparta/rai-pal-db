import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-stalker-2-heart-of-chornobyl-game-pass", () =>
	ue4ssConfig({
		gameName: "S.T.A.L.K.E.R. 2: Heart of Chornobyl (Game Pass)",
		configFolder: "Stalker2/gamepass",
		gameIds: {
			Xbox: ["9N3D6V4N58JR"],
		},
	}),
);
