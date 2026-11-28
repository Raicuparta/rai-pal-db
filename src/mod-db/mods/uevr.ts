import { getLatestFromGitHub } from "../helpers/github.ts";
import { uevrBase } from "../helpers/uevr.ts";
import { defineMod } from "../mod.ts";

export default defineMod("uevr", async () => {
	const { uevr } = await getLatestFromGitHub(
		{ owner: "praydog", repo: "UEVR" },
		{ uevr: (assetName) => assetName === "UEVR.zip" },
	);

	return {
		...uevrBase("uevr"),
		title: "UEVR",
		description: "Universal VR mod for Unreal Engine games.",
		download: uevr,
	};
});
