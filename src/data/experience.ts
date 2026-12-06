import type { OtherRole, Role, Text } from './types';

/* 02 · Experience — newest first. The first role is highlighted automatically. */

export const roles: Role[] = [
  {
    date: { en: 'Sep 2026 – Present', id: 'Sep 2026 – Sekarang' },
    title: 'Remote Fullstack Developer',
    org: 'Aetherpontis Solutions OÜ · Remote, Tallinn (Estonia)',
    bullets: [
      {
        en: 'Build custom software for the European clients of Aetherpontis, an Estonian software development and technical talent company.',
        id: 'Membangun software kustom untuk klien Eropa Aetherpontis, perusahaan pengembangan software dan talenta teknologi asal Estonia.',
      },
      {
        en: 'Fundor.hu, a grant-matching platform for a Hungarian client: containerised the Laravel and React app with Docker and set up the cloud deployment behind the live site.',
        id: 'Fundor.hu, platform pencocokan hibah untuk klien di Hongaria: mengemas aplikasi Laravel dan React ke dalam container Docker dan menyiapkan deployment cloud di balik situs live.',
      },
      {
        en: 'Built email verification and password reset, the grant calculator and the loans page, fixed layout issues on mobile and delivered the v2.0 rebrand in a remote team of three.',
        id: 'Membangun verifikasi email dan reset kata sandi, kalkulator hibah, dan halaman pinjaman, memperbaiki tata letak di mobile, serta menyelesaikan rebrand v2.0 dalam tim remote bertiga.',
      },
      {
        en: 'Built the Fundor Android and iOS app in React Native (Expo) on the same API as the website, with app-store requirements such as in-app account deletion; handed over for client review in November 2026, ahead of store submission.',
        id: 'Membangun aplikasi Android dan iOS Fundor dengan React Native (Expo) di atas API yang sama dengan website, lengkap dengan persyaratan store seperti penghapusan akun di dalam aplikasi; diserahkan untuk direview klien pada November 2026, sebelum diajukan ke store.',
      },
      {
        en: 'Working on a second client project that cannot be published yet under the client’s terms.',
        id: 'Sedang mengerjakan proyek klien kedua yang belum bisa dipublikasikan sesuai ketentuan klien.',
      },
    ],
  },
  {
    date: { en: 'Oct 2026 – Present', id: 'Okt 2026 – Sekarang' },
    title: { en: 'IT Support (Alumni Internship)', id: 'IT Support (Magang Alumni)' },
    org: {
      en: 'Faculty of Cultural Sciences and Communication, Universitas Muhammadiyah Purwokerto',
      id: 'Fakultas Ilmu Budaya dan Komunikasi, Universitas Muhammadiyah Purwokerto',
    },
    bullets: [
      {
        en: 'Solve software and hardware problems and other day-to-day IT needs across the faculty.',
        id: 'Membantu menyelesaikan masalah software dan hardware serta kebutuhan IT sehari-hari lainnya di fakultas.',
      },
      {
        en: 'Help the English Literature study programme prepare for accreditation.',
        id: 'Membantu Program Studi Sastra Inggris dalam persiapan akreditasi.',
      },
      {
        en: 'Manage social media and the English Literature programme’s website, sastrainggris.ump.ac.id.',
        id: 'Mengelola media sosial serta website Program Studi Sastra Inggris, sastrainggris.ump.ac.id.',
      },
    ],
  },
  {
    date: { en: 'Oct 2025 – Oct 2026', id: 'Okt 2025 – Okt 2026' },
    title: 'Fullstack Developer',
    org: {
      en: 'Universitas Muhammadiyah Purwokerto · Banyumas, Central Java',
      id: 'Universitas Muhammadiyah Purwokerto · Kab. Banyumas, Jawa Tengah',
    },
    bullets: [
      {
        en: 'Designed and built Smart IAO (smart-iao.ump.ac.id), the operations app of the Bureau of Partnership & International Affairs, to cut administrative work: inventory management, and travel-permit requests for international students. The system was later evaluated in a peer-reviewed journal article.',
        id: 'Merancang dan mengembangkan Smart IAO (smart-iao.ump.ac.id), aplikasi pendukung operasional Biro Kerja Sama dan Urusan Internasional, untuk mengurangi beban kerja administratif: manajemen inventaris serta pengajuan dan pengelolaan izin perjalanan mahasiswa internasional. Sistem ini kemudian dievaluasi dalam artikel jurnal peer-reviewed.',
      },
      {
        en: 'Managed the bureau’s WordPress website, international.ump.ac.id, including custom HTML elements.',
        id: 'Mengelola website WordPress biro, international.ump.ac.id, termasuk beberapa elemen HTML kustom.',
      },
      {
        en: 'Bridged the bureau’s staff and the IT team of the Bureau of Information Systems on SIMPATI (simpati.ump.ac.id) and other campus apps: as a programmer working inside the bureau, I translated needs both ways and tested the system, so the apps fit day-to-day operations.',
        id: 'Menjadi penghubung antara staf biro dan tim IT Biro Sistem Informasi pada SIMPATI (simpati.ump.ac.id) dan aplikasi kampus lainnya: sebagai programmer yang bekerja di dalam biro, saya menjembatani kebutuhan kedua pihak dan melakukan pengujian sistem, guna memastikan aplikasi sesuai dengan kebutuhan operasional.',
      },
    ],
  },
  {
    date: { en: 'Aug – Sep 2026', id: 'Agu – Sep 2026' },
    title: 'QA Tester',
    org: 'Prometheus Academy',
    bullets: [
      {
        en: 'Tested the Prometheus Academy website: black-box testing to confirm every feature works to specification, plus vulnerability checks such as endpoint testing.',
        id: 'Melakukan pengujian website Prometheus Academy, meliputi pengujian black box untuk memastikan fungsi sistem berjalan sesuai spesifikasi, serta pemeriksaan kerentanan website seperti pengecekan endpoint.',
      },
      {
        en: 'Tracked and verified fixes in every test cycle, and checked that business processes, workflows, user permissions and data validation followed the requirements.',
        id: 'Memantau dan memverifikasi tindak lanjut revisi pada setiap siklus pengujian, serta memastikan proses bisnis, alur kerja, hak akses pengguna, dan validasi data berjalan sesuai ketentuan yang berlaku.',
      },
    ],
  },
  {
    date: 'Feb – Jun 2025',
    title: { en: 'IT Support Intern', id: 'Magang IT Support' },
    org: { en: 'Tamansari Village Government Office', id: 'Kantor Pemerintah Desa Tamansari' },
    bullets: [
      { en: 'Provided IT support for the village office.', id: 'Memberikan dukungan IT untuk kantor desa.' },
      {
        en: 'Built the Tamansari Village Profile website in PHP.',
        id: 'Membangun situs Profil Desa Tamansari dengan PHP.',
      },
    ],
  },
];

/* The small "Also · Other roles" grid under the main roles. */
export const otherRoles: OtherRole[] = [
  {
    title: { en: 'English Extracurricular Teacher', id: 'Pengajar Ekstrakurikuler Bahasa Inggris' },
    type: { en: 'Teaching', id: 'Mengajar' },
  },
  {
    title: { en: 'Computer Course Tutor', id: 'Tutor Kursus Komputer' },
    type: { en: 'Teaching', id: 'Mengajar' },
  },
  {
    title: { en: 'Secretary, village cooperative', id: 'Sekretaris, koperasi desa' },
    type: { en: 'Organisation', id: 'Organisasi' },
  },
  {
    title: { en: 'Polling Committee ×2, 2024 elections', id: 'Petugas KPPS ×2, pemilihan 2024' },
    type: { en: 'Civic', id: 'Kewargaan' },
  },
];

export const otherRolesLabel: { kicker: Text; title: Text } = {
  kicker: { en: 'Also', id: 'Lainnya' },
  title: { en: 'Other roles', id: 'Peran lain' },
};
