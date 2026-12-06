import { defineMod } from "../mod.ts";
import { everyone } from "../helpers/everyone.ts";

export default defineMod("config-everyone-else-heart-break", () =>
	everyone.config({
		gameSlug: "else-heart-break",
		gameName: "Else Heart.Break()",
		gameIds: {
			Gog: ["1442485613"],
			NormalizedExecutable: ["elseheartbreak"],
			Steam: ["400110"],
		},
	}),
);
