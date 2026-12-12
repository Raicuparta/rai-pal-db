import { everyoneModBase } from "../helpers/everyone.ts";
import { getLatestFromGitHub } from "../helpers/github.ts";
import { defineMod } from "../mod.ts";
import { token } from "../replacement-tokens.ts";

export default defineMod("everyone-ue", async () => {
	const id = "everyone-ue";
	const modFolder = `${token.GameInstalledModsPath}/ue4ss/Mods/${id}`;
	const everyoneBase = everyoneModBase(`${modFolder}/scripts/native`);

	const { unreal } = await getLatestFromGitHub(
		{ owner: "raicuparta", repo: "everyone-client" },
		{ unreal: (assetName) => assetName.includes("unreal") },
	);

	return {
		...everyoneBase.base,
		engine: "Unreal",
		download: unreal,
		requiredDependencies: [{ modId: "ue4ss" }],
		install: {
			installKind: "PerGame",
			extract: [{ source: "scripts", destination: `${modFolder}/scripts` }],
			write: [{ content: "", destination: `${modFolder}/enabled.txt` }],
		},
		paths: [
			{ path: modFolder, type: "Folder" },
			everyoneBase.paths.config,
			everyoneBase.paths.sceneDumps,
			everyoneBase.paths.sharedSettings,
		],
	};
});
