import { bepinexModBase } from "../helpers/bepinex-mods.ts";
import { getLatestFromGitHub } from "../helpers/github.ts";
import { defineMod } from "../mod.ts";
import { token } from "../replacement-tokens.ts";

export default defineMod("cloudpunk-vrevival", async () => {
	const { download } = await getLatestFromGitHub(
		{ owner: "NathanKneT", repo: "CloudpunkVRevival" },
		{
			download: (assetName) =>
				/^CloudpunkVRevival-\d+\.\d+\.\d+\.zip$/.test(assetName),
		},
	);

	// The mod's patcher looks for its files in plugins/CloudpunkVR, so this has to stay the folder name.
	const base = bepinexModBase("CloudpunkVR");

	return {
		...base.base,
		tags: ["game-specific-vr"],
		gameIds: {
			Steam: ["746850", "1291400", "1536370", "1643930"],
			Gog: [
				"2048907635",
				"1278776338",
				"1875880403",
				"1897092010",
				"1940486602",
			],
		},
		unityBackend: "Il2Cpp",
		architecture: "X64",
		title: "Cloudpunk VRevival",
		author: "NathanKneT",
		website: "https://github.com/NathanKneT/CloudpunkVRevival",
		description:
			"Cloudpunk VR mod with full motion controls. Early version, base game only.",
		download,
		install: {
			installKind: base.installKind,
			extract: [
				base.extract.plugin("BepInEx/plugins/CloudpunkVR"),
				base.extract.patcher("BepInEx/patchers/CloudpunkVR"),
				// The mod copies this file there itself. Listing it here gets it removed on uninstall.
				{
					source: "BepInEx/plugins/CloudpunkVR/openvr_api.dll",
					destination: `${token.GameExecutableFolderPath}/Cloudpunk_Data/Plugins/openvr_api.dll`,
				},
			],
		},
		paths: [
			base.paths.plugin(),
			base.paths.patcher(),
			base.paths.config("CloudpunkVR.cfg"),
			base.paths.logOutput(),
		],
	};
});
