// Initialize Lucide icons
lucide.createIcons();

// Year in footer
document.getElementById('current-year').textContent = new Date().getFullYear();

// ==========================================
// ANTI-SCRAPING SECURE CONTACT DECODER
// (Protects against web crawlers & spam scrapers)
// ==========================================
const _secP = ['5', '2', '5', '4', ' ', '7', '2', '7', '4', ' ', '5', '1', '8', ' ', '2', '6', '+']; // reversed formatted
const _secRawP = ['5', '2', '5', '4', '7', '2', '7', '4', '5', '1', '8', '2', '6']; // reversed raw without +
const _secE = ['m', 'o', 'c', '.', 'l', 'i', 'a', 'm', 'g', '@', 'f', 'e', 'n', 'e', 's', 'u', 'h']; // reversed email

function getDecodedEmail() {
  return _secE.slice().reverse().join('');
}
function getDecodedPhoneFormatted() {
  return _secP.slice().reverse().join('');
}
function getDecodedPhoneRaw() {
  return _secRawP.slice().reverse().join('');
}

let isEmailRevealed = false;
let isPhoneRevealed = false;

function revealContact(type) {
  if (type === 'email') {
    const fullEmail = getDecodedEmail();
    isEmailRevealed = true;

    // Update displays
    const heroDisplay = document.getElementById('hero-email-display');
    if (heroDisplay) heroDisplay.textContent = fullEmail;

    const contactText = document.getElementById('contact-email-text');
    if (contactText) {
      contactText.textContent = fullEmail;
      contactText.classList.add('text-brand-600', 'dark:text-brand-400', 'font-semibold');
    }

    // Toggle action buttons
    const btnReveal = document.getElementById('btn-reveal-email');
    if (btnReveal) btnReveal.classList.add('hidden');

    const revealedActions = document.getElementById('email-revealed-actions');
    if (revealedActions) revealedActions.classList.remove('hidden');

    const linkSend = document.getElementById('link-send-email');
    if (linkSend) linkSend.href = 'mailto:' + fullEmail;

  } else if (type === 'phone') {
    const formattedPhone = getDecodedPhoneFormatted();
    const rawPhone = getDecodedPhoneRaw();
    isPhoneRevealed = true;

    // Update displays
    const heroDisplay = document.getElementById('hero-phone-display');
    if (heroDisplay) heroDisplay.textContent = formattedPhone;

    const contactText = document.getElementById('contact-phone-text');
    if (contactText) {
      contactText.textContent = formattedPhone;
      contactText.classList.add('text-emerald-600', 'dark:text-emerald-400', 'font-semibold');
    }

    // Toggle action buttons
    const btnReveal = document.getElementById('btn-reveal-phone');
    if (btnReveal) btnReveal.classList.add('hidden');

    const revealedActions = document.getElementById('phone-revealed-actions');
    if (revealedActions) revealedActions.classList.remove('hidden');

    const linkWa = document.getElementById('link-open-wa');
    if (linkWa) linkWa.href = 'https://wa.me/' + rawPhone;
  }
  lucide.createIcons();
}

function copyToClipboard(type) {
  let textToCopy = '';
  let labelEl = null;

  if (type === 'email') {
    textToCopy = getDecodedEmail();
    labelEl = document.getElementById('copy-email-label');
  } else if (type === 'phone') {
    textToCopy = getDecodedPhoneFormatted();
    labelEl = document.getElementById('copy-phone-label');
  }

  if (navigator.clipboard && textToCopy) {
    navigator.clipboard.writeText(textToCopy).then(() => {
      if (labelEl) {
        const original = labelEl.textContent;
        labelEl.textContent = currentLang === 'id' ? 'Tersalin!' : 'Copied!';
        setTimeout(() => {
          labelEl.textContent = original;
        }, 2000);
      }
    });
  }
}

