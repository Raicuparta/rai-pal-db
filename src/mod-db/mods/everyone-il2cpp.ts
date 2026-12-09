import { bepinexModBase } from "../helpers/bepinex-mods.ts";
import { everyone } from "../helpers/everyone.ts";
import { getLatestFromGitHub } from "../helpers/github.ts";
import { defineMod } from "../mod.ts";

export default defineMod("everyone-il2cpp", async () => {
	const { il2cpp } = await getLatestFromGitHub(
		{ owner: "raicuparta", repo: "everyone-client" },
		{ il2cpp: (assetName) => assetName.includes("unity-il2cpp") },
	);

	const base = bepinexModBase("everyone-il2cpp");

	return {
		...base.base,
		...everyone.base,
		unityBackend: "Il2Cpp",
		download: il2cpp,
		install: {
			installKind: base.installKind,
			extract: [base.extract.plugin()],
		},
		paths: [
			base.paths.plugin(),
			{ path: everyone.paths.unityConfig(base.pluginFolder, "EveryoneClient.BepInEx.Unity.IL2CPP.CoreCLR"), type: "File" },
			base.paths.logOutput(),
			everyone.paths.sharedSettings(),
		],
	};
});
