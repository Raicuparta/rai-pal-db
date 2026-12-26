import { getLatestFromGitHub } from "../helpers/github.ts";
import { zipFolderExtractEntries } from "../helpers/zip.ts";
import { defineMod } from "../mod.ts";
import { token } from "../replacement-tokens.ts";

export default defineMod("call-of-duty-2-vr", async () => {
	const { download } = await getLatestFromGitHub(
		{ owner: "lambda-gab", repo: "cod2-vr" },
		{
			download: (assetName) =>
				/^cod2-vr-manual-install\.zip$/i.test(assetName),
		},
	);

	const gameFolder = token.GameExecutableFolderPath;
	const extracts = await zipFolderExtractEntries(
		download,
		".",
		gameFolder,
	);

	return {
		tags: ["game-specific-vr"],
		gameIds: {
			Steam: ["2630"],
		},
		title: "Call of Duty 2 VR",
		author: "lambda-gab",
		website: "https://github.com/lambda-gab/cod2-vr",
		description: "Call of Duty 2 VR mod with motion controls.",
		download,
		install: {
			installKind: "PerGame",
			extract: extracts,
		},
		runForGame: {
			path: `${gameFolder}/Call of Duty 2 VR.exe`,
			os: "Windows",
		},
	};
});
