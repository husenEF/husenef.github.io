// ==========================================
// GITHUB PAGES COPY -> REAL SITE
// ==========================================
// GitHub Pages serves this same branch at husenef.github.io, but it cannot send
// the CSP / X-Frame-Options headers that vercel.json sets, so that copy can be
// framed and is only a duplicate. Send its visitors to the Vercel site instead.
// Only the root page loads this file; the guard on the path keeps it that way
// if it is ever included elsewhere (/Absensi-Bocil/ has its own redirect, and
// project pages such as /classsync/ live in other repositories).
(function () {
  if (location.hostname !== 'husenef.github.io') return;
  if (location.pathname !== '/' && location.pathname !== '/index.html') return;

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

// Initialize Lucide icons. They are decorative: every control that shows one
// also has a text label, so keep them out of the accessibility tree.
function renderIcons() {
  lucide.createIcons({ attrs: { 'aria-hidden': 'true', focusable: 'false' } });
}
renderIcons();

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
  let resetTimer;

  const showCopied = () => {
    labelEl.textContent = t('contact.copied');
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      labelEl.textContent = t('contact.copy');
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

    "a11y.skip": "Skip to content",
    "a11y.navMain": "Main",
    "a11y.navMobile": "Mobile",
    "a11y.menu": "Menu",
    "a11y.themeToLight": "Switch to light mode",
    "a11y.themeToDark": "Switch to dark mode",
    "a11y.langSwitch": "Switch to Bahasa Indonesia",
    "a11y.anchorSection": "Link to {title} section",
    "a11y.anchorItem": "Link to {title}",
    "a11y.anchorRole": "Link to {title} at {context}",

    "hero.status": "Open to Software Engineering & Frontend Opportunities",
    "hero.greeting": "Hi, I'm",
    "hero.role": "Senior Software Engineer & Frontend Specialist",
    "hero.bio": "With 11+ years of experience crafting responsive web applications, mobile platforms, and robust backend integrations. Focused on modern JavaScript/TypeScript, React, Vue, React Native, and clean engineering architecture.",
    "hero.location": "Yogyakarta, Indonesia",
    "hero.viewProjects": "Explore Projects",
    "hero.github": "GitHub Profile",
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
      <li>Built large-scale web applications using React.js and modern component architecture; also used Next.js.</li>
      <li>Engineered clean, responsive UI layouts utilizing Material UI and Tailwind CSS.</li>
      <li>Joined daily stand-ups in English with the Australian team and worked in agile sprints directly with Australian clients.</li>
      <li>Built internal mobile applications using React Native and Expo ecosystem.</li>
      <li>Built and integrated backend services using NestJS and REST endpoints.</li>
    `,
    "exp.consoleAbout": "Property management software in Australia",
    "exp.consoleBullets": `
      <li>Built React micro frontends: each menu is its own source app, delivered as a package, with shared components.</li>
      <li>Wrote code for the GraphQL BFF (backend for frontend) that connects the pages to separate backend endpoints.</li>
      <li>Moved business logic out of JSX/TSX view files, similar to MVVM.</li>
      <li>Built reusable components with their own unit and e2e tests.</li>
      <li>Upgraded unit and e2e tests to the latest React version.</li>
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
    "projects.filterLabel": "Filter projects",
    "projects.shownOne": "1 project shown",
    "projects.shown": "{count} projects shown",
    "projects.viewRepo": "View Repo",

    "projects.recent": "Recent projects",
    "projects.earlier": "Earlier projects",
    "projects.openSite": "Open live site",
    "projects.openDemo": "Open live demo",
    "projects.typeLab": "Personal lab",
    "projects.typeTeam": "Team project",
    "projects.typeClient": "Client work",
    "iot.title": "IoT Virtual Lab",
    "iot.note": "No login needed",
    "iot.desc": "Drag-and-drop visual editor for IoT projects: drag electronic parts into a 3D workspace, wire them, write code and run a simulation. Includes undo/redo, snapping, and live validation with one-click fixes.",
    "pijar.title": "Pijar Space",
    "pijar.note": "Demo accounts",
    "pijar.desc": "Training management for many organisations, in English and Indonesian: registration, document review, conditional entry rules (AND/OR), attendance, results, certificates, and spreadsheet import with preview.",
    "beans.title": "Sharing Beans (Patungan Kopi)",
    "beans.desc": "Group coffee buying for Jogja: one kilo of beans is split into ten 100 g slots. Pick your slots, pay once all ten are filled, and collect the coffee in Yogyakarta.",
    "silsilah.title": "Family Tree (Silsilah)",
    "silsilah.desc": "Mobile-first family records, server-rendered with Next.js: interactive family chart, spreadsheet import and export, and safe simultaneous edits.",
    "reveliio.title": "Reveliio",
    "reveliio.note": "Sep — Dec 2025",
    "reveliio.desc": "Analytics assistant with sidebar navigation, chat folders, pinned messages, and feedback.",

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

    "contact.pill": "Get in Touch",
    "contact.title": "Let's Build Something Great Together",
    "contact.description": "Open for engineering collaborations, frontend architecture consultations, and technical inquiries. Reach me by email or on GitHub.",
    "contact.safetyBanner": "No personal phone number or private inbox is published here. Email goes to a forwarding address.",
    "contact.forwarded": "Forwarded privately",
    "contact.emailTitle": "Email",
    "contact.copy": "Copy",
    "contact.copied": "Copied!",
    "contact.send": "Send",
    "contact.locationVal": "Yogyakarta, Indonesia",
    "contact.ctaGitHub": "Open GitHub Profile",
    "contact.ctaPrint": "Print / Save CV as PDF",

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

    "a11y.skip": "Langsung ke konten",
    "a11y.navMain": "Utama",
    "a11y.navMobile": "Seluler",
    "a11y.menu": "Menu",
    "a11y.themeToLight": "Beralih ke mode terang",
    "a11y.themeToDark": "Beralih ke mode gelap",
    "a11y.langSwitch": "Ganti bahasa ke English",
    "a11y.anchorSection": "Tautan ke bagian {title}",
    "a11y.anchorItem": "Tautan ke {title}",
    "a11y.anchorRole": "Tautan ke {title} di {context}",

    "hero.status": "Terbuka untuk Peluang Software Engineering & Frontend",
    "hero.greeting": "Halo, Saya",
    "hero.role": "Senior Software Engineer & Spesialis Frontend",
    "hero.bio": "Dengan pengalaman lebih dari 11 tahun merancang aplikasi web responsif, platform mobile, dan integrasi backend yang andal. Berfokus pada JavaScript/TypeScript modern, React, Vue, React Native, dan arsitektur rekayasa perangkat lunak yang bersih.",
    "hero.location": "Yogyakarta, Indonesia",
    "hero.viewProjects": "Lihat Proyek",
    "hero.github": "Profil GitHub",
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
      <li>Membangun aplikasi web skala besar menggunakan React.js dan arsitektur komponen modern; juga menggunakan Next.js.</li>
      <li>Merancang antarmuka pengguna yang bersih dan responsif menggunakan Material UI dan Tailwind CSS.</li>
      <li>Mengikuti stand-up harian dalam bahasa Inggris bersama tim Australia dan bekerja dalam sprint agile langsung dengan klien asal Australia.</li>
      <li>Membangun aplikasi mobile internal perusahaan dengan React Native dan ekosistem Expo.</li>
      <li>Membangun dan mengintegrasikan layanan backend menggunakan NestJS dan REST endpoints.</li>
    `,
    "exp.consoleAbout": "Perangkat lunak manajemen properti di Australia",
    "exp.consoleBullets": `
      <li>Membangun micro frontend React: setiap menu adalah aplikasi dengan kode sumber sendiri, dikirim sebagai package, dengan komponen bersama.</li>
      <li>Menulis kode untuk BFF (backend for frontend) GraphQL yang menghubungkan halaman ke endpoint backend yang terpisah.</li>
      <li>Memindahkan logika bisnis keluar dari file tampilan JSX/TSX, mirip pola MVVM.</li>
      <li>Membangun komponen yang dapat dipakai ulang, masing-masing dengan unit test dan e2e test.</li>
      <li>Memperbarui unit test dan e2e test ke versi React terbaru.</li>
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
    "projects.filterLabel": "Saring proyek",
    "projects.shownOne": "1 proyek ditampilkan",
    "projects.shown": "{count} proyek ditampilkan",
    "projects.viewRepo": "Lihat Kode",

    "projects.recent": "Proyek terbaru",
    "projects.earlier": "Proyek sebelumnya",
    "projects.openSite": "Buka situs",
    "projects.openDemo": "Buka demo",
    "projects.typeLab": "Lab pribadi",
    "projects.typeTeam": "Proyek tim",
    "projects.typeClient": "Proyek klien",
    "iot.title": "IoT Virtual Lab",
    "iot.note": "Tanpa login",
    "iot.desc": "Editor visual drag-and-drop untuk proyek IoT: seret komponen elektronik ke ruang kerja 3D, sambungkan kabelnya, tulis kode, lalu jalankan simulasi. Dilengkapi undo/redo, snapping, dan validasi langsung dengan perbaikan sekali klik.",
    "pijar.title": "Pijar Space",
    "pijar.note": "Akun demo",
    "pijar.desc": "Manajemen pelatihan untuk banyak organisasi, dalam bahasa Inggris dan Indonesia: pendaftaran, pemeriksaan dokumen, syarat masuk bersyarat (AND/OR), presensi, hasil, sertifikat, dan impor spreadsheet dengan pratinjau.",
    "beans.title": "Sharing Beans (Patungan Kopi)",
    "beans.desc": "Patungan beli kopi untuk Jogja: satu kilo biji kopi dibagi menjadi sepuluh slot 100 gr. Pilih slot, bayar setelah sepuluh slot terisi, lalu ambil kopinya di Yogyakarta.",
    "silsilah.title": "Silsilah (Family Tree)",
    "silsilah.desc": "Catatan keluarga yang mengutamakan ponsel, dirender di server dengan Next.js: bagan keluarga interaktif, impor dan ekspor spreadsheet, serta penyuntingan bersamaan yang aman.",
    "reveliio.title": "Reveliio",
    "reveliio.note": "Sep — Des 2025",
    "reveliio.desc": "Asisten analitik dengan navigasi sidebar, folder chat, pesan tersemat, dan umpan balik.",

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

    "contact.pill": "Hubungi Saya",
    "contact.title": "Mari Berkolaborasi & Membangun Solusi Hebat",
    "contact.description": "Terbuka untuk kolaborasi rekayasa perangkat lunak, konsultasi arsitektur frontend, dan peluang kerja sama profesional. Hubungi saya lewat email atau GitHub.",
    "contact.safetyBanner": "Nomor telepon dan email pribadi tidak dipublikasikan di sini. Email dikirim ke alamat penerusan.",
    "contact.forwarded": "Diteruskan secara privat",
    "contact.emailTitle": "Email",
    "contact.copy": "Salin",
    "contact.copied": "Tersalin!",
    "contact.send": "Kirim",
    "contact.locationVal": "Yogyakarta, Indonesia",
    "contact.ctaGitHub": "Buka Profil GitHub",
    "contact.ctaPrint": "Cetak / Simpan CV (PDF)",

    "footer.backToTop": "Kembali ke atas"
  }
};

// Current language state
let currentLang = localStorage.getItem('lang') || 'en';

// Look up a string in the current language; {name} placeholders are filled from vars.
function t(key, vars) {
  const dict = translations[currentLang] || translations.en;
  let str = dict[key] !== undefined ? dict[key] : translations.en[key];
  if (vars) {
    str = str.replace(/\{(\w+)\}/g, (_, name) => (vars[name] !== undefined ? vars[name] : ''));
  }
  return str;
}

const htmlElement = document.documentElement;
const themeToggleBtn = document.getElementById('theme-toggle');
const langToggleBtn = document.getElementById('lang-toggle');

// The theme button is named for what it will do, not for the current state.
function updateThemeToggleLabel() {
  const isDark = htmlElement.classList.contains('dark');
  themeToggleBtn.setAttribute('aria-label', t(isDark ? 'a11y.themeToLight' : 'a11y.themeToDark'));
}

// "#" heading links: "Link to Work Experience section", "Link to Front End Developer at Sera Global", ...
const ANCHOR_LABEL_KEYS = { section: 'a11y.anchorSection', item: 'a11y.anchorItem', role: 'a11y.anchorRole' };
function updateHeadingAnchorLabels() {
  document.querySelectorAll('.heading-anchor').forEach(anchor => {
    const titleEl = anchor.parentElement.querySelector('[data-i18n]');
    const key = ANCHOR_LABEL_KEYS[anchor.dataset.anchor];
    if (!titleEl || !key) return;
    anchor.setAttribute('aria-label', t(key, {
      title: titleEl.textContent.trim(),
      context: anchor.dataset.anchorContext || ''
    }));
  });
}

function setLanguage(lang) {
  currentLang = translations[lang] ? lang : 'en';
  localStorage.setItem('lang', currentLang);
  htmlElement.lang = currentLang;

  const dict = translations[currentLang];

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

  // Update aria-labels
  document.querySelectorAll('[data-i18n-label]').forEach(el => {
    const key = el.getAttribute('data-i18n-label');
    if (dict[key] !== undefined) {
      el.setAttribute('aria-label', dict[key]);
    }
  });

  // Language button: visible "EN / ID", spoken name starts with that text
  // (so voice control still matches it) and then names the target language.
  const visibleLabel = currentLang === 'en' ? 'EN / ID' : 'ID / EN';
  document.getElementById('lang-label').textContent = visibleLabel;
  langToggleBtn.setAttribute('aria-label', visibleLabel + ': ' + t('a11y.langSwitch'));

  updateThemeToggleLabel();
  updateHeadingAnchorLabels();

  // A stale count in the old language would be read out again; clear it.
  const projectsStatus = document.getElementById('projects-status');
  if (projectsStatus) projectsStatus.textContent = '';

  // Re-trigger icon rendering
  renderIcons();
}

// ==========================================
// DARK / LIGHT THEME TOGGLE
// ==========================================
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
  updateThemeToggleLabel();
});

// Toggle language on button click
langToggleBtn.addEventListener('click', () => {
  setLanguage(currentLang === 'en' ? 'id' : 'en');
});

// Initialize language on page load
setLanguage(currentLang);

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
  projectsStatus.textContent = shown === 1 ? t('projects.shownOne') : t('projects.shown', { count: shown });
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
