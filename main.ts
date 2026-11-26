// Dompet Keluarga — entri make.fun "best-household-budget-site-20261126-1457" (Node 22, stdlib only).
// Situsnya adalah file statis di app/ (index.html + CSS + modul JS, tanpa build step, tanpa
// request jaringan) yang berjalan di desktop dan HP. Program ini menyerahkan situs itu:
// menyalin app/ dan screenshots/ dari samping file ini ke /output — atau MAKEFUN_OUTPUT_DIR
// di luar grader — lalu menulis /output/dossier.json dengan buildDossier dari
// vendor/makefun-frontend.ts. Jalankan: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// Batas scorer (reference/gate.json): hanya text_max_bytes yang membentuk byte dossier;
// sisanya menolak entri yang memang akan ditolak scorer (lebih dari 4 screenshot atau satu
// di atas 256 KiB; lebih dari 993 file/direktori di app/ atau 16 MiB file app/).
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);
