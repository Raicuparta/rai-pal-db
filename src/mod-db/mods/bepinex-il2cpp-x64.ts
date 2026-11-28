import { bepinexLoader } from "../helpers/bepinex-loaders.ts";
import { defineMod } from "../mod.ts";

export default defineMod("bepinex-il2cpp-x64", () =>
	bepinexLoader({
		backend: "Il2Cpp",
		os: "Windows",
		architecture: "X64",
	}),
);
