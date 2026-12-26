import { bepinexModBase } from "../helpers/bepinex-mods.ts";
import { getLatestFromGitHub } from "../helpers/github.ts";
import { defineMod } from "../mod.ts";

export default defineMod("ori-blind-forest-vr", async () => {
	const { download } = await getLatestFromGitHub(
		{ owner: "scubasteve2365", repo: "OriVR" },
		{
			download: (assetName) => /^OriVR[-_].*\.zip$/i.test(assetName),
		},
	);

	const base = bepinexModBase("ori-blind-forest-vr");

	return {
		...base.base,
		tags: ["game-specific-vr"],
		gameIds: {
			Steam: ["387290"],
		},
		title: "Ori and the Blind Forest: Definitive Edition VR",
		author: "scubasteve2365",
		website: "https://github.com/scubasteve2365/OriVR",
		description:
			"Ori and the Blind Forest: Definitive Edition VR mod with native stereo.",
		unityBackend: "Mono",
		architecture: "X86",
		download,
		install: {
			installKind: base.installKind,
			extract: [base.extract.plugin("OriVR/files/BepInEx/plugins/OriVR")],
		},
		paths: [
			base.paths.plugin(),
			base.paths.config("com.scubasteve2365.orivr.cfg"),
			base.paths.logOutput(),
		],
	};
});
