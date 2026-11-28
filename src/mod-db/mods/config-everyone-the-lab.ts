import { defineMod } from "../mod.ts";
import { everyoneConfig } from "../helpers/everyone.ts";

export default defineMod("config-everyone-the-lab", () =>
	everyoneConfig({
		gameSlug: "the-lab",
		gameName: "The Lab",
		gameIds: {
			NormalizedExecutable: ["thelab"],
			Steam: ["450390"],
		},
	}),
);
