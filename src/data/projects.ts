import type { Project } from './types';

/*
  04 · Other projects — newest first. Also used for the Projects section of the PDF CV.
  Links: site = "Live site", demo = "Live demo", code = "Code".
  An empty link ('') shows as a dashed placeholder while you run `npm run dev`
  and is left out of the published site. No links at all → shows "—".
  `points` and `cv` ('full' | 'brief' | false) only affect the CV.
*/

export const projects: Project[] = [
  {
    name: 'SukaPDF',
    type: { en: 'Web app · Browser-only', id: 'Aplikasi web · Di browser' },
    description: {
      en: '28 free PDF and document tools that run entirely in the browser: no uploads, no account, no ads. Indonesian and English.',
      id: '28 alat PDF dan dokumen gratis yang berjalan sepenuhnya di browser: tanpa upload, tanpa akun, tanpa iklan. Bahasa Indonesia dan Inggris.',
    },
    stack: ['Astro', 'React', 'TypeScript', 'Tailwind CSS', 'Vitest', 'Playwright'],
    year: 2026,
    links: { site: 'https://sukapdf-nu.vercel.app' }, // code repo is private
    points: [
      {
        en: '28 tools (convert, merge, compress, sign, redact, compare and more) in Indonesian and English',
        id: '28 alat (konversi, gabung, kompres, tanda tangan, redaksi, bandingkan, dll.) dalam dua bahasa',
      },
      {
        en: 'Static Astro site with React islands: files are processed in the browser (pdf-lib, pdf.js, Web Worker) and never uploaded; every tool has Vitest unit tests and Playwright end-to-end tests',
        id: 'Astro statis + React: file diproses di browser (pdf-lib, pdf.js), tanpa upload; tiap alat diuji Vitest dan Playwright',
      },
    ],
  },
  {
    name: 'Studio OS',
    type: { en: 'Web app · Figma to code', id: 'Aplikasi web · Figma ke kode' },
    description: {
      en: 'Agency workspace from lead to paid invoice: CRM, quotations, projects, invoicing and a client portal. 72 screens built from a Figma design.',
      id: 'Workspace agensi dari prospek hingga invoice lunas: CRM, penawaran, proyek, penagihan, dan portal klien. 72 layar yang dibangun dari desain Figma.',
    },
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    year: 2026,
    links: { code: 'https://github.com/shandirise/studio-os' },
    points: [
      {
        en: 'Clickable frontend of an agency workspace (CRM, quotations, projects, invoicing, client portal), built from a 72-screen Figma design',
        id: 'Frontend interaktif untuk workspace agensi (CRM, penawaran, proyek, penagihan, portal klien), dibangun dari desain Figma berisi 72 layar',
      },
      {
        en: 'React 19, TypeScript, React Router 7 and Tailwind CSS v4: a design-system component library, lazy-loaded routes, mobile screens and linkable modals',
        id: 'React 19, TypeScript, React Router 7, Tailwind CSS v4: komponen design system, route lazy-load, layar mobile',
      },
    ],
  },
  {
    name: 'Jobs Seeker',
    type: { en: 'Scraper + web tool', id: 'Scraper + alat web' },
    description: {
      en: 'IT job aggregator for fresh graduates that scores each vacancy on how easy it is to get.',
      id: 'Agregator lowongan IT untuk fresh graduate yang memberi skor seberapa mudah tiap lowongan didapat.',
    },
    stack: ['Python', 'JavaScript'],
    year: 2026,
    links: { code: 'https://github.com/shandirise/jobs-seeker' },
    points: [
      {
        en: 'Python scrapers collect IT vacancies from Indonesian job boards, company career sites, remote and freelance boards, and seasonal programs, with caching and a daily refresh',
        id: 'Scraper Python untuk job board Indonesia, career site, lowongan remote/freelance, dan program musiman',
      },
      {
        en: 'Scores each vacancy 0–100 on how easy it is for a fresh graduate to get; one-file web page with filters, application tracking and deadline reminders',
        id: 'Memberi skor 0–100 seberapa mudah tiap lowongan didapat fresh graduate; halaman web satu file dengan filter, pelacakan lamaran, dan pengingat deadline',
      },
    ],
  },
  {
    name: { en: 'UMP International Office website', id: 'Website Kantor Internasional UMP' },
    type: { en: 'Website · WordPress', id: 'Situs web · WordPress' },
    description: {
      en: 'Website of the Bureau of Partnership & International Affairs, Universitas Muhammadiyah Purwokerto. Managed on WordPress, with custom HTML elements.',
      id: 'Website Biro Kerja Sama dan Urusan Internasional, Universitas Muhammadiyah Purwokerto. Dikelola dengan WordPress, dengan beberapa elemen HTML kustom.',
    },
    stack: ['WordPress', 'HTML', 'CSS'],
    year: 2026,
    links: { site: 'https://international.ump.ac.id/' },
    cv: false, // already in Experience on the CV
  },
  {
    name: 'SI-UMKM',
    type: { en: 'Web app', id: 'Aplikasi web' },
    description: {
      en: 'Information system for Indonesian small and medium businesses (UMKM).',
      id: 'Sistem informasi untuk usaha mikro, kecil, dan menengah (UMKM) di Indonesia.',
    },
    stack: ['Next.js', 'TypeScript', 'GraphQL', 'Firebase', 'Tailwind CSS'],
    year: 2025,
    links: { demo: 'https://si-umkm-o3rl.vercel.app' },
    points: [
      {
        en: 'Marketplace and training platform for Indonesian MSMEs (UMKM), built for the Framework-Based Programming course',
        id: 'Platform marketplace dan pelatihan untuk UMKM, dibuat untuk mata kuliah Pemrograman Berbasis Framework',
      },
      {
        en: 'Product catalogue, cart, checkout, order history, product reviews, and training registration',
        id: 'Katalog produk, keranjang, checkout, riwayat pesanan, ulasan produk, dan pendaftaran pelatihan',
      },
      {
        en: 'JWT-protected admin dashboard, REST and GraphQL (Apollo) APIs on Firebase, with user content sanitised against XSS',
        id: 'Dashboard admin yang dilindungi JWT, API REST dan GraphQL (Apollo) di Firebase, dengan konten pengguna yang disanitasi dari XSS',
      },
    ],
    cv: 'brief', // one line on the CV, to keep it at 2 pages
  },
  {
    name: 'Todo App',
    type: { en: 'Web app', id: 'Aplikasi web' },
    description: {
      en: 'Task manager with a Next.js front end and an Express API.',
      id: 'Pengelola tugas dengan front end Next.js dan API Express.',
    },
    stack: ['Next.js', 'Express', 'JavaScript', 'SQL'],
    year: 2025,
    cv: 'brief',
    links: { code: 'https://github.com/shandirise/todo-app' },
    points: [
      { en: 'Next.js frontend with Redux Toolkit for state management', id: 'Frontend Next.js dengan Redux Toolkit untuk manajemen state' },
      {
        en: 'REST API built with Express and the Sequelize ORM on MySQL, with database migrations',
        id: 'REST API dengan Express dan ORM Sequelize di MySQL, lengkap dengan migrasi database',
      },
    ],
  },
  {
    name: { en: 'Tamansari Village Profile', id: 'Profil Desa Tamansari' },
    type: { en: 'Website', id: 'Situs web' },
    description: {
      en: 'Profile website for the Tamansari village government.',
      id: 'Situs profil untuk pemerintah Desa Tamansari.',
    },
    stack: ['PHP'],
    year: 2025,
    cv: 'brief',
    points: [
      { en: 'News management and a document archive', id: 'Berisi manajemen berita dan arsip dokumen' },
      { en: 'Shows real village data for transparency to residents', id: 'Menampilkan data real guna menjadi transparansi ke warga' },
    ],
  },
  {
    name: 'FitZone',
    type: { en: 'Mobile app', id: 'Aplikasi mobile' },
    description: { en: 'Fitness app for mobile.', id: 'Aplikasi kebugaran untuk perangkat mobile.' },
    stack: ['React Native', 'TypeScript'],
    year: 2024,
    cv: 'brief',
    links: { code: 'https://github.com/shandirise/fitzone' },
    points: [
      { en: 'Mobile workout app built with React Native and TypeScript', id: 'Aplikasi olahraga mobile yang dibangun dengan React Native dan TypeScript' },
      {
        en: 'Guided screens for warm-up, push-ups, sit-ups, squats and plank, plus a progress screen',
        id: 'Layar panduan untuk pemanasan, push-up, sit-up, squat, dan plank, serta layar progres',
      },
    ],
  },
  {
    name: { en: 'Pharmacy Store Website', id: 'Situs Toko Apotek' },
    type: { en: 'Website', id: 'Situs web' },
    description: {
      en: 'Online store website for a pharmacy.',
      id: 'Situs toko online untuk sebuah apotek.',
    },
    stack: ['ASP.NET', 'C#', 'SQL'],
    year: 2023,
    cv: false, // on the website, left off the CV to keep it at two pages
  },
  {
    name: 'F1 Pedia',
    type: { en: 'Website', id: 'Situs web' },
    description: {
      en: 'Formula 1 reference site built with plain HTML and CSS.',
      id: 'Situs referensi Formula 1 yang dibuat dengan HTML dan CSS murni.',
    },
    stack: ['HTML', 'CSS'],
    year: 2023,
    links: { site: 'https://shandirise.github.io/f1pedia/', code: 'https://github.com/shandirise/f1pedia' },
    cv: false, // on the website, left off the CV to keep it at two pages
  },
];
