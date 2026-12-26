import { bepinexModBase } from "../helpers/bepinex-mods.ts";
import { getLatestFromGitHub } from "../helpers/github.ts";
import { defineMod } from "../mod.ts";

export default defineMod("wobbly-life-vr", async () => {
	const { download } = await getLatestFromGitHub(
		{ owner: "King-EJ", repo: "Wobbly-Life-VR", allowPreRelease: true },
		{
			download: (assetName) =>
				/^WobblyLifeVR(?:[-_][^/]*)?\.zip$/i.test(assetName),
		},
	);

	const base = bepinexModBase("wobbly-life-vr");

	return {
		...base.base,
		tags: ["game-specific-vr"],
		gameIds: {
			Steam: ["1211020"],
		},
		title: "Wobbly Life VR",
		author: "King-EJ",
		website: "https://github.com/King-EJ/Wobbly-Life-VR",
		description:
			"Wobbly Life VR mod with tracked hands and first-person view.",
		unityBackend: "Mono",
		architecture: "X64",
		download,
		install: {
			installKind: base.installKind,
			extract: [base.extract.plugin("BepInEx/plugins/WobVR")],
		},
		paths: [
			base.paths.plugin(),
			base.paths.config("wobblylife.vr.cfg"),
			base.paths.logOutput(),
		],
	};
});
