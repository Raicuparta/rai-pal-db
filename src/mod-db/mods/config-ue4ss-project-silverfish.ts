import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-project-silverfish", () =>
	ue4ssConfig({
		gameName: "Project Silverfish",
		configFolder: "Project Silverfish",
		gameIds: {
			Steam: ["2941710"],
			NormalizedTitle: ["projectsilverfish"],
		},
	}),
);
