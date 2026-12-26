import { getLatestFromGitHub } from "../helpers/github.ts";
import { getZipEntries, zipFolderExtractEntries } from "../helpers/zip.ts";
import { defineMod } from "../mod.ts";
import { token } from "../replacement-tokens.ts";

export default defineMod("witcher-2-vr", async () => {
	const { download } = await getLatestFromGitHub(
		{ owner: "BerZerker96", repo: "Witcher2-VR" },
		{
			download: (assetName) =>
				/^W2VR_\d+(?:\.\d+)+\.zip$/i.test(assetName),
		},
	);

	const entries = await getZipEntries(download);
	const modEntry = [...entries].find((entry) =>
		/^W2VR_[^/]+\/mod\//i.test(entry),
	);

	if (!modEntry) {
		throw new Error("W2VR mod folder not found in archive");
	}

	const modFolder = `${modEntry.split("/")[0]}/mod`;
	const extracts = await zipFolderExtractEntries(
		download,
		modFolder,
		token.GameExecutableFolderPath,
	);

	return {
		tags: ["game-specific-vr"],
		gameIds: {
			Steam: ["20920"],
		},
		title: "The Witcher 2: Assassins of Kings VR",
		author: "BerZerker96",
		website: "https://github.com/BerZerker96/Witcher2-VR",
		description:
			"The Witcher 2 VR mod with stereo rendering, head tracking and first-person view.",
		download,
		install: {
			installKind: "PerGame",
			extract: extracts,
		},
	};
});
