// Uso (dentro de gerador/): node render.mjs video01_sabre_luke_v2.mjs
import path from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "./engine.mjs";
const specFile = path.resolve(process.argv[2]);
const mod = await import(pathToFileURL(specFile).href);
// saída em gerador/out/ (fora do git)
await build(mod.default, path.resolve(path.dirname(specFile), "out"));
process.exit(0);
