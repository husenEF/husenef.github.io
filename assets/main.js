// ==========================================
// GITHUB PAGES COPY -> REAL SITE
// ==========================================
// GitHub Pages serves this same branch at husenef.github.io, but it cannot send
// the CSP / X-Frame-Options headers that vercel.json sets, so that copy can be
// framed and is only a duplicate. Send its visitors to the Vercel site instead.
// Only the two language pages load this file; the guard on the path keeps it
// that way if it is ever included elsewhere (/Absensi-Bocil/ has its own
// redirect, and project pages such as /classsync/ live in other repositories).
(function () {
  if (location.hostname !== 'husenef.github.io') return;
  if (!/^\/(id\/?)?(index\.html)?$/.test(location.pathname)) return;

  var target = 'https://www.husenef.my.id' + location.pathname + location.search + location.hash;

  // Hide the stale copy while the browser navigates away.
  document.documentElement.style.visibility = 'hidden';

  if (window.top !== window.self) {
    // Framed: try to take the whole tab to the real site. Browsers refuse a
    // cross-origin top navigation without a user gesture (Chrome throws), so
    // the frame also navigates itself below: the real site sends
    // frame-ancestors 'none', so the framer is left with an error page
    // instead of a clickable copy.
    try {
      window.top.location.replace(target);
    } catch (e) {
      // blocked; the frame navigation below still applies
    }
  }

  location.replace(target);
})();

// Year in footer
document.getElementById('current-year').textContent = new Date().getFullYear();

// ==========================================
// CONTACT: COPY EMAIL
// ==========================================
const CONTACT_EMAIL = 'hello@husenef.my.id';

const copyEmailBtn = document.getElementById('btn-copy-email');
if (copyEmailBtn) {
  // The label is an aria-live region, so "Copied!" is announced too.
  const labelEl = document.getElementById('copy-email-label');
  const copyText = labelEl.textContent;
  let resetTimer;

  const showCopied = () => {
    labelEl.textContent = labelEl.dataset.copied;
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      labelEl.textContent = copyText;
    }, 2000);
  };

  // No clipboard (old browser, insecure context) or permission refused:
  // open the mail client instead so the button still does something.
  const openMailClient = () => {
    window.location.href = 'mailto:' + CONTACT_EMAIL;
  };

  copyEmailBtn.addEventListener('click', () => {
    if (!navigator.clipboard || !navigator.clipboard.writeText) {
      openMailClient();
      return;
    }
    navigator.clipboard.writeText(CONTACT_EMAIL).then(showCopied, openMailClient);
  });
}

// ==========================================
// DARK / LIGHT THEME TOGGLE
// ==========================================
const htmlElement = document.documentElement;
const themeToggleBtn = document.getElementById('theme-toggle');

// The button is named for what it will do, not for the current state.
function updateThemeToggleLabel() {
  const { labelLight, labelDark } = themeToggleBtn.dataset;
  themeToggleBtn.setAttribute('aria-label', htmlElement.classList.contains('dark') ? labelLight : labelDark);
}

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
  htmlElement.classList.remove('dark');
} else {
  htmlElement.classList.add('dark');
}
updateThemeToggleLabel();

themeToggleBtn.addEventListener('click', () => {
  if (htmlElement.classList.contains('dark')) {
    htmlElement.classList.remove('dark');
    localStorage.setItem('theme', 'light');
  } else {
    htmlElement.classList.add('dark');
    localStorage.setItem('theme', 'dark');
  }
  updateThemeToggleLabel();
});

// ==========================================
// LANGUAGE LINK
// ==========================================
// Both languages use the same section ids, so keep the reader's place.
const langLink = document.getElementById('lang-toggle');
langLink.addEventListener('click', () => {
  langLink.hash = location.hash;
});

// ==========================================
// MOBILE MENU
// ==========================================
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

function setMobileMenu(open) {
  mobileMenu.classList.toggle('hidden', !open);
  mobileMenuBtn.setAttribute('aria-expanded', String(open));
}

mobileMenuBtn.addEventListener('click', () => {
  setMobileMenu(mobileMenu.classList.contains('hidden'));
});

mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => setMobileMenu(false));
});

// Escape closes the menu and puts focus back on the button that opened it.
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
    setMobileMenu(false);
    mobileMenuBtn.focus();
  }
});

// ==========================================
// PROJECT FILTERING
// ==========================================
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
const projectsStatus = document.getElementById('projects-status');

function applyFilter(btn) {
  const filter = btn.getAttribute('data-filter');

  filterButtons.forEach(b => {
    b.classList.remove('active', 'bg-brand-600', 'text-white');
    b.classList.add('bg-slate-100', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300');
    b.setAttribute('aria-pressed', 'false');
  });
  btn.classList.add('active', 'bg-brand-600', 'text-white');
  btn.classList.remove('bg-slate-100', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300');
  btn.setAttribute('aria-pressed', 'true');

  let shown = 0;
  projectCards.forEach(card => {
    const categories = card.getAttribute('data-category').split(' ');
    const visible = filter === 'all' || categories.includes(filter);
    card.classList.toggle('hidden', !visible);
    if (visible) shown++;
  });

  // Polite live region: "4 projects shown"
  projectsStatus.textContent = shown === 1 ? projectsStatus.dataset.one : projectsStatus.dataset.many.replace('{count}', shown);
}

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => applyFilter(btn));
});

// A link to a project that the current filter hides (e.g. #project-hotel-kiosk
// while "Web" is selected) would go nowhere; show all projects and jump to it.
function revealHashTarget() {
  const id = decodeURIComponent(location.hash.slice(1));
  const target = id && document.getElementById(id);
  if (!target || !target.closest('.project-card.hidden')) return;
  applyFilter(document.querySelector('.filter-btn[data-filter="all"]'));
  target.scrollIntoView();
}
window.addEventListener('hashchange', revealHashTarget);

// ==========================================
// PRINT BUTTONS
// ==========================================
document.querySelectorAll('[data-action="print"]').forEach(btn => {
  btn.addEventListener('click', () => window.print());
});
