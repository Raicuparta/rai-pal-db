import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-metal-gear-solid-snake-eater", () =>
	ue4ssConfig({
		gameName: "Metal Gear Solid Δ: Snake Eater",
		configFolder: "MetalGearSolidDelta",
		gameIds: {
			Steam: ["2417610", "3364840"],
			NormalizedTitle: ["metalgearsolidδsnakeeater"],
		},
	}),
);
