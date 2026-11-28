import {
	getCachedZipEntries,
	getZipEntries,
	zipHasSource,
} from "./helpers/zip-extracts.ts";
import type { Mod, ModBase } from "./mod.ts";

export async function validateModExtracts(
	mod: ModBase,
	previous: Mod | undefined,
): Promise<void> {
	const extracts = mod.install?.extract;
	if (!extracts?.length) {
		return;
	}

	if (!mod.download) {
		throw new Error(`Mod has extract steps but no download: ${mod.id}`);
	}

	const versionChanged =
		!previous ||
		previous.download?.id !== mod.download.id ||
		previous.download?.url !== mod.download.url;
	const previousSources = new Set(
		(previous?.install?.extract ?? []).map((extract) => extract.source),
	);
	const hasNewSource = extracts.some(
		(extract) => !previousSources.has(extract.source),
	);
	const cachedEntries = getCachedZipEntries(mod.download);

	if (!versionChanged && !hasNewSource && !cachedEntries) {
		return;
	}

	const entries = await (cachedEntries ?? getZipEntries(mod.download));

	for (const extract of extracts) {
		if (!zipHasSource(entries, extract.source)) {
			throw new Error(
				`Mod extract source not found in zip: mod=${mod.id} source=${extract.source}`,
			);
		}
	}
}
