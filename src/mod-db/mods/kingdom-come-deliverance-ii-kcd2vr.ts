import { getLatestFromGitHub } from "../helpers/github.ts";
import { zipFolderExtractEntries } from "../helpers/zip.ts";
import { defineMod } from "../mod.ts";
import { token } from "../replacement-tokens.ts";

export default defineMod("kingdom-come-deliverance-ii-kcd2vr", async () => {
	const { download } = await getLatestFromGitHub(
		{
			owner: "mikulasdump",
			repo: "KCD2VR",
		},
		{
			download: (assetName) =>
				/^(?!.*(?:source|symbols|debug|gore|optional|localization))(?:KCD2VR[._ -][^/]+|releasebeta|prerelease)\.zip$/i.test(
					assetName,
				),
		},
	);

	const binExtracts = await zipFolderExtractEntries(
		download,
		"Bin/Win64MasterMasterSteamPGO",
		token.GameExecutableFolderPath,
	);
	const modExtracts = await zipFolderExtractEntries(
		download,
		"Mods",
		`${token.GameExecutableFolderPath}/../../Mods`,
	);

	return {
		tags: ["game-specific-vr"],
		gameIds: {
			Steam: ["1771300"],
		},
		title: "Kingdom Come: Deliverance II Motion VR",
		author: "mikulasdump",
		website: "https://github.com/mikulasdump/KCD2VR",
		description:
			"KCD2VR mod for Kingdom Come: Deliverance II with tracked arms and physical combat.",
		download,
		install: {
			installKind: "PerGame",
			extract: [...binExtracts, ...modExtracts],
		},
	};
});
