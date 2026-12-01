import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-romeo-is-a-dead-man", () =>
	ue4ssConfig({
		gameName: "Romeo Is a Dead Man",
		configFolder: "RomeoIsADeadMan",
		gameIds: {
			Steam: ["3050900"],
			NormalizedTitle: ["romeoisadeadman"],
		},
	}),
);
