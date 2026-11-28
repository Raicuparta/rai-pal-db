import { bepinexLoader } from "../helpers/bepinex-loaders.ts";
import { defineMod } from "../mod.ts";

export default defineMod("bepinex-mono-x64", () =>
	bepinexLoader({
		backend: "Mono",
		os: "Windows",
		architecture: "X64",
	}),
);
