import { getLatestFromGitHub } from "../helpers/github.ts";
import { zipFolderExtractEntries } from "../helpers/zip.ts";
import { defineMod } from "../mod.ts";
import { token } from "../replacement-tokens.ts";

export default defineMod("flatout-2-vr", async () => {
	const { download } = await getLatestFromGitHub(
		{ owner: "Saikava", repo: "flatout2-vr" },
		{
			download: (assetName) =>
				/^FlatOut2-VR-.*\.zip$/i.test(assetName),
		},
	);

	const gameFolder = token.GameExecutableFolderPath;
	const scriptExtracts = (
		await zipFolderExtractEntries(
			download,
			"scripts",
			`${gameFolder}/scripts`,
		)
	).filter(
		(extract) =>
			!extract.source.endsWith("FO2VR-README.md") &&
			!extract.source.endsWith("FO2VR-licenses"),
	);

	return {
		tags: ["game-specific-vr"],
		gameIds: {
			Steam: ["2990"],
			Gog: ["1207660523"],
		},
		title: "FlatOut 2 VR",
		author: "Saikava",
		website: "https://github.com/Saikava/flatout2-vr",
		description: "FlatOut 2 VR mod with head tracking and OpenXR support.",
		download,
		install: {
			installKind: "PerGame",
			extract: [
				{
					source: "winmm.dll",
					destination: `${gameFolder}/winmm.dll`,
				},
				...scriptExtracts,
			],
		},
	};
});
