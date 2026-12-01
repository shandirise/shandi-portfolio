import type { CaseStudy } from './types';

/* 01 · Featured work — big case studies. Covers alternate left/right automatically. */

export const featured: CaseStudy[] = [
  {
    id: 'fundor',
    kicker: { en: 'Fintech · Live product', id: 'Fintech · Produk live' },
    title: 'Fundor.hu',
    oneLiner: {
      en: 'Grant-matching platform for Hungarian SMEs.',
      id: 'Platform pencocokan hibah untuk UKM di Hongaria.',
    },
    facts: [
      {
        key: { en: 'Context', id: 'Konteks' },
        value: { en: 'Pilot project via Aetherpontis', id: 'Proyek percontohan via Aetherpontis' },
      },
      { key: { en: 'Role', id: 'Peran' }, value: 'Fullstack Developer' },
      {
        key: { en: 'Language', id: 'Bahasa' },
        value: { en: 'Bilingual product', id: 'Produk dwibahasa' },
      },
    ],
    myPart: [
      { en: 'React Native app for Android and iOS', id: 'Aplikasi React Native untuk Android dan iOS' },
      { en: 'Docker build and cloud deployment', id: 'Build Docker dan deployment cloud' },
      { en: 'Email verification and password reset', id: 'Verifikasi email dan reset kata sandi' },
      { en: 'Grant calculator', id: 'Kalkulator hibah' },
      { en: 'Loans page', id: 'Halaman pinjaman' },
      { en: 'Mobile fixes', id: 'Perbaikan tampilan mobile' },
      { en: 'v2.0 rebrand', id: 'Rebrand v2.0' },
    ],
    stack: ['Laravel', 'PHP', 'React', 'TypeScript', 'Tailwind CSS', 'Docker', 'React Native', 'Expo'],
    actions: [
      {
        label: { en: 'Visit fundor.hu', id: 'Kunjungi fundor.hu' },
        href: 'https://fundor.hu',
        style: 'primary',
      },
    ],
    note: {
      en: 'Client code is proprietary · mobile app in review',
      id: 'Kode milik klien · aplikasi mobile sedang direview',
    },
    cv: false, // already in Experience on the CV
    cover: {
      tone: 'accent',
      status: { en: 'Live in production', id: 'Live di produksi' },
      live: true,
      figure: 'fundor.hu',
      facts: [
        { key: { en: 'Team', id: 'Tim' }, value: { en: '3 people, remote', id: '3 orang, remote' } },
        { key: { en: 'Client', id: 'Klien' }, value: { en: 'Hungary · EU', id: 'Hongaria · UE' } },
        { key: { en: 'Timeline', id: 'Periode' }, value: 'Sep – Nov 2026' },
      ],
      image: '', // optional screenshot, e.g. '/images/fundor.jpg'
    },
  },
  {
    id: 'smart-iao',
    kicker: { en: 'University app · Research-backed', id: 'Aplikasi kampus · Didukung riset' },
    title: 'Smart IAO',
    oneLiner: {
      en: 'Operations system for the university’s international office: inventory, and permit requests for international students.',
      id: 'Sistem operasional untuk kantor urusan internasional kampus: inventaris dan pengajuan izin mahasiswa internasional.',
    },
    facts: [
      {
        key: { en: 'Context', id: 'Konteks' },
        value: { en: 'Built as the bureau’s fullstack developer', id: 'Dibangun sebagai fullstack developer biro' },
      },
      {
        key: { en: 'Office', id: 'Kantor' },
        value: {
          en: 'Bureau of Partnership & International Affairs, UMP',
          id: 'Biro Kerja Sama & Urusan Internasional, UMP',
        },
      },
      { key: { en: 'Year', id: 'Tahun' }, value: '2026' },
    ],
    myPart: [
      { en: 'Native PHP system', id: 'Sistem PHP native' },
      { en: 'UI separated from logic', id: 'UI terpisah dari logika' },
      { en: '6-layer security chain', id: 'Rantai keamanan 6 lapis' },
      { en: 'Evaluated in a journal article', id: 'Dievaluasi dalam artikel jurnal' },
    ],
    stack: ['PHP', 'MySQL'],
    actions: [
      {
        label: { en: 'Visit smart-iao.ump.ac.id', id: 'Kunjungi smart-iao.ump.ac.id' },
        href: 'https://smart-iao.ump.ac.id',
        style: 'primary',
      },
      {
        label: { en: 'Read the research', id: 'Baca risetnya' },
        href: '#research',
        style: 'secondary',
      },
    ],
    year: 2026,
    cv: 'brief', // one line under Projects; it is also in Experience and Publications on the CV
    points: [
      { en: 'Built with native PHP', id: 'Dibangun dengan PHP' },
      {
        en: 'Made on request for the Bureau of Partnership & International Affairs, UMP',
        id: 'Dibuat sesuai permintaan Biro Kerja Sama dan Urusan Internasional UMP',
      },
      {
        en: 'Operations system for day-to-day office work: inventory management and permit requests for international students',
        id: 'Sistem operasional penunjang kerja kantor: manajemen inventaris dan pengajuan izin mahasiswa internasional',
      },
    ],
    cover: {
      tone: 'surface',
      status: 'Live · Peer-reviewed',
      live: true,
      figure: '15/15',
      caption: { en: 'test cases passed', id: 'kasus uji lolos' },
      facts: [
        { key: { en: 'Security', id: 'Keamanan' }, value: { en: '6-layer chain', id: 'Rantai 6 lapis' } },
        { key: 'Handler', value: { en: '0 lines of HTML', id: '0 baris HTML' } },
        { key: 'OWASP', value: { en: '3 risks tested', id: '3 risiko diuji' } },
      ],
      image: '',
    },
  },
];
