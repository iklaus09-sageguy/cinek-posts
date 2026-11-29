// Uso (dentro de gerador/): node capa.mjs videoNN_tema.mjs  -> refaz só a capa em out/
import path from "node:path";
import { pathToFileURL } from "node:url";
import { buildCover } from "./engine.mjs";
const specFile = path.resolve(process.argv[2]);
const mod = await import(pathToFileURL(specFile).href);
await buildCover(mod.default, path.resolve(path.dirname(specFile), "out"));
process.exit(0);
