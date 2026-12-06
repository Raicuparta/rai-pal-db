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
		optionalDependencies: [{ tag: "everyone-config" }],
		download: mono,
		install: {
			installKind: base.installKind,
			extract: [base.extract.plugin()],
		},
		paths: [
			base.paths.plugin(),
			{ path: everyone.paths.unityConfig(), type: "File" },
			base.paths.logOutput(),
			everyone.paths.sharedSettings(),
		],
	};
});
