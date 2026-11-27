// SPDX-License-Identifier: MIT
// Hand-in program for the black-friday-deal-finder-01 bounty.
// It copies the finished site and its screenshots into the output
// directory and writes the dossier the scorer rebuilds from those same files.

import { mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function copyTree(sourceDir, targetDir) {
  mkdirSync(targetDir, { recursive: true });
  for (const entry of readdirSync(sourceDir).sort()) {
    const sourcePath = join(sourceDir, entry);
    const targetPath = join(targetDir, entry);
    if (statSync(sourcePath).isDirectory()) {
      copyTree(sourcePath, targetPath);
    } else {
      writeFileSync(targetPath, readFileSync(sourcePath));
    }
  }
}

mkdirSync(outputDir, { recursive: true });
// Only clear the contents of outputDir; never remove outputDir itself.
for (const entry of readdirSync(outputDir)) {
  rmSync(join(outputDir, entry), { recursive: true, force: true });
}

copyTree(join(repoDir, 'app'), join(outputDir, 'app'));
copyTree(join(repoDir, 'screenshots'), join(outputDir, 'screenshots'));

const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);
console.log(`Wrote dossier (${dossier.length} bytes) to ${outputDir}`);
