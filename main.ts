// Penyerah entri NusaData untuk bounty situs statistik nasional.
// Program Node 22 ini hanya memakai pustaka standar dan vendor
// make.fun yang disalin dari kit tanpa diubah. Cara kerja:
// salin app/ dan screenshots/ dari repo ini ke direktori keluaran,
// lalu tulis dossier.json dari buildDossier. Di luar grader,
// direktori keluaran diambil dari MAKEFUN_OUTPUT_DIR; di dalam
// grader nilainya /output. Menjalankannya dua kali menghasilkan
// byte yang sama karena tidak ada cap waktu atau acak di sini.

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

writeFileSync(
  join(outputDir, 'dossier.json'),
  buildDossier(outputDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
