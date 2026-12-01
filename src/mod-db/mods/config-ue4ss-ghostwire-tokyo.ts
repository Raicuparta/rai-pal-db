import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-ghostwire-tokyo", () =>
	ue4ssConfig({
		gameName: "Ghostwire: Tokyo",
		configFolder: "Ghost Wire Tokyo",
		gameIds: {
			Steam: ["1475810", "1702820", "1702821", "1944840", "2650130"],
			Epic: [
				"d0083c0713b140709d92ac02b179cbf2",
				"007ff8f4e30845a687e66aa77eb3e965",
			],
			Gog: ["1180670910", "1772404570", "1486490536", "1203320424", "1383417467"],
			Xbox: ["9PKP39CL0C8D"],
			NormalizedTitle: ["ghostwiretokyo"],
		},
	}),
);
