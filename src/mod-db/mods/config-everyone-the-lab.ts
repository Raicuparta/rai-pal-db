import { defineMod } from "../mod.ts";
import { everyone } from "../helpers/everyone.ts";

export default defineMod("config-everyone-the-lab", () =>
	everyone.config({
		gameSlug: "the-lab",
		gameName: "The Lab",
		gameIds: {
			NormalizedExecutable: ["thelab"],
			Steam: ["450390"],
		},
	}),
);
