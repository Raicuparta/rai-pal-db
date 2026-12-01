import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-crash-bandicoot-4-its-about-time", () =>
	ue4ssConfig({
		gameName: "Crash Bandicoot 4: It's About Time",
		configFolder: "Crash Bandicoot 4",
		gameIds: {
			Steam: ["1378990"],
			NormalizedTitle: ["crashbandicoot4itsabouttime"],
		},
	}),
);
