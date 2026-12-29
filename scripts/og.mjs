// Renders the 1200x630 share images assets/og-<lang>.png from src/_og.html with
// a local Chrome. Run `npm run build:og` after changing the name, role or
// location text, and commit the images. Set CHROME_PATH if Chrome lives elsewhere.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CHROME = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const template = readFileSync(join(ROOT, 'src/_og.html'), 'utf8');
const temp = mkdtempSync(join(tmpdir(), 'og-'));

for (const lang of ['en', 'id']) {
  const text = JSON.parse(readFileSync(join(ROOT, `src/i18n/${lang}.json`), 'utf8'));
  const html = template
    .replace('{{root}}', `${pathToFileURL(ROOT)}/`)
    .replace(/\{\{([\w.]+)\}\}/g, (_, key) => text[key].replace(/&/g, '&amp;'));
  const file = join(temp, `${lang}.html`);
  writeFileSync(file, html);
  execFileSync(CHROME, [
    '--headless',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    '--window-size=1200,630',
    '--allow-file-access-from-files',
    `--user-data-dir=${join(temp, 'profile')}`,
    '--virtual-time-budget=3000',
    `--screenshot=${join(ROOT, `assets/og-${lang}.png`)}`,
    pathToFileURL(file).href,
  ], { stdio: 'ignore' });
  console.log(`assets/og-${lang}.png`);
}

rmSync(temp, { recursive: true, force: true });
