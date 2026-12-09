import { bepinexModBase } from "../helpers/bepinex-mods.ts";
import { everyone } from "../helpers/everyone.ts";
import { getLatestFromGitHub } from "../helpers/github.ts";
import { defineMod } from "../mod.ts";

export default defineMod("everyone-mono", async () => {
	const { mono } = await getLatestFromGitHub(
		{ owner: "raicuparta", repo: "everyone-client" },
		{ mono: (assetName) => assetName.includes("unity-mono") },
	);

	const base = bepinexModBase("everyone-mono");

	return {
		...base.base,
		...everyone.base,
		unityBackend: "Mono",
		download: mono,
		install: {
			installKind: base.installKind,
			extract: [base.extract.plugin()],
		},
		paths: [
			base.paths.plugin(),
			{ path: everyone.paths.unityConfig(base.pluginFolder, "EveryoneClient.BepInEx5.Mono"), type: "File" },
			base.paths.logOutput(),
			everyone.paths.sharedSettings(),
		],
	};
});
