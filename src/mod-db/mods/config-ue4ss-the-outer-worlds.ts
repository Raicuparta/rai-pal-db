import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-the-outer-worlds", () =>
	ue4ssConfig({
		gameName: "The Outer Worlds",
		configFolder: "The Outer Worlds Spacer's Choice",
		gameIds: {
			Steam: ["578650", "1425450", "1393110", "1393111", "1920490"],
			Epic: [
				"fa16dbd78e2147179dae12e04afa3d95",
				"fcf496d7382341fcaf3c2b583f116e2c",
				"Rosemallow",
			],
			Gog: [
				"1242541569",
				"2139865411",
				"1745362009",
				"1413082838",
				"2085332045",
				"1986509485",
				"1719376839",
			],
			Xbox: ["9NG2F1Q062VV"],
			NormalizedTitle: ["theouterworlds", "theouterworldsspacerschoiceedition"],
		},
	}),
);
