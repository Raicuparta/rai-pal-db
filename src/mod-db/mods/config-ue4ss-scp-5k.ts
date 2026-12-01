import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-scp-5k", () =>
	ue4ssConfig({
		gameName: "SCP: 5K",
		configFolder: "SCP 5K",
		gameIds: {
			Steam: ["872670"],
			NormalizedTitle: ["scp5k"],
		},
	}),
);
