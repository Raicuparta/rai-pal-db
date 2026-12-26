import { getLatestFromGitHub } from "../helpers/github.ts";
import { defineMod } from "../mod.ts";
import { token } from "../replacement-tokens.ts";

export default defineMod("uncharted-kharvox-thief-vr", async () => {
	const { download } = await getLatestFromGitHub(
		{ owner: "CactusVRStudios", repo: "KHARVOX-THIEF" },
		{
			download: (assetName) =>
				/^KHARVOX-THIEF-\d+(?:\.\d+)+\.zip$/i.test(assetName),
		},
	);

	const modFolder = `${token.GameExecutableFolderPath}/KHARVOX-THIEF`;

	return {
		tags: ["game-specific-vr"],
		gameIds: {
			Steam: ["1659420"],
		},
		title: "Uncharted: Legacy of Thieves Motion VR",
		author: "CactusVRStudios",
		website: "https://github.com/CactusVRStudios/KHARVOX-THIEF",
		description:
			"KHARVOX THIEF mod for Uncharted: Legacy of Thieves Collection with first-person motion controls.",
		download,
		install: {
			installKind: "PerGame",
			extract: [
				{
					source: "KHARVOX-THIEF",
					destination: modFolder,
				},
			],
		},
		runForGame: {
			path: `${modFolder}/ThiefLauncher.exe`,
			os: "Windows",
		},
	};
});
