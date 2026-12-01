import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-lies-of-p", () =>
	ue4ssConfig({
		gameName: "Lies of P",
		configFolder: "Lies of P",
		gameIds: {
			Steam: ["1627720", "2325281", "1938420", "2848330"],
			NormalizedTitle: ["liesofp"],
		},
	}),
);
