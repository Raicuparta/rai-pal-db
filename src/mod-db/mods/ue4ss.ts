import { getLatestFromGitHub } from "../helpers/github.ts";
import { zipFolderExtractEntries } from "../helpers/zip.ts";
import type { ModDownload } from "../mod.ts";
import { defineMod } from "../mod.ts";
import { token } from "../replacement-tokens.ts";

export default defineMod("ue4ss", async () => {
	const ue4ssFolder = `${token.GameInstalledModsPath}/ue4ss`;

	const { download } = await getLatestFromGitHub(
		{
			owner: "UE4SS-RE",
			repo: "RE-UE4SS",
		},
		{
			download: (assetName) => {
				return assetName.startsWith("UE4SS_v");
			},
		},
	);

	return {
		tags: ["ue4ss"],
		engine: "Unreal",
		title: "UE4SS",
		author: "UE4SS-RE",
		website: "https://github.com/UE4SS-RE/RE-UE4SS",
		description: "Scripting and modding framework for Unreal Engine games.",
		optionalDependencies: [{ tag: "ue4ss-config" }],
		download,
		install: {
			installKind: "PerGame",
			extract: [
				{
					source: "ue4ss/UE4SS.dll",
					destination: `${ue4ssFolder}/UE4SS.dll`,
				},
				{
					source: "ue4ss/UE4SS_SDK_Backends",
					destination: `${ue4ssFolder}/UE4SS_SDK_Backends`,
				},
				{
					source: "ue4ss/UE4SS-settings.ini",
					destination: `${ue4ssFolder}/UE4SS-settings.ini`,
				},
				{
					source: "ue4ss/LICENSE",
					destination: `${ue4ssFolder}/LICENSE`,
				},
				...(await zipFolderExtractEntries(
					download,
					"ue4ss/Mods",
					`${ue4ssFolder}/Mods`,
				)),
				{
					source: "dwmapi.dll",
					destination: `${token.GameExecutableFolderPath}/dwmapi.dll`,
				},
			],
			write: [
				{
					content: `${token.MaybeWineRoot}${ue4ssFolder}`,
					destination: `${token.GameExecutableFolderPath}/override.txt`,
				},
			],
			wineDllOverrides: ["dwmapi"],
		},
		paths: [
			{
				type: "Folder",
				path: ue4ssFolder,
			},
			{
				type: "File",
				path: `${ue4ssFolder}/UE4SS.log`,
			},
			{
				type: "File",
				path: `${ue4ssFolder}/UE4SS-settings.ini`,
			},
		],
	};
});
