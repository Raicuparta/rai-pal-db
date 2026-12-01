import type { GameIds, ModData, ModExtract, ModPath } from "../mod.ts";
import { token } from "../replacement-tokens.ts";
import { getLatestFromGitHub } from "./github.ts";
import { zipFolderExtractEntries } from "./zip.ts";

export type Ue4ssConfigOptions = {
	gameName: string;
	gameIds: GameIds;
	configFolder: string;
};

const ue4ssFolder = `${token.GameInstalledModsPath}/ue4ss`;

const configFileNames = [
	"UE4SS-settings.ini",
	"UE4SS_Signatures",
	"MemberVariableLayout.ini",
	"VTableLayout.ini",
] as const;

function getConfigPaths(extracts: ModExtract[]): ModPath[] {
	return configFileNames.flatMap((fileName) => {
		const extract = extracts.find(({ source }) =>
			source.replace(/\/+$/, "").endsWith(`/${fileName}`),
		);

		if (!extract) return [];

		return [
			{
				path: extract.destination,
				type: fileName === "UE4SS_Signatures" ? "Folder" : "File",
			} as const,
		];
	});
}

// UE4SS ships some game configs in a single zip, so we distribute that same zip multiple times for each game.
export async function ue4ssConfig({
	gameName,
	gameIds,
	configFolder,
}: Ue4ssConfigOptions): Promise<ModData> {
	const { configs } = await getLatestFromGitHub(
		{
			owner: "UE4SS-RE",
			repo: "RE-UE4SS",
		},
		{
			configs: (assetName) => assetName === "zCustomGameConfigs.zip",
		},
	);

	const extracts = (
		await zipFolderExtractEntries(configs, configFolder, ue4ssFolder)
	).filter(({ source }) => !/(^|\/)readme\.md$/i.test(source));

	return {
		tags: ["ue4ss-config"],
		gameIds,
		title: `UE4SS Config for ${gameName}`,
		author: "UE4SS-RE",
		website: "https://github.com/UE4SS-RE/RE-UE4SS",
		description: `Game-specific UE4SS settings, layouts and signatures needed to make UE4SS work with ${gameName}.`,
		download: configs,
		install: {
			installKind: "PerGame",
			dependencyOnly: true,
			extract: extracts,
		},
		paths: getConfigPaths(extracts),
	};
}
