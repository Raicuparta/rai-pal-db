import { bepinexModBase } from "../helpers/bepinex-mods.ts";
import { everyoneModBase } from "../helpers/everyone.ts";
import { getLatestFromGitHub } from "../helpers/github.ts";
import { defineMod } from "../mod.ts";

export default defineMod("everyone-il2cpp", async () => {
	const { il2cpp } = await getLatestFromGitHub(
		{ owner: "raicuparta", repo: "everyone-client" },
		{ il2cpp: (assetName) => assetName.includes("unity-il2cpp") },
	);

	const bepinexBase = bepinexModBase("everyone-il2cpp");
	const everyoneBase = everyoneModBase(
		`${bepinexBase.pluginFolder}/EveryoneClient.BepInEx.Unity.IL2CPP.CoreCLR/native`,
	);

	return {
		...bepinexBase.base,
		...everyoneBase.base,
		unityBackend: "Il2Cpp",
		download: il2cpp,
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
