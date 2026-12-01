import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-borderlands-3", () =>
	ue4ssConfig({
		gameName: "Borderlands 3",
		configFolder: "Borderlands 3",
		gameIds: {
			Steam: [
				"397540",
				"1232240",
				"1232250",
				"1232251",
				"1232252",
				"1232253",
				"1232254",
				"1232255",
				"1232256",
				"1232257",
				"1233060",
				"1233061",
				"1233062",
				"1256890",
			],
			Epic: [
				"5cf86732e2744fec98a1c8a077d9f3a8",
				"1740410901da40578aa96d5e856bc1c6",
				"c204662afac64acd8a2117590be477da",
				"Catnip",
			],
			NormalizedTitle: [
				"borderlands3",
				"borderlands3deluxeeditionaudience",
				"borderlands3standardeditionaudience",
			],
		},
	}),
);
