import { bepinexLoader } from "../helpers/bepinex-loaders.ts";
import { defineMod } from "../mod.ts";

export default defineMod("bepinex-mono-linux-x86", () =>
	bepinexLoader({
		backend: "Mono",
		os: "Linux",
		architecture: "X86",
	}),
);
