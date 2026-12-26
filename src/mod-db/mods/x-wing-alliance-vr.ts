import { getLatestFromGitHub } from "../helpers/github.ts";
import { getZipEntries, zipFolderExtractEntries } from "../helpers/zip.ts";
import { defineMod } from "../mod.ts";
import { token } from "../replacement-tokens.ts";

export default defineMod("x-wing-alliance-vr", async () => {
	const { download } = await getLatestFromGitHub(
		{ owner: "neitey", repo: "OpenXWA-Quest" },
		{
			download: (assetName) =>
				/^OpenXWA-PCVR-.*(?:win64|windows).*\.zip$/i.test(assetName),
		},
	);

	const entries = await getZipEntries(download);
	const root = [...entries]
		.find((entry) => /^OpenXWA-PCVR-[^/]+\//i.test(entry))
		?.split("/")[0];

	if (!root) {
		throw new Error("OpenXWA-PCVR root folder not found in archive");
	}

	const modFolder = `${token.GameExecutableFolderPath}/OpenXWA-PCVR`;
	const extracts = await zipFolderExtractEntries(download, root, modFolder);

	return {
		tags: ["game-specific-vr"],
		gameIds: {
			Steam: ["361670"],
		},
		title: "Star Wars: X-Wing Alliance VR",
		author: "Neitey",
		website: "https://github.com/neitey/OpenXWA-Quest",
		description:
			"OpenXWA VR port for Star Wars: X-Wing Alliance using your own game data.",
		download,
		install: {
			installKind: "PerGame",
			extract: extracts,
		},
		runForGame: {
			path: `${modFolder}/OpenXWA.exe`,
			args: ["--xr", "--game-data", ".."],
			os: "Windows",
		},
	};
});
