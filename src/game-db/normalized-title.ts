import type { Game } from "./game.ts";

// Hey! If you're changing this, note that Rai Pal also has a very similar algo for normalizing titles,
// and these need to be mostly in sync with each other.
// It's annoying, but I couldn't think of a good way around this,
// other than not doing the merging on the db side at all,
// which would make the db a lot bigger and move a lot of work to the frontend.

const DEMO_REGEX = /\(\s*demo\s*\)$/i;
const BRACKETS_REGEX = /\[.*?\]|\(.*?\)|\{.*?\}|<.*?>/g;
const SEPARATORS_REGEX = /\s-\s.+/;
const EDITION_REGEX =
	/\b(?:standard|pc|deluxe|collectors|ultimate|definitive)\s+edition.*$/i;

function normalizeTitle(title: string): string {
	return title
		.normalize("NFKD")
		.replace(
			/(\p{Script=Latin}|\p{Script=Greek}|\p{Script=Cyrillic})\p{M}+/gu,
			"$1",
		)
		.replace(/[^\p{L}\p{N}\p{M}]+/gu, "")
		.toLowerCase();
}

export function getPrimaryNormalizedTitle(title: string): string | undefined {
	const normalizedTitle = normalizeTitle(title);
	return normalizedTitle || undefined;
}

// Titles given by the game providers can have all sorts of trash.
// But we want to be able to use the titles to match games from different providers.
// So we need to normalize the titles.
// Some ways of normalizing the titles work for some games/providers, some work for others.
// So we have a list of different normalization methods, so we can try each one later.
export function getAllNormalizedTitles(title: string): Set<string> {
	const normalizedTitles = [
		normalizeTitle(title),
		normalizeTitle(title.replace(DEMO_REGEX, "")),
		normalizeTitle(title.replace(BRACKETS_REGEX, "")),
		normalizeTitle(title.replace(SEPARATORS_REGEX, "")),
		normalizeTitle(title.replace(EDITION_REGEX, "")),
	].filter(Boolean);

	return new Set(normalizedTitles);
}
