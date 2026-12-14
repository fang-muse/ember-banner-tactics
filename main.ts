// Ember Banner — make.fun bounty entry point.
// Copies game/ and screenshots/ next to this file into the output
// directory, then writes dossier.json built by the vendored helper.
import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const rootDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });

for (const dir of ["game", "screenshots"]) {
  cpSync(join(rootDir, dir), join(outDir, dir), { recursive: true });
}

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

const dossier = buildDossier(outDir, caps);
writeFileSync(join(outDir, "dossier.json"), dossier);

console.log(`Ember Banner: game + screenshots copied to ${outDir}, dossier.json written.`);
