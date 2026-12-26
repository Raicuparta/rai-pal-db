import { getLatestFromGitHub } from "../helpers/github.ts";
import { zipFolderExtractEntries } from "../helpers/zip.ts";
import { defineMod } from "../mod.ts";
import { token } from "../replacement-tokens.ts";

export default defineMod("granblue-fantasy-relink-vr", async () => {
	const { download } = await getLatestFromGitHub(
		{ owner: "mark-mon", repo: "GranblueFantasyRelink-VR" },
		{
			download: (assetName) =>
				/^GranblueVR-\d+(?:\.\d+)+\.zip$/i.test(assetName),
		},
	);

	const gameFolder = token.GameExecutableFolderPath;
	const extracts = (
		await zipFolderExtractEntries(download, ".", gameFolder)
	).filter((extract) => extract.source !== "README.txt");

	return {
		tags: ["game-specific-vr"],
		gameIds: {
			Steam: ["881020"],
		},
		title: "Granblue Fantasy: Relink VR",
		author: "mark-mon",
		website: "https://github.com/mark-mon/GranblueFantasyRelink-VR",
		description:
			"Granblue Fantasy: Relink VR mod with head tracking and stereo rendering.",
		download,
		install: {
			installKind: "PerGame",
			extract: extracts,
		},
	};
});
