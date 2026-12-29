// Builds index.html (English) and id/index.html (Indonesian) from one template,
// src/_page.html, and one text file per language, src/i18n/<lang>.json.
// Run `npm run build` and commit the output. Template syntax:
//   {{key}}                          text from the language file; lists become <li> items
//   {{page.name}}                    per-page value (see `page` below)
//   {{anchor #id kind key context}}  "#" link next to a heading
//   <i data-lucide="name" class="…"> replaced by the inline SVG icon
// The build stops if a language misses a key, or if a key is not used anywhere.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as lucide from 'lucide';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://www.husenef.my.id';
const GITHUB = 'https://github.com/husenEF';
const PAGES = {
  en: { path: '/', file: 'index.html', locale: 'en_US' },
  id: { path: '/id/', file: 'id/index.html', locale: 'id_ID' },
};

const read = file => readFileSync(join(ROOT, file), 'utf8');
const escapeHtml = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const template = read('src/_page.html');
const texts = Object.fromEntries(Object.keys(PAGES).map(lang => [lang, JSON.parse(read(`src/i18n/${lang}.json`))]));

for (const lang of Object.keys(PAGES)) {
  for (const other of Object.keys(PAGES)) {
    const missing = Object.keys(texts[other]).filter(key => !(key in texts[lang]));
    if (missing.length) throw new Error(`src/i18n/${lang}.json is missing: ${missing.join(', ')}`);
  }
}

function icon(name, className) {
  const node = lucide[name.replace(/(^|-)(\w)/g, (_, dash, char) => char.toUpperCase())];
  if (!node) throw new Error(`Unknown lucide icon: ${name}`);
  const shapes = node
    .map(([tag, attrs]) => `<${tag} ${Object.entries(attrs).map(([key, value]) => `${key}="${value}"`).join(' ')}/>`)
    .join('');
  return `<svg class="${className}" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${shapes}</svg>`;
}

// Structured data. Only facts that are also in the visible text of the page.
function jsonLd(lang, text) {
  const url = SITE + PAGES[lang].path;
  const website = `${SITE}/#website`;
  const person = `${SITE}/#person`;
  const graph = [
    { '@type': 'WebSite', '@id': website, url: `${SITE}/`, name: 'Husen Efendi', inLanguage: Object.keys(PAGES), publisher: { '@id': person } },
    {
      '@type': 'ProfilePage',
      '@id': `${url}#webpage`,
      url,
      name: text['meta.title'],
      description: text['meta.description'],
      inLanguage: lang,
      isPartOf: { '@id': website },
      mainEntity: { '@id': person },
    },
    {
      '@type': 'Person',
      '@id': person,
      name: 'Husen Efendi',
      url: `${SITE}/`,
      jobTitle: text['hero.role'],
      worksFor: { '@type': 'Organization', name: 'Sera Global' },
      address: { '@type': 'PostalAddress', addressLocality: 'Yogyakarta', addressCountry: 'ID' },
      knowsAbout: ['React.js', 'Next.js', 'Vue.js', 'React Native', 'TypeScript', 'Micro frontends', 'GraphQL', 'NestJS', 'Laravel'],
      sameAs: [GITHUB],
    },
  ];
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2).replace(/</g, '\\u003c');
}

const usedKeys = new Set();

function render(lang) {
  const text = texts[lang];
  const other = Object.keys(PAGES).find(key => key !== lang);
  const page = {
    lang,
    otherLang: other,
    otherPath: PAGES[other].path,
    url: SITE + PAGES[lang].path,
    urlEn: SITE + PAGES.en.path,
    urlId: SITE + PAGES.id.path,
    locale: PAGES[lang].locale,
    otherLocale: PAGES[other].locale,
    image: `${SITE}/assets/og-${lang}.png`,
  };

  const get = key => {
    if (!(key in text)) throw new Error(`src/i18n/${lang}.json has no "${key}"`);
    usedKeys.add(key);
    return text[key];
  };

  const anchorKeys = { section: 'a11y.anchorSection', item: 'a11y.anchorItem', role: 'a11y.anchorRole' };

  const html = template
    .replace(/<i data-lucide="([\w-]+)" class="([^"]*)"><\/i>/g, (_, name, className) => icon(name, className))
    .replace(/\{\{anchor (#[\w-]+) (\w+) ([\w.]+)(?: ([^}]+))?\}\}/g, (_, href, kind, key, context = '') => {
      const label = get(anchorKeys[kind]).replace('{title}', get(key)).replace('{context}', context);
      return `<a class="heading-anchor" href="${href}" aria-label="${escapeHtml(label)}">#</a>`;
    })
    .replace(/\{\{page\.(\w+)\}\}/g, (_, name) => {
      if (!(name in page)) throw new Error(`Unknown page value: ${name}`);
      return page[name];
    })
    .replace('{{jsonld}}', () => jsonLd(lang, text))
    .replace(/^( *)\{\{([\w.]+)\}\}$/gm, (match, indent, key) => {
      const value = get(key);
      return Array.isArray(value) ? value.map(item => `${indent}<li>${escapeHtml(item)}</li>`).join('\n') : match;
    })
    .replace(/\{\{([\w.]+)\}\}/g, (_, key) => escapeHtml(get(key)));

  const leftover = html.match(/\{\{[^}]*\}\}|data-lucide="[^"]*"/);
  if (leftover) throw new Error(`Not replaced in src/_page.html: ${leftover[0]}`);
  return html.replace('<!DOCTYPE html>', `<!DOCTYPE html>\n<!-- Generated by "npm run build" from src/_page.html and src/i18n/${lang}.json. Do not edit here. -->`);
}

for (const [lang, { file }] of Object.entries(PAGES)) {
  const html = render(lang);
  mkdirSync(dirname(join(ROOT, file)), { recursive: true });
  writeFileSync(join(ROOT, file), html);
  console.log(`${file} (${lang}, ${(html.length / 1024).toFixed(0)} KB)`);
}

const unused = Object.keys(texts.en).filter(key => !usedKeys.has(key));
if (unused.length) throw new Error(`Not used in src/_page.html: ${unused.join(', ')}`);
