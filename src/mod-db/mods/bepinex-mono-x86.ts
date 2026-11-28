import { bepinexLoader } from "../helpers/bepinex-loaders.ts";
import { defineMod } from "../mod.ts";

export default defineMod("bepinex-mono-x86", () =>
	bepinexLoader({
		backend: "Mono",
		os: "Windows",
		architecture: "X86",
	}),
);
