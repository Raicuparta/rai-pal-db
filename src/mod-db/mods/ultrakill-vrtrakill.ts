import { bepinexModBase } from "../helpers/bepinex-mods.ts";
import { getLatestFromGitHub } from "../helpers/github.ts";
import { zipFolderExtractEntries } from "../helpers/zip.ts";
import { defineMod } from "../mod.ts";
import { token } from "../replacement-tokens.ts";

const gameDataFolder = `${token.GameExecutableFolderPath}/ULTRAKILL_Data`;

export default defineMod("ultrakill-vrtrakill", async () => {
	const { download } = await getLatestFromGitHub(
		{ owner: "NathanKneT", repo: "VRTRAKILL" },
		{
			download: (assetName) => assetName.toLowerCase().endsWith("modonly.zip"),
		},
	);

	const managedExtracts = await zipFolderExtractEntries(
		download,
		"ULTRAKILL_Data/Managed",
		`${gameDataFolder}/Managed`,
	);
	const pluginExtracts = await zipFolderExtractEntries(
		download,
		"ULTRAKILL_Data/Plugins/x86_64",
		`${gameDataFolder}/Plugins/x86_64`,
	);

	const base = bepinexModBase("VRTRAKILL");

	// The settings file can sit next to the dll. Leaving it out keeps the
	// player's settings when the mod updates.
	const modExtracts = (
		await zipFolderExtractEntries(
			download,
			"BepInEx/plugins/VRTRAKILL",
			base.pluginFolder,
		)
	).filter(({ source }) => !source.endsWith("/VRTRAKILL_Config.json"));

	return {
		...base.base,
		tags: ["game-specific-vr"],
		gameIds: {
			Steam: ["1229490"],
			Gog: ["1476171749"],
		},
		title: "VRTRAKILL",
		author: "NathanKneT",
		website: "https://github.com/NathanKneT/VRTRAKILL",
		description:
			"ULTRAKILL VR mod with full motion controls. Works on the current Steam version, no downgrade.",
		unityBackend: "Mono",
		architecture: "X64",
		download,
		install: {
			installKind: base.installKind,
			extract: [
				...modExtracts,
				base.extract.patcher("BepInEx/patchers"),
				...managedExtracts,
				...pluginExtracts,
				{
					source: "ULTRAKILL_Data/StreamingAssets/SteamVR",
					destination: `${gameDataFolder}/StreamingAssets/SteamVR`,
				},
				{
					source: "ULTRAKILL_Data/UnitySubsystems/XRSDKOpenVR",
					destination: `${gameDataFolder}/UnitySubsystems/XRSDKOpenVR`,
				},
			],
		},
		paths: [base.paths.plugin(), base.paths.patcher(), base.paths.logOutput()],
	};
});
