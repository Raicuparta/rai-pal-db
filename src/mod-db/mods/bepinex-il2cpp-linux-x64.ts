import { bepinexLoader } from "../helpers/bepinex-loaders.ts";
import { defineMod } from "../mod.ts";

export default defineMod("bepinex-il2cpp-linux-x64", () =>
	bepinexLoader({
		backend: "Il2Cpp",
		os: "Linux",
		architecture: "X64",
	}),
);
