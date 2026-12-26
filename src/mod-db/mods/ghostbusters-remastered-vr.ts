import { getLatestFromGitHub } from "../helpers/github.ts";
import { zipFolderExtractEntries } from "../helpers/zip.ts";
import { defineMod } from "../mod.ts";
import { token } from "../replacement-tokens.ts";

export default defineMod("ghostbusters-remastered-vr", async () => {
	const { download } = await getLatestFromGitHub(
		{ owner: "ObjectivismV", repo: "GBVR" },
		{
			download: (assetName) =>
				/^Ghostbusters_VR_V\d+(?:\.\d+)+\.zip$/i.test(assetName),
		},
	);

	const extracts = await zipFolderExtractEntries(
		download,
		"bin",
		`${token.GameExecutableFolderPath}/bin`,
	);

	return {
		tags: ["game-specific-vr"],
		gameIds: {
			Steam: ["1449280"],
		},
		title: "Ghostbusters: The Video Game Remastered VR",
		author: "ObjectivismV / Toxicly",
		website: "https://github.com/ObjectivismV/GBVR",
		description:
			"Ghostbusters: The Video Game Remastered VR mod with first-person motion controls.",
		download,
		install: {
			installKind: "PerGame",
			extract: extracts,
		},
	};
});
