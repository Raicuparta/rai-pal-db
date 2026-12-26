import { getLatestFromGitHub } from "../helpers/github.ts";
import { zipFolderExtractEntries } from "../helpers/zip.ts";
import { defineMod } from "../mod.ts";
import { token } from "../replacement-tokens.ts";

export default defineMod("persona-5-royal-vr", async () => {
	const { download } = await getLatestFromGitHub(
		{ owner: "jrush64", repo: "Persona5Royal-VR", allowPreRelease: true },
		{
			download: (assetName) =>
				/^P5R[-_]VR[-_].*\.zip$/i.test(assetName),
		},
	);

	const gameFolder = token.GameExecutableFolderPath;
	const extracts = (
		await zipFolderExtractEntries(download, ".", gameFolder)
	).filter(
		(extract) =>
			!["LICENSE.txt", "README.txt", "THIRD_PARTY_NOTICES.txt"].includes(
				extract.source,
			),
	);

	return {
		tags: ["game-specific-vr"],
		gameIds: {
			Steam: ["1687950"],
		},
		title: "Persona 5 Royal VR",
		author: "Halcyon",
		website: "https://github.com/jrush64/Persona5Royal-VR",
		description:
			"Persona 5 Royal VR mod with stereo rendering and head tracking.",
		download,
		install: {
			installKind: "PerGame",
			extract: extracts,
		},
	};
});
