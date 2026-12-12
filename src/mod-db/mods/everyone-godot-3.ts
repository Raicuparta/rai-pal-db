import { everyoneModBase } from "../helpers/everyone.ts";
import { getLatestFromGitHub } from "../helpers/github.ts";
import { defineMod } from "../mod.ts";
import { token } from "../replacement-tokens.ts";

export default defineMod("everyone-godot-3", async () => {
	const modFolder = `${token.GameInstalledModsPath}/godot-loader-3/mods/everyone`;
	const everyoneBase = everyoneModBase(`${modFolder}/native`);

	const { godot3 } = await getLatestFromGitHub(
		{ owner: "raicuparta", repo: "everyone-client" },
		{ godot3: (assetName) => assetName.includes("godot-3") },
	);

	return {
		...everyoneBase.base,
		engine: "Godot",
		engineVersionRange: {
			minimum: { major: 3 },
			maximum: { major: 3 },
		},
		download: godot3,
		requiredDependencies: [{ tag: "godot-loader" }],
		install: {
			installKind: "PerGame",
			extract: [{ source: ".", destination: modFolder }],
		},
		paths: [
			{ path: modFolder, type: "Folder" },
			everyoneBase.paths.config,
			everyoneBase.paths.sceneDumps,
			everyoneBase.paths.sharedSettings,
		],
	};
});
