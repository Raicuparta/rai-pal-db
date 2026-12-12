import { bepinexModBase } from "../helpers/bepinex-mods.ts";
import { everyoneModBase } from "../helpers/everyone.ts";
import { getLatestFromGitHub } from "../helpers/github.ts";
import { defineMod } from "../mod.ts";

export default defineMod("everyone-mono", async () => {
	const { mono } = await getLatestFromGitHub(
		{ owner: "raicuparta", repo: "everyone-client" },
		{ mono: (assetName) => assetName.includes("unity-mono") },
	);

	const bepinexBase = bepinexModBase("everyone-mono");
	const everyoneBase = everyoneModBase(
		`${bepinexBase.pluginFolder}/EveryoneClient.BepInEx5.Mono/native`,
	);

	return {
		...bepinexBase.base,
		...everyoneBase.base,
		unityBackend: "Mono",
		download: mono,
		install: {
			installKind: bepinexBase.installKind,
			extract: [bepinexBase.extract.plugin()],
		},
		paths: [
			bepinexBase.paths.plugin(),
			everyoneBase.paths.config,
			everyoneBase.paths.sceneDumps,
			bepinexBase.paths.logOutput(),
			everyoneBase.paths.sharedSettings,
		],
	};
});
