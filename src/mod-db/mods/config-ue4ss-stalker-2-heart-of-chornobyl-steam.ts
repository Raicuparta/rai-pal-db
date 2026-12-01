import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-stalker-2-heart-of-chornobyl-steam", () =>
	ue4ssConfig({
		gameName: "S.T.A.L.K.E.R. 2: Heart of Chornobyl (Steam)",
		configFolder: "Stalker2/steam",
		gameIds: {
			Steam: ["1643320"],
			Gog: ["1848734189", "1630445267", "1769087520"],
		},
	}),
);
