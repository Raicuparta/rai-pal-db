import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-cthulhu-the-cosmic-abyss", () =>
	ue4ssConfig({
		gameName: "Cthulhu: The Cosmic Abyss",
		configFolder: "CthulhuTCA",
		gameIds: {
			Steam: ["2760560", "4277070", "4277080", "4338990", "4339000", "4339020"],
			Gog: [
				"2077051779",
				"1170508859",
				"1261330744",
				"1269334466",
				"1846917175",
				"2090461456",
			],
			NormalizedTitle: ["cthulhuthecosmicabyss"],
		},
	}),
);
