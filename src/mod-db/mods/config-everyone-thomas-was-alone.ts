import { defineMod } from "../mod.ts";
import { everyoneConfig } from "../helpers/everyone.ts";

export default defineMod("config-everyone-thomas-was-alone", () =>
	everyoneConfig({
		gameSlug: "thomas-was-alone",
		gameName: "Thomas Was Alone",
		gameIds: {
			NormalizedExecutable: ["thomaswasalone"],
			Steam: ["220780"],
		},
	}),
);
