import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-atomic-heart", () =>
	ue4ssConfig({
		gameName: "Atomic Heart",
		configFolder: "Atomic Heart",
		gameIds: {
			Steam: [
				"668580",
				"2214820",
				"2214821",
				"2214822",
				"2214823",
				"2214825",
				"2214826",
				"2214830",
				"2214824",
			],
			NormalizedTitle: ["atomicheart"],
		},
	}),
);
