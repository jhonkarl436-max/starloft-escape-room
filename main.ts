/**
 * @file main.ts
 * @description Build and package script for Starloft - Escape the Observatory Attic.
 */

import { cpSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

try {
  mkdirSync(outputDir, { recursive: true });

  const gameSrc = join(__dirname, 'game');
  const gameDest = join(outputDir, 'game');
  cpSync(gameSrc, gameDest, { recursive: true });

  const shotsSrc = join(__dirname, 'screenshots');
  const shotsDest = join(outputDir, 'screenshots');
  cpSync(shotsSrc, shotsDest, { recursive: true, force: true });

  const caps = {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
    game_path_max_bytes: 1000
  };

  const dossierBytes = buildDossier(outputDir, caps);
  writeFileSync(join(outputDir, 'dossier.json'), dossierBytes);
  console.log('Successfully built dossier and copied assets to', outputDir);
} catch (err) {
  console.error('Error in main.ts:', err);
  process.exit(1);
}
