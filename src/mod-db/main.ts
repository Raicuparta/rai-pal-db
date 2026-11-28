import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { publicFolder } from "../common/paths.ts";
import { MOD_DATABASE_VERSION } from "../common/versions.ts";
import stringify from "canonical-json";
import { buildMods } from "./build-mods.ts";
import { tags } from "./tags.ts";

const validationFailureExitCode = 2;

const { mods, failedModIds } = await buildMods();

const json = stringify(
	{
		tags,
		mods,
	},
	undefined,
	2,
);

if (!json) {
	throw new Error("Failed to convert mods output to JSON");
}

const targetFolder = join(publicFolder, "mod-db", String(MOD_DATABASE_VERSION));

await mkdir(targetFolder, { recursive: true });

await writeFile(join(targetFolder, "mods.json"), json);

if (failedModIds.size > 0) {
	console.error(
		`Extract validation failed for ${failedModIds.size} mod(s): ${[...failedModIds].join(", ")}`,
	);
}

process.exit(failedModIds.size > 0 ? validationFailureExitCode : 0);
