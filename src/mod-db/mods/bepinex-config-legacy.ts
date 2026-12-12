import { bepinexConfig } from "../helpers/bepinex-mods.ts";
import { defineMod } from "../mod.ts";

export default defineMod("bepinex-config-legacy", () =>
	bepinexConfig({
		title: "BepInEx Config (Legacy)",
		engineVersionRange: {
			maximum: {
				major: 5,
				minor: 4,
			},
		},
		content: `[Logging.Console]
Enabled = true
ForceBepInExTTYDriver = true
[Logging.Disk]
WriteUnityLog = true
[Preloader.Entrypoint]
Assembly = UnityEngine.dll
Type = MonoBehaviour
Method = .cctor`,
	}),
);
