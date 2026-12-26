import { getLatestFromGitHub } from "../helpers/github.ts";
import { zipFolderExtractEntries } from "../helpers/zip.ts";
import { defineMod } from "../mod.ts";
import { token } from "../replacement-tokens.ts";

export default defineMod("dragons-dogma-2-dd2vr", async () => {
	const { download } = await getLatestFromGitHub(
		{ owner: "BerZerker96", repo: "Dragons-Dogma-2-VR" },
		{
			download: (assetName) =>
				/^DD2VR[-_.](?!.*(?:source|symbols|debug))\d+(?:\.\d+)+(?:[-_.][a-z0-9]+)*\.zip$/i.test(
					assetName,
				),
		},
	);

	const extracts = await zipFolderExtractEntries(
		download,
		"mod",
		token.GameExecutableFolderPath,
	);

	return {
		tags: ["game-specific-vr"],
		gameIds: {
			Steam: ["2054970"],
		},
		title: "Dragon's Dogma 2 VR (DD2VR)",
		author: "BerZerker96",
		website: "https://github.com/BerZerker96/Dragons-Dogma-2-VR",
		description:
			"DD2VR motion controls mod for Dragon's Dogma 2 with first-person stereo and head aiming.",
		download,
		install: {
			installKind: "PerGame",
			extract: extracts,
		},
	};
});
