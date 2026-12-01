import { ue4ssConfig } from "../helpers/ue4ss-configs.ts";
import { defineMod } from "../mod.ts";

export default defineMod("config-ue4ss-black-myth-wukong", () =>
	ue4ssConfig({
		gameName: "Black Myth: Wukong",
		configFolder: "Wukong",
		gameIds: {
			Steam: ["2358720", "2672610", "3132990"],
			Epic: [
				"a3a81029d0a947bfb81055b9eda2c1ff",
				"4711fc03ba854459a0a14865e4169b21",
				"4759142cd1f844f1960cb09ea6d3cd45",
				"f0edfab4917c4fcf90e78d93c6c51445",
				"f53c5471fd0e47619e72b6d21a527abe",
				"3f390b9040be445d9ff5aa6bbcfc5cf3",
			],
			NormalizedTitle: [
				"blackmythwukong",
				"blackmythwukongdeluxeeditionupgradeseasonpassaudience",
				"blackmythwukongdeluxeeditioneditionaudience",
				"blackmythwukongdeluxeeditionupgrade",
			],
		},
	}),
);
