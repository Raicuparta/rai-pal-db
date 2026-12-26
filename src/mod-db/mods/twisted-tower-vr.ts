import { bepinexModBase } from "../helpers/bepinex-mods.ts";
import { getLatestFromGitHub } from "../helpers/github.ts";
import { defineMod } from "../mod.ts";

export default defineMod("twisted-tower-vr", async () => {
	const { download } = await getLatestFromGitHub(
		{ owner: "King-EJ", repo: "Twisted-Tower-VR-Mod" },
		{
			download: (assetName) =>
				/^TwistedTowerVRMod.*\.zip$/i.test(assetName),
		},
	);

	const base = bepinexModBase("twisted-tower-vr");

	return {
		...base.base,
		tags: ["game-specific-vr"],
		gameIds: {
			Steam: ["1575990"],
		},
		title: "Twisted Tower VR",
		author: "King-EJ",
		website: "https://github.com/King-EJ/Twisted-Tower-VR-Mod",
		description: "Twisted Tower VR mod with motion controls and OpenXR support.",
		unityBackend: "Il2Cpp",
		architecture: "X64",
		download,
		install: {
			installKind: base.installKind,
			extract: [base.extract.plugin("BepInEx/plugins/TTVR")],
		},
		paths: [
			base.paths.plugin(),
			base.paths.config("twistedtower.vr.cfg"),
			base.paths.logOutput(),
		],
	};
});
