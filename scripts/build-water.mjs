// Builds the browser scripts from their TypeScript sources by stripping types:
//   js/src/water-ripple.ts -> js/water-ripple.js   (water-ripple buttons)
//   js/src/lamp-rail.ts    -> js/lamp-rail.js      (pendant lamp rail)
// Needs Node 22.13+ (uses the built-in module.stripTypeScriptTypes; no npm install).
//   node scripts/build-water.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { stripTypeScriptTypes } from "node:module";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
for (const name of ["water-ripple", "lamp-rail"]) {
  const src = readFileSync(`${root}js/src/${name}.ts`, "utf8");
  const js = stripTypeScriptTypes(src, { mode: "strip" });
  const banner = `/* Generated from js/src/${name}.ts by scripts/build-water.mjs. Do not edit by hand. */\n`;
  writeFileSync(`${root}js/${name}.js`, banner + js);
  console.log(`wrote js/${name}.js (${js.length} chars)`);
}
