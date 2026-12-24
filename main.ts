// Batam Archipelago — Harbor of a Thousand Lights
// Entrypoint for the make.fun "Make the best open world game" bounty.
// The grader runs this file with Node 22: it hands in the playable
// game (game/) and its screenshots (screenshots/) by copying both
// into the output directory and writing dossier.json through the
// kit's vendored library, exactly as the starter prescribes.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));

// In the grader the output directory is /output; locally (running
// `node main.ts` by hand to preview the hand-in) fall back to ./out.
const outDir = existsSync('/output') ? '/output' : join(here, 'out');
mkdirSync(outDir, { recursive: true });

function copyTree(name: string): number {
  const src = join(here, name);
  if (!existsSync(src)) throw new Error(`missing ${name}/ beside main.ts`);
  cpSync(src, join(outDir, name), { recursive: true });
  let files = 0;
  const walk = (dir: string): void => {
    for (const entry of readdirSync(dir)) {
      const path = join(dir, entry);
      if (statSync(path).isDirectory()) walk(path);
      else files++;
    }
  };
  walk(src);
  return files;
}

const gameFiles = copyTree('game');
const shotFiles = copyTree('screenshots');

// The caps the bounty's scorer passes buildDossier, as documented in
// vendor/makefun-game.ts: only text_max_bytes shapes the bytes, the
// rest refuse input the scorer would refuse too.
const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);

console.log(
  `Batam Archipelago handed in: ${gameFiles} game file(s), ` +
  `${shotFiles} screenshot(s), dossier.json ${dossier.length} bytes -> ${outDir}`,
);
console.log('Open game/index.html in a desktop browser to play: WASD to move, E to talk.');
