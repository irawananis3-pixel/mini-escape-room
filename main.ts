// Lantern Lockup — entry point for the make.fun escape-room bounty.
// Copies the static game and its screenshots into the output directory
// (MAKEFUN_OUTPUT_DIR outside the grader, /output inside it), then writes
// dossier.json with the kit's own buildDossier so the handed-in dossier is
// byte-for-byte what the scorer recomputes. Node 22+, no dependencies:
//   MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(out, { recursive: true });
for (const part of ['game', 'screenshots']) {
  const dest = join(out, part);
  rmSync(dest, { recursive: true, force: true });
  cpSync(join(here, part), dest, { recursive: true });
}

const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(out, 'dossier.json'), dossier);
console.log('Lantern Lockup: game/ + screenshots/ + dossier.json written to ' + out);
