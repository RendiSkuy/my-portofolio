import staraIndonesiaLogo from '../assets/stara_indonesia_logo.jpg';

export const experience = [
  {
    id: 1,
    role: 'Backend Developer Intern',
    company: 'PT Sapta Muda Berkarya (Stara Digital Partner)',
    period: 'Mar 2026 - Mei 2026',
    description:
      'Mengerjakan backend portal klien dengan Laravel dan PostgreSQL. Mengimplementasikan two-factor authentication serta merancang dan mengoptimalkan skema database.',
    tags: ['Laravel', 'PostgreSQL', '2FA'],
    logo: staraIndonesiaLogo,
  },
  {
    id: 2,
    role: 'Fullstack Developer',
    company: 'Proyek Mandiri — T.U.R.U App',
    period: 'Mei 2026 - Agu 2026',
    description:
      'Membangun aplikasi mobile skrining risiko tidur dengan Flutter, REST API Node.js/Express, PostgreSQL, Prisma, dan integrasi mikroservis Python.',
    tags: ['Flutter', 'Node.js', 'PostgreSQL', 'Python'],
  },
];

export default experience;
