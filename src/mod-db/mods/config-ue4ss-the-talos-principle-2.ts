import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-the-talos-principle-2", () =>
	ue4ssConfig({
		gameName: "The Talos Principle 2",
		configFolder: "The Talos Principle 2",
		gameIds: {
			Steam: ["835960", "2312690", "2676320", "2981410"],
			Epic: [
				"77989f91c0224710a88aa4b0f0d1dbfc",
				"8ea86ba72d304e39954ac0d76b5180ad",
				"c56f3be550a2436995f6d5f077f25598",
				"677565d027be4b98998c39a35e31767a",
			],
			Gog: ["2069406260", "1544796469", "1583544229", "1476747546", "1760189681"],
			Xbox: ["9N7P8GVMF6SS"],
			NormalizedTitle: [
				"thetalosprinciple2",
				"thetalosprinciple2roadtoelysiumaddonaudience",
				"thetalosprinciple2roadtoelysium",
			],
		},
	}),
);