// ==========================================
// MULTI-LANGUAGE (EN / ID) DICTIONARY
// ==========================================
const translations = {
  en: {
    "nav.subtitle": "Software Engineer",
    "nav.about": "About",
    "nav.experience": "Experience",
    "nav.projects": "Projects",
    "nav.skills": "Skills",
    "nav.mentorship": "Mentorship",
    "nav.contact": "Contact",
    "nav.printCV": "Print CV",

    "hero.status": "Open to Software Engineering & Frontend Opportunities",
    "hero.greeting": "Hi, I'm",
    "hero.role": "Senior Software Engineer & Frontend Specialist",
    "hero.bio": "With 11+ years of experience crafting responsive web applications, mobile platforms, and robust backend integrations. Focused on modern JavaScript/TypeScript, React, Vue, React Native, and clean engineering architecture.",
    "hero.location": "Yogyakarta, Indonesia",
    "hero.clickReveal": "Reveal",
    "hero.viewProjects": "Explore Projects",
    "hero.github": "GitHub Profile",
    "hero.printCV": "Print / Save CV",
    "hero.badgeYears": "11+ Years Dev",

    "metrics.years": "Years Experience",
    "metrics.modernJs": "Years React & Vue",
    "metrics.shipped": "Shipped Applications",
    "metrics.trained": "Developers Trained",

    "about.pill": "Profile Overview",
    "about.title": "Technical Summary",
    "about.description": "A track record spanning over a decade of delivering commercial software, modern web platforms, mobile solutions, and leading technical trainings.",
    "about.card1Title": "Modern Frontend & UI",
    "about.card1Body": "5+ years mastering React.js and Vue.js (Composition API). Over 11 years deep expertise with HTML5, modern CSS, Tailwind CSS, Material UI, and preprocessors (SASS/SCSS, LESS, PostCSS).",
    "about.card2Title": "Mobile & Hardware I/O",
    "about.card2Body": "Hands-on React Native & Expo developer with real-world deployments to Google Play Store. Experienced integrating specialized hardware like selfie kiosks and ID card scanners.",
    "about.card3Title": "Backend & Architecture",
    "about.card3Body": "8+ years with PHP (Laravel, Lumen, CodeIgniter, WordPress Multisite), complemented by Node.js, NestJS, Express, and Docker. Experience designing decoupled REST architectures.",

    "exp.pill": "Career Journey",
    "exp.title": "Work Experience",
    "exp.description": "Proven history of working with international engineering teams and delivering production-ready platforms.",
    "exp.item1Role": "Front End Developer",
    "exp.item1Date": "Dec 2025 — Present",
    "exp.item1Bullets": `
      <li>Developed and maintained responsive web applications using React.js, Vue.js, and modern frontend tooling.</li>
      <li>Owned mobile application releases, including end-to-end CI/CD and deployment processes.</li>
      <li>Managed, prioritized, and reviewed tickets in close collaboration with product and UI/UX design teams.</li>
      <li>Identified and implemented architectural improvements to codebase structure and developer experience (DX).</li>
    `,
    "exp.item2Role": "Front End Developer",
    "exp.item2Date": "Aug 2021 — Oct 2025",
    "exp.item2Bullets": `
      <li>Built large-scale web applications using React.js and modern component architecture.</li>
      <li>Engineered clean, responsive UI layouts utilizing Material UI and Tailwind CSS.</li>
      <li>Collaborated daily in active voice standups and agile sprints directly with Australian clients.</li>
      <li>Built internal mobile applications using React Native and Expo ecosystem.</li>
      <li>Built and integrated backend services using NestJS and REST endpoints.</li>
    `,
    "exp.item3Role": "Associate Trainer",
    "exp.item3Date": "Jul 2020 — Jul 2021",
    "exp.item3Bullets": `
      <li>Led intensive professional programming trainings and workshops for aspiring engineers.</li>
      <li>Hosted Refactory Live tech discussions covering Vue.js, React Native, and Flutter.</li>
      <li>Led internal developer bootcamps: training engineers from foundational JavaScript to advanced React Native.</li>
      <li>Authored comprehensive video courses on CodeIgniter, React.js Context API, React Native, and Vue Composition API.</li>
    `,
    "exp.item4Role": "React Native Developer",
    "exp.item4Date": "Sep 2019 — Jul 2020",
    "exp.item4Bullets": `
      <li>Developed cross-platform mobile applications using React Native.</li>
      <li>Maintained production mobile apps deployed and active on Google Play Store.</li>
    `,
    "exp.item5Role": "Web Developer",
    "exp.item5Date": "2013 — 2018",
    "exp.item5Bullets": `
      <li>Created client websites using WordPress, Laravel, and CodeIgniter.</li>
      <li>Engineered custom WordPress themes and plugins, including custom WooCommerce integrations.</li>
      <li>Developed an MLM Web Application utilizing WordPress Multisite architecture with subdomains.</li>
    `,
    "exp.item6Role": "Junior Web Developer",
    "exp.item6Date": "2011 — 2013",
    "exp.item6Bullets": `
      <li>Created websites using WordPress, Joomla, and Magento.</li>
      <li>Pixel-perfect day-to-day conversion of PSD design mockups into semantic, cross-browser HTML & CSS.</li>
    `,

    "projects.pill": "Showcase",
    "projects.title": "Featured Projects & Systems",
    "projects.description": "Selected projects highlighting architectural leadership, custom implementations, and full-stack solutions.",
    "projects.filterAll": "All",
    "projects.viewRepo": "View Repo",

    "p1.badge": "Enterprise Platform",
    "p1.role": "Project Lead",
    "p1.title": "WordPress Multisite MLM Platform",
    "p1.desc": "Architected and led the development of a multi-tenant WordPress Multisite network enabling dynamic creation of subdomains with individual user themes for recruitment and sales. Built a custom plugin utilizing the WooCommerce REST API to centralize catalog items, transactions, and downline stockist orders on the main hub.",

    "p2.badge": "Fleet Management",
    "p2.role": "From Scratch",
    "p2.title": "Bus Fleet & Vehicle Service System",
    "p2.desc": "Designed and built from scratch an enterprise management system to record and track all repair, maintenance, and diagnostics performed on buses. Implemented an independently deployable decoupled architecture with a Lumen (Laravel micro-framework) REST API backend and a responsive Vue.js frontend, ensuring seamless expansion for mobile field workers.",

    "p3.badge": "Social & Community",
    "p3.role": "Full Testing Suite",
    "p3.title": "Business Community & Social Platform",
    "p3.desc": "Developed an interactive social platform tailored for business networks featuring timelines, group-based feeds, courses, and blogs. Built with React.js frontend integrated with the Amity Social Engine, Hapi.js backend services, and Strapi CMS. Containerized with Docker and tested with Cypress E2E test suites across all key pages.",

    "p4.badge": "Mobile & Hardware Kiosk",
    "p4.role": "Google Play Store",
    "p4.title": "Hotel Self-Check-In Kiosk & HR Mobile Suite",
    "p4.desc": "Built contactless self-check-in mobile hardware for hotels, integrating selfie camera capture and physical ID card scanner devices. In addition, developed and shipped an internal enterprise HR mobile app released on Google Play Store featuring check-in/out, GPS/photo verification, payroll summaries, and leave management.",

    "p5.badge": "Open Source Utility",
    "p5.title": "Mini Invoice App",
    "p5.desc": "Lightweight, fast invoice generation and tracking tool crafted for freelancers and small teams. Generates clean client invoices with automated calculations and downloadable print-ready formats.",

    "p6.badge": "macOS Tool",
    "p6.title": "ClaudeUsageBar for macOS",
    "p6.desc": "A native macOS menu bar application to monitor AI prompt limits and usage quotas in real-time, designed for developer productivity and seamless workflow visibility.",

    "skills.pill": "Toolset & Expertise",
    "skills.title": "Skills & Tech Stack",
    "skills.description": "A comprehensive overview of technologies and tools honed over 11+ years of building software.",
    "skills.reactExp": "5+ yrs",
    "skills.vueExp": "5+ yrs",
    "skills.tsExp": "8+ yrs",
    "skills.htmlExp": "11+ yrs",
    "skills.rnExp": "3+ yrs",
    "skills.nodeExp": "2+ yrs",
    "skills.phpExp": "8+ yrs",
    "skills.advanced": "Advanced",
    "skills.experienced": "Experienced",
    "skills.production": "Production",
    "skills.workflow": "Workflow",
    "skills.architect": "Architect",
    "skills.active": "Active",
    "skills.global": "Global",

    "mentor.pill": "Giving Back",
    "mentor.title": "Training, Mentorship & Community",
    "mentor.badge": "Refactory Associate Trainer (2020 — 2021)",
    "mentor.description": "Passionate about empowering the next generation of engineers. Led multiple full-cycle bootcamps, mentored junior-to-mid software developers, and authored structured engineering video courses.",
    "mentor.c1Title": "Internal Bootcamps",
    "mentor.c1Desc": "Mentored cohorts from JavaScript fundamentals to advanced React Native development.",
    "mentor.c2Title": "Video Courses",
    "mentor.c2Desc": "Created comprehensive courses on React Context API, Vue Composition API, and CodeIgniter.",
    "mentor.c3Title": "Live Tech Sessions",
    "mentor.c3Desc": "Hosted live interactive streams breaking down modern mobile & web frameworks.",
    "mentor.c4Title": "Code Reviews & DX",
    "mentor.c4Desc": "Reviewed hundreds of pull requests to instill clean architecture and testing best practices.",

    "contact.pill": "Protected Contact",
    "contact.title": "Let's Build Something Great Together",
    "contact.description": "Open for engineering collaborations, frontend architecture consultations, and technical inquiries. Contact info is protected against spam scrapers and data harvesting bots.",
    "contact.safetyBanner": "Contact details are shielded against automated data scrapers. Click any card to reveal and connect.",
    "contact.emailTitle": "Direct Email",
    "contact.antiSpam": "Anti-Spam Shield",
    "contact.revealEmail": "Reveal Email",
    "contact.antiHarvest": "Anti-Bot Shield",
    "contact.revealPhone": "Reveal Number",
    "contact.copy": "Copy",
    "contact.send": "Send",
    "contact.chat": "Chat",
    "contact.locationVal": "Yogyakarta, Indonesia",
    "contact.ctaGitHub": "Open GitHub Profile",
    "contact.ctaPrint": "Print / Save CV as PDF",

    "footer.tag": "Crafted for GitHub Pages.",
    "footer.backToTop": "Back to top"
  },
  id: {
    "nav.subtitle": "Software Engineer",
    "nav.about": "Tentang",
    "nav.experience": "Pengalaman",
    "nav.projects": "Proyek",
    "nav.skills": "Keahlian",
    "nav.mentorship": "Mentoring",
    "nav.contact": "Kontak",
    "nav.printCV": "Cetak CV",

    "hero.status": "Terbuka untuk Peluang Software Engineering & Frontend",
    "hero.greeting": "Halo, Saya",
    "hero.role": "Senior Software Engineer & Spesialis Frontend",
    "hero.bio": "Dengan pengalaman lebih dari 11 tahun merancang aplikasi web responsif, platform mobile, dan integrasi backend yang andal. Berfokus pada JavaScript/TypeScript modern, React, Vue, React Native, dan arsitektur rekayasa perangkat lunak yang bersih.",
    "hero.location": "Yogyakarta, Indonesia",
    "hero.clickReveal": "Tampilkan",
    "hero.viewProjects": "Lihat Proyek",
    "hero.github": "Profil GitHub",
    "hero.printCV": "Cetak / Simpan CV",
    "hero.badgeYears": "11+ Thn Pengembang",

    "metrics.years": "Tahun Pengalaman",
    "metrics.modernJs": "Tahun React & Vue",
    "metrics.shipped": "Aplikasi Terdistribusi",
    "metrics.trained": "Pengembang Dilatih",

    "about.pill": "Ringkasan Profil",
    "about.title": "Ringkasan Teknis",
    "about.description": "Rekam jejak lebih dari satu dekade dalam menghadirkan perangkat lunak komersial, platform web modern, solusi mobile, serta memimpin pelatihan teknis.",
    "about.card1Title": "Frontend Modern & UI",
    "about.card1Body": "5+ tahun menguasai React.js dan Vue.js (Composition API). Lebih dari 11 tahun pengalaman mendalam dengan HTML5, CSS modern, Tailwind CSS, Material UI, dan preprocessor (SASS/SCSS, LESS, PostCSS).",
    "about.card2Title": "Mobile & Integrasi Perangkat",
    "about.card2Body": "Pengembang aktif React Native & Expo dengan rilis produksi ke Google Play Store. Berpengalaman mengintegrasikan perangkat keras khusus seperti kios swafoto dan pemindai e-KTP.",
    "about.card3Title": "Backend & Arsitektur API",
    "about.card3Body": "8+ tahun dengan PHP (Laravel, Lumen, CodeIgniter, WordPress Multisite), dilengkapi Node.js, NestJS, Express, dan Docker. Berpengalaman mendesain arsitektur REST mandiri yang terpisah.",

    "exp.pill": "Perjalanan Karier",
    "exp.title": "Pengalaman Kerja",
    "exp.description": "Rekam jejak terbukti berkolaborasi dengan tim rekayasa internasional dan merilis platform siap produksi.",
    "exp.item1Role": "Front End Developer",
    "exp.item1Date": "Des 2025 — Sekarang",
    "exp.item1Bullets": `
      <li>Mengembangkan dan memelihara aplikasi web responsif dengan React.js, Vue.js, dan perkakas frontend modern.</li>
      <li>Memimpin siklus rilis aplikasi mobile, termasuk proses CI/CD dan alur deployment.</li>
      <li>Mengelola, memprioritaskan, dan mereview tiket bersama tim produk dan desainer UI/UX.</li>
      <li>Mengidentifikasi dan mengimplementasikan peningkatan struktur basis kode dan pengalaman pengembang (DX).</li>
    `,
    "exp.item2Role": "Front End Developer",
    "exp.item2Date": "Ags 2021 — Okt 2025",
    "exp.item2Bullets": `
      <li>Membangun aplikasi web skala besar menggunakan React.js dan arsitektur komponen modern.</li>
      <li>Merancang antarmuka pengguna yang bersih dan responsif menggunakan Material UI dan Tailwind CSS.</li>
      <li>Kolaborasi harian dalam standup suara aktif dan sprint berkala langsung bersama klien asal Australia.</li>
      <li>Membangun aplikasi mobile internal perusahaan dengan React Native dan ekosistem Expo.</li>
      <li>Membangun dan mengintegrasikan layanan backend menggunakan NestJS dan REST endpoints.</li>
    `,
    "exp.item3Role": "Associate Trainer",
    "exp.item3Date": "Jul 2020 — Jul 2021",
    "exp.item3Bullets": `
      <li>Menangani pelatihan pemrograman profesional dan workshop intensif untuk calon software engineer.</li>
      <li>Memandu diskusi teknis berkala Refactory Live dengan topik: Vue.js, React Native, dan Flutter.</li>
      <li>Memimpin bootcamp internal pengembang: melatih peserta dari dasar JavaScript hingga React Native tingkat lanjut.</li>
      <li>Memproduksi video kursus teknis komprehensif: CodeIgniter, React Context API, React Native, dan Vue Composition API.</li>
    `,
    "exp.item4Role": "React Native Developer",
    "exp.item4Date": "Sep 2019 — Jul 2020",
    "exp.item4Bullets": `
      <li>Mengembangkan beragam proyek aplikasi mobile lintas platform dengan React Native.</li>
      <li>Memelihara performa aplikasi di lingkungan produksi yang telah dirilis di Google Play Store.</li>
    `,
    "exp.item5Role": "Web Developer",
    "exp.item5Date": "2013 — 2018",
    "exp.item5Bullets": `
      <li>Membangun situs web menggunakan WordPress, Laravel, dan CodeIgniter.</li>
      <li>Membuat tema dan plugin kustom sesuai kebutuhan klien, termasuk integrasi kustom WooCommerce.</li>
      <li>Membangun aplikasi web MLM berbasis WordPress Multisite dengan arsitektur subdomain dinamis.</li>
    `,
    "exp.item6Role": "Junior Web Developer",
    "exp.item6Date": "2011 — 2013",
    "exp.item6Bullets": `
      <li>Membuat website menggunakan platform WordPress, Joomla, dan Magento.</li>
      <li>Mengonversi desain antarmuka (PSD/mockup) menjadi kode HTML & CSS semantik dan presisi setiap hari.</li>
    `,

    "projects.pill": "Portofolio",
    "projects.title": "Proyek & Sistem Unggulan",
    "projects.description": "Koleksi proyek terpilih yang menonjolkan kepemimpinan arsitektur, kustomisasi tingkat lanjut, dan solusi fullstack.",
    "projects.filterAll": "Semua",
    "projects.viewRepo": "Lihat Kode",

    "p1.badge": "Platform Enterprise",
    "p1.role": "Lead Proyek",
    "p1.title": "Platform MLM WordPress Multisite",
    "p1.desc": "Merancang arsitektur dan memimpin pengembangan jaringan WordPress Multisite multi-tenant yang memungkinkan pembuatan subdomain otomatis dengan tema kustom masing-masing pengguna untuk perekrutan dan penjualan. Membangun plugin kustom yang memanfaatkan WooCommerce REST API guna memusatkan katalog produk, transaksi, dan pesanan stokis bawahan ke sistem pusat.",

    "p2.badge": "Manajemen Armada",
    "p2.role": "Dari Nol",
    "p2.title": "Sistem Perawatan Armada Bus & Kendaraan",
    "p2.desc": "Mendesain dan membangun dari nol sistem manajemen terpusat untuk mencatat dan memantau seluruh perbaikan, pemeliharaan, dan diagnosa armada bus. Mengimplementasikan arsitektur terpisah (decoupled) antara backend REST API berbasis Lumen (mikro-framework Laravel) dan frontend Vue.js responsif yang siap dikembangkan untuk pekerja lapangan via mobile.",

    "p3.badge": "Sosial & Komunitas",
    "p3.role": "Pengujian Penuh",
    "p3.title": "Platform Komunitas Bisnis & Media Sosial",
    "p3.desc": "Mengembangkan platform media sosial interaktif untuk jaringan bisnis dengan timeline dinamis, linimasa grup, modul kursus, dan artikel blog. Dibangun dengan antarmuka React.js terintegrasi dengan engine sosial Amity, backend Hapi.js, serta Strapi CMS. Dikelola dalam wadah Docker dan diuji menyeluruh menggunakan pengujian E2E Cypress.",

    "p4.badge": "Mobile & Kios Fisik",
    "p4.role": "Google Play Store",
    "p4.title": "Kios Mandiri Hotel & Aplikasi Mobile HR",
    "p4.desc": "Membangun sistem registrasi mandiri nirkontak berbasis Android untuk hotel pada masa pandemi, terhubung langsung dengan modul kamera swafoto dan pemindai fisik kartu identitas. Selain itu, mengembangkan aplikasi mobile HR internal yang dirilis di Google Play Store untuk absensi foto/GPS, penggajian, dan cuti.",

    "p5.badge": "Perkakas Open Source",
    "p5.title": "Aplikasi Mini Invoice",
    "p5.desc": "Aplikasi pembuatan dan pemantauan faktur kilat yang dirancang untuk pekerja lepas dan tim kecil. Menghasilkan invoice klien dengan kalkulasi otomatis dan tata letak siap cetak/PDF.",

    "p6.badge": "Aplikasi macOS",
    "p6.title": "ClaudeUsageBar untuk macOS",
    "p6.desc": "Aplikasi menu bar native macOS untuk memantau batas pemakaian dan kuota prompt AI secara real-time, dirancang untuk efisiensi dan alur kerja pengembang yang lancar.",

    "skills.pill": "Keahlian & Tumpukan",
    "skills.title": "Keahlian & Teknologi",
    "skills.description": "Gambaran komprehensif teknologi dan perkakas yang diasah selama lebih dari 11 tahun berkarier.",
    "skills.reactExp": "5+ thn",
    "skills.vueExp": "5+ thn",
    "skills.tsExp": "8+ thn",
    "skills.htmlExp": "11+ thn",
    "skills.rnExp": "3+ thn",
    "skills.nodeExp": "2+ thn",
    "skills.phpExp": "8+ thn",
    "skills.advanced": "Tingkat Lanjut",
    "skills.experienced": "Berpengalaman",
    "skills.production": "Produksi",
    "skills.workflow": "Alur Kerja",
    "skills.architect": "Arsitek",
    "skills.active": "Aktif",
    "skills.global": "Global",

    "mentor.pill": "Kontribusi",
    "mentor.title": "Pelatihan, Mentoring & Komunitas",
    "mentor.badge": "Refactory Associate Trainer (2020 — 2021)",
    "mentor.description": "Berdedikasi dalam memberdayakan generasi pengembang selanjutnya. Memimpin beragam bootcamp intensif, membimbing pengembang perangkat lunak tingkat junior hingga menengah, dan memproduksi video kursus rekayasa terstruktur.",
    "mentor.c1Title": "Bootcamp Internal",
    "mentor.c1Desc": "Membimbing angkatan peserta dari fondasi JavaScript dasar hingga pengembangan React Native tingkat lanjut.",
    "mentor.c2Title": "Video Kursus",
    "mentor.c2Desc": "Membuat materi kursus video komprehensif tentang React Context API, Vue Composition API, dan CodeIgniter.",
    "mentor.c3Title": "Sesi Berbagi Langsung",
    "mentor.c3Desc": "Memandu siaran langsung interaktif yang mengupas arsitektur framework mobile dan web modern.",
    "mentor.c4Title": "Code Review & DX",
    "mentor.c4Desc": "Meninjau ratusan pull request untuk menanamkan praktik kode bersih, modular, dan berstandar industri.",

    "contact.pill": "Kontak Terlindungi",
    "contact.title": "Mari Berkolaborasi & Membangun Solusi Hebat",
    "contact.description": "Terbuka untuk kolaborasi rekayasa perangkat lunak, konsultasi arsitektur frontend, dan peluang kerja sama profesional. Informasi kontak dilindungi dari bot pencuri data.",
    "contact.safetyBanner": "Kontak dilindungi dari bot spam & web crawler. Klik kartu di bawah untuk menampilkan dan terhubung.",
    "contact.emailTitle": "Email Langsung",
    "contact.antiSpam": "Perisai Anti-Spam",
    "contact.revealEmail": "Tampilkan Email",
    "contact.antiHarvest": "Perisai Anti-Bot",
    "contact.revealPhone": "Tampilkan Nomor",
    "contact.copy": "Salin",
    "contact.send": "Kirim",
    "contact.chat": "Chat",
    "contact.locationVal": "Yogyakarta, Indonesia",
    "contact.ctaGitHub": "Buka Profil GitHub",
    "contact.ctaPrint": "Cetak / Simpan CV (PDF)",

    "footer.tag": "Dibuat untuk GitHub Pages.",
    "footer.backToTop": "Kembali ke atas"
  }
};

