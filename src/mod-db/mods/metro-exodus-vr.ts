import { getLatestFromGitHub } from "../helpers/github.ts";
import { defineMod } from "../mod.ts";
import { token } from "../replacement-tokens.ts";

export default defineMod("metro-exodus-vr", async () => {
	const { download } = await getLatestFromGitHub(
		{ owner: "RippeR37", repo: "MetroExodusVR", allowPreRelease: true },
		{
			download: (assetName) =>
				/^MetroExodusVR[-_]\d[^/]*\.zip$/i.test(assetName),
		},
	);

	const modFolder = `${token.GameExecutableFolderPath}/MetroExodusVR`;

	return {
		tags: ["game-specific-vr"],
		gameIds: {
			Steam: ["412020"],
		},
		title: "Metro Exodus VR",
		author: "RippeR37",
		website: "https://github.com/RippeR37/MetroExodusVR",
		description: "Metro Exodus VR mod with motion controls and physical interactions.",
		download,
		install: {
			installKind: "PerGame",
			extract: [
				{
					source: "MetroExodusVR",
					destination: modFolder,
				},
			],
		},
		runForGame: {
			path: `${modFolder}/MetroExodusVR.exe`,
			os: "Windows",
		},
	};
});
