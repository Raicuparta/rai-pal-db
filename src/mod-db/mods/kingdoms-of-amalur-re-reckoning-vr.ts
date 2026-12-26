import { getLatestFromGitHub } from "../helpers/github.ts";
import { zipFolderExtractEntries } from "../helpers/zip.ts";
import { defineMod } from "../mod.ts";
import { token } from "../replacement-tokens.ts";

export default defineMod("kingdoms-of-amalur-re-reckoning-vr", async () => {
	const { download } = await getLatestFromGitHub(
		{ owner: "mark-mon", repo: "KoA-ReReckoning-VR" },
		{
			download: (assetName) =>
				/^KoA-ReReckoning-VR-v?\d+(?:\.\d+)+\.zip$/i.test(assetName),
		},
	);

	const gameFolder = token.GameExecutableFolderPath;
	const extracts = (
		await zipFolderExtractEntries(download, ".", gameFolder)
	).filter(
		(extract) => !["LICENSE", "README.txt"].includes(extract.source),
	);

	return {
		tags: ["game-specific-vr"],
		gameIds: {
			Steam: ["1041720"],
		},
		title: "Kingdoms of Amalur: Re-Reckoning VR",
		author: "mark-mon",
		website: "https://github.com/mark-mon/KoA-ReReckoning-VR",
		description:
			"Kingdoms of Amalur: Re-Reckoning VR mod with native stereo rendering.",
		download,
		install: {
			installKind: "PerGame",
			extract: extracts,
		},
	};
});
