import { everyone } from "../helpers/everyone.ts";
import { getLatestFromGitHub } from "../helpers/github.ts";
import { defineMod } from "../mod.ts";
import { token } from "../replacement-tokens.ts";

export default defineMod("everyone-godot-4", async () => {
	const modFolder = `${token.GameInstalledModsPath}/godot-loader-4/mods/everyone`;
	const configPath = everyone.paths.godotConfig(modFolder);

	const { godot4 } = await getLatestFromGitHub(
		{ owner: "raicuparta", repo: "everyone-client" },
		{ godot4: (assetName) => assetName.includes("godot-4") },
	);

	return {
		...everyone.base,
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
			{ path: configPath, type: "File" },
			everyone.paths.sharedSettings(),
		],
	};
});
