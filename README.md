# Husen Efendi - Personal Website & Portfolio

Personal portfolio and web page of **Husen Efendi** (Software Engineer & Frontend Specialist). Deployed by Vercel from `main`; also served on [GitHub Pages](https://husenef.github.io).

## 🚀 Live Site
- **Website**: [https://www.husenef.my.id](https://www.husenef.my.id)

## ✨ Features
- **Bilingual (EN / ID)**: Instant multi-language switching between English and Bahasa Indonesia.
- **Privacy-First**: No personal phone number, private email, or home address on the page. Contact goes through a forwarding address (hello@husenef.my.id) and GitHub.
- **Print / Save as PDF**: Print styles turn the page into a plain white resume (no nav, toggles or decoration; link URLs printed; cards never split across pages), whichever theme is on screen.
- **Accessible**: Skip link, visible keyboard focus, `#` links on section and item headings, WCAG AA contrast in both themes, announced state for the menu, filters and toggles, and `prefers-reduced-motion` support. Check with axe before merging style changes.
- **Dark / Light Mode**: Seamless theme switching with saved user preferences.
- **Responsive & Modern**: Built with Tailwind CSS, Lucide icons, and modern typography.
- **No third-party scripts**: Tailwind is prebuilt and Lucide is self-hosted, so `vercel.json` can send a strict Content-Security-Policy (`script-src 'self'`) plus HSTS and the other security headers.

## 🛠 Editing styles
The page loads the prebuilt `assets/styles.css` and the pinned `assets/lucide.min.js` (lucide 1.84.0). Both are committed. After adding or changing Tailwind classes in `index.html` or `assets/main.js`, rebuild and commit the output:

```bash
npm install
npm run build:assets
```

Keep JavaScript in `assets/main.js` and styles in `src/styles.css`: inline `<script>`, `<style>`, `style="…"` and `onclick="…"` are blocked by the CSP.

## 💻 Local Preview
```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.
