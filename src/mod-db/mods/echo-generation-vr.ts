import { bepinexModBase } from "../helpers/bepinex-mods.ts";
import { getLatestFromGitHub } from "../helpers/github.ts";
import { defineMod } from "../mod.ts";

export default defineMod("echo-generation-vr", async () => {
	const { download } = await getLatestFromGitHub(
		{ owner: "King-EJ", repo: "Echo-Generation" },
		{
			download: (assetName) => /^EchoGenerationVR.*\.zip$/i.test(assetName),
		},
	);

	const base = bepinexModBase("echo-generation-vr");

	return {
		...base.base,
		tags: ["game-specific-vr"],
		gameIds: {
			Steam: ["1072300"],
		},
		title: "Echo Generation VR",
		author: "King-EJ",
		website: "https://github.com/King-EJ/Echo-Generation",
		description: "Echo Generation VR mod with motion controls and first-person view.",
		unityBackend: "Il2Cpp",
		architecture: "X64",
		download,
		install: {
			installKind: base.installKind,
			extract: [base.extract.plugin("BepInEx/plugins/EchoVR")],
		},
		paths: [
			base.paths.plugin(),
			base.paths.config("echogeneration.vr.cfg"),
			base.paths.logOutput(),
		],
	};
});
