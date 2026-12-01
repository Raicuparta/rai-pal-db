import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-silent-hill-townfall", () =>
	ue4ssConfig({
		gameName: "Silent Hill: Townfall",
		configFolder: "SilentHillTownfall",
		gameIds: {
			Steam: ["1636440"],
			Gog: ["1777950599", "1613417652", "1834248788", "1792007056"],
			NormalizedTitle: ["silenthilltownfall"],
		},
	}),
);
