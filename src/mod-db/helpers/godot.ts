import type { ModData } from "../mod.ts";
import { token } from "../replacement-tokens.ts";

const website = "https://github.com/Raicuparta/gdscript-loader";

// Each zip contains a single `script-loader.gd`, built and published by the
// gdscript-loader release workflow.
const downloadBase =
	"https://github.com/Raicuparta/gdscript-loader/releases/download/v0.1.0";

export function godotLoader(major: 3 | 4): ModData {
	const id = `godot-loader-${major}`;
	const modFolder = `${token.GameInstalledModsPath}/${id}`;
	const scriptLoaderGdPath = `${modFolder}/script-loader.gd`;
	const godotLogPath = `${token.MaybeWineRoot}${modFolder}/godot.log`;
	const loggingSection = major === 3 ? "logging" : "debug";

	return {
		tags: ["godot-loader"],
		engine: "Godot",
		engineVersionRange: {
			minimum: { major },
			...(major === 3 ? { maximum: { major } } : {}),
		},
		title: `Godot ${major} Mod Loader`,
		author: "Raicuparta",
		website,
		description: "Basic mod loader for Godot games.",
		download: {
			id: "0.1.0",
			url: `${downloadBase}/godot-${major}.zip`,
		},
		install: {
			installKind: "PerGame",
			extract: [
				{
					source: "script-loader.gd",
					destination: scriptLoaderGdPath,
				},
			],
			write: [
				{
					content: `[autoload]
ModLoaderStore="${token.MaybeWineRoot}${scriptLoaderGdPath}"

[${loggingSection}]
file_logging/enable_file_logging=true
file_logging/enable_file_logging.pc=true
file_logging/log_path="${godotLogPath}"
file_logging/max_log_files=0
`,
					destination: `${token.GameExecutableFolderPath}/override.cfg`,
				},
			],
		},
		paths: [
			{
				type: "Folder",
				path: modFolder,
			},
			{
				type: "File",
				path: godotLogPath,
			},
		],
	};
}
