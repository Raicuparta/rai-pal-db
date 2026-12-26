import { getLatestFromGitHub } from "../helpers/github.ts";
import { getZipEntries, zipFolderExtractEntries } from "../helpers/zip.ts";
import { defineMod } from "../mod.ts";
import { token } from "../replacement-tokens.ts";

export default defineMod("blood-dragon-vr", async () => {
	const { download } = await getLatestFromGitHub(
		{
			owner: "DrGonzaga",
			repo: "blood-dragon-vr",
			allowPreRelease: true,
		},
		{
			download: (assetName) =>
				/^BloodDragonVR-.*\.zip$/i.test(assetName),
		},
	);

	const entries = await getZipEntries(download);
	const manualEntry = [...entries].find((entry) =>
		/^[^/]+\/Manual install\/bin\//i.test(entry),
	);

	if (!manualEntry) {
		throw new Error("Blood Dragon manual install folder not found in archive");
	}

	const manualFolder = `${manualEntry.split("/")[0]}/Manual install/bin`;
	const extracts = await zipFolderExtractEntries(
		download,
		manualFolder,
		token.GameExecutableFolderPath,
	);

	return {
		tags: ["game-specific-vr"],
		gameIds: {
			Steam: ["233270"],
		},
		title: "Far Cry 3 Blood Dragon VR",
		author: "DrGonzaga",
		website: "https://github.com/DrGonzaga/blood-dragon-vr",
		description:
			"Far Cry 3 Blood Dragon VR mod with stereo rendering and head tracking.",
		download,
		install: {
			installKind: "PerGame",
			extract: extracts,
		},
	};
});
