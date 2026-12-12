import { bepinexConfig } from "../helpers/bepinex-mods.ts";
import { defineMod } from "../mod.ts";

export default defineMod("bepinex-config-modern", () =>
	bepinexConfig({
		title: "BepInEx Config (Modern)",
		engineVersionRange: {
			minimum: {
				major: 5,
				minor: 5,
			},
		},
		content: `[Logging.Console]
Enabled = true
ForceBepInExTTYDriver = true
[Logging.Disk]
WriteUnityLog = true`,
	}),
);
