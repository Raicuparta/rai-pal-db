import { getLatestFromGitHub } from "../helpers/github.ts";
import { zipFolderExtractEntries } from "../helpers/zip.ts";
import { defineMod } from "../mod.ts";
import { token } from "../replacement-tokens.ts";

export default defineMod("mgs2-pcvr", async () => {
	const { download } = await getLatestFromGitHub(
		{ owner: "Shiffo0", repo: "MGS2-PCVR" },
		{
			download: (assetName) => /^MGS2-PCVR-v.*\.zip$/i.test(assetName),
		},
	);

	const gameFolder = token.GameExecutableFolderPath;
	const excluded = new Set([
		"FILES.sha256",
		"LICENSE",
		"README.md",
		"RELEASE_NOTES.md",
		"THIRD_PARTY_NOTICES.md",
		"licenses",
		"media",
	]);
	const extracts = (
		await zipFolderExtractEntries(download, ".", gameFolder)
	).filter((extract) => !excluded.has(extract.source));

	return {
		tags: ["game-specific-vr"],
		gameIds: {
			Steam: ["2131640"],
		},
		title: "Metal Gear Solid 2 VR",
		author: "Shiffo0",
		website: "https://github.com/Shiffo0/MGS2-PCVR",
		description:
			"MGS2-PCVR mod for Metal Gear Solid 2: Sons of Liberty Master Collection.",
		download,
		install: {
			installKind: "PerGame",
			extract: extracts,
		},
	};
});
