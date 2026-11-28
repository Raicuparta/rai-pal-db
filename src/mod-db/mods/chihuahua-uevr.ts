import { getLatestFromGitHub } from "../helpers/github.ts";
import { sharedModFolder } from "../paths.ts";
import { defineMod } from "../mod.ts";
import { token } from "../replacement-tokens.ts";

export default defineMod("chihuahua-uevr", async () => {
	const id = "chihuahua-uevr";
	const folder = sharedModFolder(id);

	const { chihuahua } = await getLatestFromGitHub(
		{ owner: "keton", repo: "chihuahua" },
		{ chihuahua: (assetName) => assetName === "chihuahua.zip" },
	);

	return {
		title: "Chihuahua",
		tags: ["uevr"],
		author: "Keton",
		engine: "Unreal",
		gameOs: "Windows",
		description: "Simple injector/game launcher for UEVR",
		website: "https://github.com/keton/chihuahua",
		download: chihuahua,
		install: {
			installKind: "Shared",
			extract: [{ source: ".", destination: folder }],
		},
		paths: [
			{
				type: "Folder",
				path: folder,
			},
		],
		runForGame: {
			path: `${folder}/chihuahua.exe`,
			args: [
				token.GameExecutablePath,
				"--delay",
				"20",
				"--launch-cmd",
				token.GameStartCommand,
				"--launch-args",
				token.GameStartCommandArgs,
			],
			os: "Windows",
		},
		runStandalone: {
			path: `${folder}/chihuahua.exe`,
			os: "Windows",
		},
	};
});
