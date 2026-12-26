import { getLatestFromGitHub } from "../helpers/github.ts";
import { zipFolderExtractEntries } from "../helpers/zip.ts";
import { defineMod } from "../mod.ts";
import { token } from "../replacement-tokens.ts";

export default defineMod("mgs4-pcvr", async () => {
	const { download } = await getLatestFromGitHub(
		{ owner: "Shiffo0", repo: "MGS4-PCVR", allowPreRelease: true },
		{
			download: (assetName) =>
				/^MGS4-PCVR-v.*-win64\.zip$/i.test(assetName),
		},
	);

	const gameFolder = token.GameExecutableFolderPath;
	const excluded = new Set([
		"LICENSE",
		"README.md",
		"RELEASE_NOTES.md",
		"THIRD_PARTY_NOTICES.md",
	]);
	const extracts = (
		await zipFolderExtractEntries(download, ".", gameFolder)
	).filter(
		(extract) =>
			!extract.source.includes("\\") && !excluded.has(extract.source),
	);

	return {
		tags: ["game-specific-vr"],
		gameIds: {
			Steam: ["2492670"],
		},
		title: "Metal Gear Solid 4 VR",
		author: "Shiffo0",
		website: "https://github.com/Shiffo0/MGS4-PCVR",
		description:
			"MGS4-PCVR mod for Metal Gear Solid 4: Guns of the Patriots Master Collection.",
		download,
		install: {
			installKind: "PerGame",
			extract: extracts,
		},
	};
});
