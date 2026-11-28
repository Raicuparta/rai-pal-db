import { readdir } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { hash } from "canonical-json/hash";
import { isDefinedMod } from "./mod.ts";
import type { Mod, ModBase, ModDefinition } from "./mod.ts";
import { getPreviousMods } from "./previous-mods.ts";
import { validateModExtracts } from "./validate-extracts.ts";

const modsFolder = join(import.meta.dirname, "mods");

const requiredStringFields = [
	"id",
	"title",
	"author",
	"website",
	"description",
] as const;

export type BuiltMods = {
	mods: Mod[];
	failedModIds: Set<string>;
};

function validateMod(mod: ModBase, file: string) {
	for (const field of requiredStringFields) {
		const value = mod[field];
		if (typeof value !== "string" || value.length === 0) {
			throw new Error(
				`${file}: mod field "${field}" must be a non-empty string`,
			);
		}
	}
}

export async function buildMods(): Promise<BuiltMods> {
	const entries = await readdir(modsFolder, { withFileTypes: true });

	const subfolders = entries.filter((entry) => entry.isDirectory());
	if (subfolders.length > 0) {
		throw new Error(
			`Mod files must be flat in ${modsFolder}, found subfolders: ${subfolders
				.map((entry) => entry.name)
				.join(", ")}`,
		);
	}

	const unexpectedFiles = entries.filter(
		(entry) => !entry.isFile() || !entry.name.endsWith(".ts"),
	);
	if (unexpectedFiles.length > 0) {
		throw new Error(
			`Only .ts mod files are allowed in ${modsFolder}, found: ${unexpectedFiles
				.map((entry) => entry.name)
				.join(", ")}`,
		);
	}

	const fileNames = entries.map((entry) => entry.name).sort();
	const definitions: { file: string; definition: ModDefinition }[] = [];
	const modIds = new Map<string, string>();

	for (const fileName of fileNames) {
		const modUrl = pathToFileURL(join(modsFolder, fileName));

		let module: Record<string, unknown>;
		try {
			module = await import(modUrl.href);
		} catch (error) {
			throw new Error(`Failed to load mod file ${fileName}: ${error}`);
		}

		const exportNames = Object.keys(module);
		if (exportNames.length !== 1 || exportNames[0] !== "default") {
			throw new Error(
				`${fileName}: mod files must export only a default mod, found exports: ${exportNames.join(", ")}`,
			);
		}

		const definition = module.default;
		if (!isDefinedMod(definition)) {
			throw new Error(
				`${fileName}: default export must be wrapped in defineMod()`,
			);
		}

		const existingFile = modIds.get(definition.id);
		if (existingFile) {
			throw new Error(
				`${fileName}: mod id "${definition.id}" is already used by ${existingFile}`,
			);
		}

		modIds.set(definition.id, fileName);
		definitions.push({ file: fileName, definition });
	}

	const previousMods = await getPreviousMods();
	const previousById = new Map(previousMods.map((mod) => [mod.id, mod]));
	const mods: Mod[] = [];
	const failedModIds = new Set<string>();

	for (const { file, definition } of definitions) {
		try {
			const built = await definition.build();
			const builtId = (built as { id?: unknown }).id;

			if (builtId !== undefined && builtId !== definition.id) {
				throw new Error(
					`mod id mismatch: defineMod id "${definition.id}" but build returned "${String(builtId)}"`,
				);
			}

			const mod: ModBase = { ...built, id: definition.id };
			validateMod(mod, file);
			await validateModExtracts(mod, previousById.get(definition.id));
			mods.push({ ...mod, hash: hash(mod) });
		} catch (error) {
			failedModIds.add(definition.id);
			console.error(
				`Failed to update mod ${definition.id} (${file}): ${error instanceof Error ? error.message : String(error)}`,
			);

			const previous = previousById.get(definition.id);

			if (previous) {
				console.warn(`Keeping previous version of mod ${definition.id}`);
				mods.push(previous);
			} else {
				console.warn(
					`Skipping new mod ${definition.id} because it has no previous version`,
				);
			}
		}
	}

	return { mods, failedModIds };
}
