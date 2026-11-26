// HomeLedger — the entry's hand-in program (Node 22, standard library only).
//
// The site itself is plain static files under app/: an index page, one
// stylesheet, and a handful of small ES modules that hold the data, the
// state, the charts and the views. Nothing is built and nothing is fetched
// from the network; a browser just opens app/index.html.
//
// This program stages the entry for grading: it copies app/ and
// screenshots/ from beside this file into /output, then writes
// /output/dossier.json with the vendored make.fun library, so the sealed
// scorer and the judge read exactly the files this repository holds.
// vendor/makefun-frontend.ts must stay as the kit shipped it: the scorer
// rebuilds the dossier with its own copy and compares the two byte for byte.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoRoot, 'app'), join(outputDir, 'app'), { recursive: true });
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  cpSync(join(repoRoot, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });
}

// The scorer's own caps, mirrored here so a local run refuses what the
// sealed gate would refuse: at most 4 screenshots of 256 KiB each, app/ at
// most 993 files and directories and 16 MiB in all, and the dossier text
// capped at 160 KiB.
writeFileSync(
  join(outputDir, 'dossier.json'),
  buildDossier(outputDir, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);
