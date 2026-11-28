import { bepinexLoader } from "../helpers/bepinex-loaders.ts";
import { defineMod } from "../mod.ts";

export default defineMod("bepinex-il2cpp-x86", () =>
	bepinexLoader({
		backend: "Il2Cpp",
		os: "Windows",
		architecture: "X86",
	}),
);
