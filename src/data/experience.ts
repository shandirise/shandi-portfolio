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
        en: 'Built the Fundor Android and iOS app in React Native (Expo) on the same API as the website, with app-store requirements such as in-app account deletion; submitted for review in November 2026.',
        id: 'Membangun aplikasi Android dan iOS Fundor dengan React Native (Expo) di atas API yang sama dengan website, lengkap dengan persyaratan store seperti penghapusan akun di dalam aplikasi; diajukan untuk direview pada November 2026.',
      },
      {
        en: 'Working on a second client project that cannot be published yet under the client’s terms.',
        id: 'Sedang mengerjakan proyek klien kedua yang belum bisa dipublikasikan sesuai ketentuan klien.',
      },
    ],
  },
  {
    date: { en: 'Oct 2025 – Sep 2026', id: 'Okt 2025 – Sep 2026' },
    title: { en: 'IT Support Intern', id: 'Magang IT Support' },
    org: {
      en: 'Bureau of Cooperation & International Affairs, Universitas Muhammadiyah Purwokerto',
      id: 'Biro Kerja Sama & Urusan Internasional, Universitas Muhammadiyah Purwokerto',
    },
    bullets: [
      {
        en: 'Built Smart IAO, the office’s leave-permit and operations system, on request; the system was later evaluated in a peer-reviewed journal article.',
        id: 'Membangun Smart IAO, sistem izin cuti dan operasional kantor, atas permintaan; sistem ini kemudian dievaluasi dalam artikel jurnal peer-reviewed.',
      },
      {
        en: 'Provided day-to-day IT support for the office team.',
        id: 'Memberikan dukungan IT harian untuk tim kantor.',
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