// Current language state
let currentLang = localStorage.getItem('lang') || 'en';

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('lang', lang);
  document.documentElement.lang = lang;

  // Update button text
  const langLabel = document.getElementById('lang-label');
  if (langLabel) {
    langLabel.textContent = lang === 'en' ? 'EN / ID' : 'ID / EN';
  }

  const dict = translations[lang] || translations.en;

  // Update plain text attributes
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  // Update HTML content attributes (for lists, etc.)
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  // Re-trigger icon rendering
  lucide.createIcons();
}

// Toggle language on button click
const langToggleBtn = document.getElementById('lang-toggle');
langToggleBtn.addEventListener('click', () => {
  const nextLang = currentLang === 'en' ? 'id' : 'en';
  setLanguage(nextLang);
});

// Initialize language on page load
setLanguage(currentLang);

// ==========================================
// DARK / LIGHT THEME TOGGLE
// ==========================================
const themeToggleBtn = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
  htmlElement.classList.remove('dark');
} else {
  htmlElement.classList.add('dark');
}

themeToggleBtn.addEventListener('click', () => {
  if (htmlElement.classList.contains('dark')) {
    htmlElement.classList.remove('dark');
    localStorage.setItem('theme', 'light');
  } else {
    htmlElement.classList.add('dark');
    localStorage.setItem('theme', 'dark');
  }
});

// ==========================================
// MOBILE MENU
// ==========================================
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});

mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
  });
});

// ==========================================
// PROJECT FILTERING
// ==========================================
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const filter = btn.getAttribute('data-filter');

    filterButtons.forEach(b => {
      b.classList.remove('active', 'bg-brand-600', 'text-white');
      b.classList.add('bg-slate-100', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300');
    });
    btn.classList.add('active', 'bg-brand-600', 'text-white');
    btn.classList.remove('bg-slate-100', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300');

    projectCards.forEach(card => {
      const category = card.getAttribute('data-category');
      if (filter === 'all' || category.includes(filter)) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ==========================================
// PRINT BUTTONS
// ==========================================
document.querySelectorAll('[data-action="print"]').forEach(btn => {
  btn.addEventListener('click', () => window.print());
});
