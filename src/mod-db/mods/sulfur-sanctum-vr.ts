import { bepinexModBase } from "../helpers/bepinex-mods.ts";
import { getLatestFromGitHub } from "../helpers/github.ts";
import { zipFolderExtractEntries } from "../helpers/zip.ts";
import { defineMod } from "../mod.ts";
import { token } from "../replacement-tokens.ts";

export default defineMod("sulfur-sanctum-vr", async () => {
	const { download } = await getLatestFromGitHub(
		{ owner: "NathanKneT", repo: "SulfurSanctumVR" },
		{
			download: (assetName) =>
				/^SulfurVR-v\d+(?:\.\d+)+\.zip$/i.test(assetName),
		},
	);

	const gameFolder = token.GameExecutableFolderPath;
	const base = bepinexModBase("sulfur-sanctum-vr");

	const pluginsExtracts = await zipFolderExtractEntries(
		download,
		"Sulfur_Data/Plugins/x86_64",
		`${gameFolder}/Sulfur_Data/Plugins/x86_64`,
	);
	const steamVrExtracts = await zipFolderExtractEntries(
		download,
		"Sulfur_Data/StreamingAssets/SteamVR",
		`${gameFolder}/Sulfur_Data/StreamingAssets/SteamVR`,
	);
	const subsystemsExtracts = await zipFolderExtractEntries(
		download,
		"Sulfur_Data/UnitySubsystems/XRSDKOpenVR",
		`${gameFolder}/Sulfur_Data/UnitySubsystems/XRSDKOpenVR`,
	);

	return {
		...base.base,
		tags: ["game-specific-vr"],
		gameIds: {
			Steam: ["2124120"],
		},
		title: "SULFUR: Sanctum VR",
		author: "NathanKneT",
		website: "https://github.com/NathanKneT/SulfurSanctumVR",
		description:
			"SULFUR: Sanctum VR mod with tracked hands and motion controls.",
		unityBackend: "Mono",
		architecture: "X64",
		download,
		install: {
			installKind: base.installKind,
			extract: [
				base.extract.plugin("BepInEx/plugins/SulfurVR"),
				...pluginsExtracts,
				...steamVrExtracts,
				...subsystemsExtracts,
			],
		},
		paths: [
			base.paths.plugin(),
			base.paths.config("NathanKneT.SulfurVR.cfg"),
			base.paths.logOutput(),
		],
	};
});
