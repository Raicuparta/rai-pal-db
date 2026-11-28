import { bepinexLoader } from "../helpers/bepinex-loaders.ts";
import { defineMod } from "../mod.ts";

export default defineMod("bepinex-mono-linux-x64", () =>
	bepinexLoader({
		backend: "Mono",
		os: "Linux",
		architecture: "X64",
	}),
);
