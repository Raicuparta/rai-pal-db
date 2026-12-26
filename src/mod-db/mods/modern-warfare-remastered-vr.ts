import { getLatestFromGitHub } from "../helpers/github.ts";
import { zipFolderExtractEntries } from "../helpers/zip.ts";
import { defineMod } from "../mod.ts";
import { token } from "../replacement-tokens.ts";

export default defineMod("modern-warfare-remastered-vr", async () => {
	const { download } = await getLatestFromGitHub(
		{ owner: "lesan0622", repo: "MWR-VR", allowPreRelease: true },
		{
			download: (assetName) => {
				const lower = assetName.toLowerCase();
				return (
					lower.startsWith("mwr-vr-") &&
					lower.endsWith(".zip") &&
					!lower.includes("source")
				);
			},
		},
	);

	const gameFolder = token.GameExecutableFolderPath;
	const extracts = (
		await zipFolderExtractEntries(download, ".", gameFolder)
	).filter(
		(extract) =>
			!["LICENSE", "Release-Notes.md", "THIRD_PARTY_NOTICES.md", "licenses"].includes(
				extract.source,
			),
	);

	return {
		tags: ["game-specific-vr"],
		gameIds: {
			Steam: ["393080"],
		},
		title: "Call of Duty: Modern Warfare Remastered VR",
		author: "lesan0622 / Sian",
		website: "https://github.com/lesan0622/MWR-VR",
		description:
			"Call of Duty: Modern Warfare Remastered VR mod with tracked hands and physical reloading.",
		download,
		install: {
			installKind: "PerGame",
			extract: extracts,
		},
		runForGame: {
			path: `${gameFolder}/overlord.exe`,
			os: "Windows",
		},
	};
});
