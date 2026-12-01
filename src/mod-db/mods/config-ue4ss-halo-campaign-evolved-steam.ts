import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-halo-campaign-evolved-steam", () =>
	ue4ssConfig({
		gameName: "Halo: Campaign Evolved (Steam)",
		configFolder: "Halo Campaign Evolved/steam",
		gameIds: {
			Steam: ["2806050", "4073600", "4192200", "4485640"],
		},
	}),
);
