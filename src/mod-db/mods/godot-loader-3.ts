import { godotLoader } from "../helpers/godot.ts";
import { defineMod } from "../mod.ts";

export default defineMod("godot-loader-3", () => godotLoader(3));
