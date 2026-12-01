import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-grounded", () =>
	ue4ssConfig({
		gameName: "Grounded",
		configFolder: "Grounded",
		gameIds: {
			Steam: ["962130", "2161390"],
			Xbox: ["9PJTHRNVH62H"],
			NormalizedTitle: ["grounded"],
		},
	}),
);
