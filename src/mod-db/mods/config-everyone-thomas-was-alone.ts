import { defineMod } from "../mod.ts";
import { everyone } from "../helpers/everyone.ts";

export default defineMod("config-everyone-thomas-was-alone", () =>
	everyone.config({
		gameSlug: "thomas-was-alone",
		gameName: "Thomas Was Alone",
		gameIds: {
			NormalizedExecutable: ["thomaswasalone"],
			Steam: ["220780"],
		},
	}),
);
