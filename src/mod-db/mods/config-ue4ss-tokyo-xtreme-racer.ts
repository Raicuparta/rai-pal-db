import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-tokyo-xtreme-racer", () =>
	ue4ssConfig({
		gameName: "Tokyo Xtreme Racer",
		configFolder: "Tokyo Xtreme Racer",
		gameIds: {
			Steam: ["2634950", "3959440", "3959450", "4781590"],
			NormalizedTitle: ["tokyoxtremeracer"],
		},
	}),
);
