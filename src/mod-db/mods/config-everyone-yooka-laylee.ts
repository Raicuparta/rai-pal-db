import { defineMod } from "../mod.ts";
import { everyone } from "../helpers/everyone.ts";

export default defineMod("config-everyone-yooka-laylee", () =>
	everyone.config({
		gameSlug: "yooka-laylee",
		gameName: "Yooka-Laylee",
		gameIds: {
			Gog: ["1445853962", "1354053863"],
			NormalizedExecutable: ["yookalaylee64"],
			Steam: ["360830", "426750"],
		},
	}),
);
