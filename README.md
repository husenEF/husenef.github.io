# Husen Efendi - Personal Website & Portfolio

Personal portfolio and web page of **Husen Efendi** (Software Engineer & Frontend Specialist). Deployed by Vercel from `main`; also served on [GitHub Pages](https://husenef.github.io).

## 🚀 Live Site
- **English**: [https://www.husenef.my.id](https://www.husenef.my.id)
- **Bahasa Indonesia**: [https://www.husenef.my.id/id/](https://www.husenef.my.id/id/)

## ✨ Features
- **Bilingual (EN / ID)**: One page per language (`/` and `/id/`), both built from the same template and linked with `hreflang`. Both work without JavaScript.
- **Privacy-First**: No personal phone number, private email, or home address on the page. Contact goes through a forwarding address (hello@husenef.my.id) and GitHub.
- **Print / Save as PDF**: Print styles turn the page into a plain white resume (no nav, toggles or decoration; link URLs printed; cards never split across pages), whichever theme is on screen.
- **Accessible**: Skip link, visible keyboard focus, `#` links on section and item headings, WCAG AA contrast in both themes, announced state for the menu, filters and toggles, and `prefers-reduced-motion` support. Check with axe before merging style changes.
- **Dark / Light Mode**: Seamless theme switching with saved user preferences.
- **Responsive & Modern**: Built with Tailwind CSS, Lucide icons, and self-hosted fonts.
- **No third-party scripts**: Tailwind is prebuilt, icons are inlined and fonts are self-hosted, so `vercel.json` can send a strict Content-Security-Policy (`default-src 'self'`) plus HSTS and the other security headers.

## 🛠 Editing the site
`index.html` and `id/index.html` are generated. Edit the sources instead:

| Change | File |
|---|---|
| Text, page title, description | `src/i18n/en.json` and `src/i18n/id.json` |
| Layout and markup (both languages) | `src/_page.html` |
| Styles | `src/styles.css`, `tailwind.config.js` |
| Structured data, icons, page list | `scripts/build.mjs` |
| Share image | `src/_og.html`, then `npm run build:og` (needs Chrome) |

Then rebuild and commit the sources together with the output:

```bash
npm install
npm run build
```

The build stops when a text exists in only one language or is no longer used. The "Build check" workflow fails when the committed pages do not match their sources.

Keep JavaScript in `assets/main.js` and styles in `src/styles.css`: inline `<script>`, `<style>`, `style="…"` and `onclick="…"` are blocked by the CSP. The JSON-LD block is data, not a script, so the CSP allows it.

## 💻 Local Preview
```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.
