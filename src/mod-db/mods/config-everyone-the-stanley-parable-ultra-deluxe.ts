import { defineMod } from "../mod.ts";
import { everyone } from "../helpers/everyone.ts";

export default defineMod(
	"config-everyone-the-stanley-parable-ultra-deluxe",
	() =>
		everyone.config({
			gameSlug: "the-stanley-parable-ultra-deluxe",
			gameName: "The Stanley Parable: Ultra Deluxe",
			gameIds: {
				NormalizedExecutable: ["thestanleyparableultradeluxe"],
				Steam: ["1703340"],
			},
		}),
);
