import { getLatestFromGitHub } from "../helpers/github.ts";
import { zipFolderExtractEntries } from "../helpers/zip.ts";
import { defineMod } from "../mod.ts";
import { token } from "../replacement-tokens.ts";

export default defineMod("dragons-dogma-dark-arisen-vr", async () => {
	const { download } = await getLatestFromGitHub(
		{ owner: "Braxusx", repo: "DDDAVR" },
		{
			download: (assetName) =>
				/^DragonsDogmaVR-\d+(?:\.\d+)+\.zip$/i.test(assetName),
		},
	);

	const extracts = await zipFolderExtractEntries(
		download,
		"manual_install",
		token.GameExecutableFolderPath,
	);

	return {
		tags: ["game-specific-vr"],
		gameIds: {
			Steam: ["367500"],
		},
		title: "Dragon's Dogma: Dark Arisen VR",
		author: "Braxus",
		website: "https://github.com/Braxusx/DDDAVR",
		description:
			"Dragon's Dogma: Dark Arisen VR mod with stereo views and gamepad controls.",
		download,
		install: {
			installKind: "PerGame",
			extract: extracts,
		},
	};
});
