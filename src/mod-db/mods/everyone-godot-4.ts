import { everyoneModBase } from "../helpers/everyone.ts";
import { getLatestFromGitHub } from "../helpers/github.ts";
import { defineMod } from "../mod.ts";
import { token } from "../replacement-tokens.ts";

export default defineMod("everyone-godot-4", async () => {
	const modFolder = `${token.GameInstalledModsPath}/godot-loader-4/mods/everyone`;
	const everyoneBase = everyoneModBase(`${modFolder}/native`);

	const { godot4 } = await getLatestFromGitHub(
		{ owner: "raicuparta", repo: "everyone-client" },
		{ godot4: (assetName) => assetName.includes("godot-4") },
	);

	return {
		...everyoneBase.base,
		engine: "Godot",
		engineVersionRange: {
			minimum: { major: 4 },
		},
		download: godot4,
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
