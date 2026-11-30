import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { initAboutAnimations } from '../utils/aboutAnimations';

import {
  SiFlutter,
  SiDart,
  SiFirebase,
  SiNodedotjs,
  SiPython,
  SiPhp,
  SiJavascript,
  SiTypescript,
  SiMysql,
  SiPostgresql,
  SiGraphql,
  SiN8N,
  SiPostman,
  SiGithub,
  SiPrisma,
  SiExpress,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import {
  FaCode,
  FaMobile,
  FaServer,
  FaDatabase,
  FaUser,
} from 'react-icons/fa';
import profileImg from '../assets/rendi.jpeg';
import bankSampahImg from '../assets/Web-bank-sampah.jpeg';
import gudangProImg from '../assets/aplikasi-mobile-gudang-pro.jpg';
import myDailyKosImg from '../assets/Mydailykos.png';
import turuImg from '../assets/semua-project.jpg';
import amandaImg from '../assets/amanda.png';

const About = () => {
  const aboutRef = useRef(null);

  useGSAP(
    () => {
      const ctx = initAboutAnimations(aboutRef);
      return () => ctx.revert();
    },
    { scope: aboutRef },
  );

  const languages = [
    { name: 'Dart', icon: <SiDart className="text-[#0175C2]" /> },
    { name: 'Flutter', icon: <SiFlutter className="text-[#02569B]" /> },
    { name: 'JavaScript', icon: <SiJavascript className="text-[#F7DF1E]" /> },
    { name: 'TypeScript', icon: <SiTypescript className="text-[#3178C6]" /> },
    { name: 'Python', icon: <SiPython className="text-[#3776AB]" /> },
    { name: 'PHP', icon: <SiPhp className="text-[#777BB4]" /> },
    { name: 'MySQL', icon: <SiMysql className="text-[#4479A1]" /> },
    { name: 'PostgreSQL', icon: <SiPostgresql className="text-[#4169E1]" /> },
    { name: 'Firebase Firestore', icon: <SiFirebase className="text-[#FFCA28]" /> },
    { name: 'GraphQL', icon: <SiGraphql className="text-[#E10098]" /> },
    { name: 'Prisma ORM', icon: <SiPrisma className="text-gray-800 dark:text-gray-200" /> },
  ];

  const tools = [
    { name: 'Flutter', icon: <SiFlutter className="text-[#02569B]" /> },
    { name: 'Dart', icon: <SiDart className="text-[#0175C2]" /> },
    { name: 'Node.js', icon: <SiNodedotjs className="text-[#339933]" /> },
    { name: 'Express.js', icon: <SiExpress className="text-gray-800 dark:text-gray-200" /> },
    { name: 'Laravel', icon: <SiPhp className="text-[#FF2D20]" /> },
    { name: 'Prisma ORM', icon: <SiPrisma className="text-gray-800 dark:text-gray-200" /> },
    { name: 'Firebase', icon: <SiFirebase className="text-[#FFCA28]" /> },
    { name: 'Git / GitHub', icon: <SiGithub className="text-gray-900 dark:text-white" /> },
    { name: 'n8n', icon: <SiN8N className="text-[#FF6D5B]" /> },
    { name: 'REST API & GraphQL', icon: <SiGraphql className="text-[#E10098]" /> },
    { name: 'Postman', icon: <SiPostman className="text-[#FF6C37]" /> },
    { name: 'MS Office', icon: <VscVscode className="text-[#007ACC]" /> },
  ];

  const experiences = [
    {
      icon: <FaCode className="text-white text-base" />,
      color: 'bg-blue-600',
      role: 'Backend Developer',
      project: 'Point-Based Waste Bank Web System',
      image: bankSampahImg,
      stack: ['PHP', 'Laravel', 'Filament', 'MySQL'],
      description:
        'Sep 2024 - Feb 2025 | Proyek akademik kelompok\n\nMembangun modul CRUD anggota, transaksi, dan laporan; mengintegrasikan dashboard admin real-time terpusat; mengelola database MySQL hingga deployment server lokal.',
    },
    {
      icon: <FaDatabase className="text-white text-base" />,
      color: 'bg-purple-600',
      role: 'Backend Developer',
      project: 'Gudang Pro — Warehouse Management System',
      image: gudangProImg,
      stack: ['Node.js', 'REST API', 'Flutter', 'MySQL'],
      description:
        'Jun 2025 - Agu 2025 | Proyek akademik kelompok\n\nMembangun REST API backend untuk sinkronisasi stok real-time antara web dan mobile, termasuk pelacakan inventaris, laporan barang masuk/keluar, dan notifikasi.',
    },
    {
      icon: <FaMobile className="text-white text-base" />,
      color: 'bg-orange-500',
      role: 'Fullstack Developer',
      project: 'My Daily Kos — Boarding House Finance App',
      image: myDailyKosImg,
      stack: ['Flutter', 'Firebase', 'OCR', 'n8n'],
      description:
        'Sep 2025 - Feb 2026 | Proyek akademik individu\n\nMembangun aplikasi mobile keuangan harian anak kos dengan data Firebase terstruktur, pemindaian kwitansi otomatis via OCR + n8n, serta grafik pengeluaran bulanan.',
    },
    {
      icon: <FaServer className="text-white text-base" />,
      color: 'bg-teal-600',
      role: 'Backend Developer Intern',
      project: 'Amanda Mart B2B Portal',
      image: amandaImg,
      stack: ['Laravel', 'PostgreSQL', '2FA'],
      description:
        'Mar 2026 - Mei 2026 | PT Sapta Muda Berkarya (Stara Digital Partner)\n\nMengerjakan backend portal klien dengan Laravel dan PostgreSQL. Mengimplementasikan two-factor authentication serta merancang dan mengoptimalkan skema database agar data konsisten dan mudah ditelusuri, dengan pendampingan mentor.',
    },
    {
      icon: <FaMobile className="text-white text-base" />,
      color: 'bg-indigo-600',
      role: 'Fullstack Developer (Frontend & Backend)',
      project: 'T.U.R.U App — Sleep Risk Screening',
      image: turuImg,
      stack: ['Flutter', 'Node.js', 'TypeScript', 'PostgreSQL', 'Python', 'Gemini API'],
      description:
        'Mei 2026 - Agu 2026 | Proyek akademik individu\n\nMembangun aplikasi mobile skrining risiko tidur dengan Flutter, REST API Node.js/Express, PostgreSQL dan Prisma, mikroservis Python K-Nearest Neighbor, chatbot edukasi Gemini, serta unduhan laporan PDF.',
    },
  ];

  return (
    <div ref={aboutRef} className="space-y-12">
      {/* Page Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
            <FaUser className="text-xl" />
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-[#f5f5f5] tracking-tight">
            About Me
          </h1>
        </div>
        <p className="text-sm md:text-base text-gray-500 dark:text-[#9ca3af]">
          Latar belakang, keahlian teknis, dan perjalanan profesional saya.
        </p>
      </div>

      {/* Bio & Stats Card */}
      <div className="about-item rounded-2xl border border-gray-200 dark:border-[#1f2937] bg-white dark:bg-[#111318] p-6 sm:p-8 hover:-translate-y-1 hover:shadow-lg transition-all duration-200">
        <div className="flex flex-col md:flex-row gap-8 items-center">
          {/* Avatar Photo */}
          <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-2xl overflow-hidden flex-shrink-0 ring-2 ring-gray-200 dark:ring-[#1f2937] shadow-md">
            <img
              src={profileImg}
              alt="Rendi Ripaldi"
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
            />
          </div>

          {/* Bio text */}
          <div className="space-y-4">
            <p className="text-gray-700 dark:text-[#f5f5f5] leading-relaxed text-sm sm:text-base">
              Fresh graduate D3 Teknik Informatika dengan IPK 3,6/4,00. Berfokus pada pengembangan backend, aplikasi mobile, pengelolaan database, dan otomasi alur kerja. Berpengalaman lewat magang dan proyek akademik menggunakan Laravel, PostgreSQL, REST API, Flutter, otomasi OCR, serta integrasi machine learning. Terbuka untuk peluang Backend, Fullstack, maupun Flutter Developer tingkat junior.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="p-3 rounded-xl border border-gray-100 dark:border-[#1f2937] bg-gray-50 dark:bg-[#161922] text-center">
                <p className="text-xl font-extrabold text-blue-600 dark:text-blue-400">4</p>
                <p className="text-[11px] text-gray-500 dark:text-[#9ca3af] mt-0.5">Proyek CV</p>
              </div>
              <div className="p-3 rounded-xl border border-gray-100 dark:border-[#1f2937] bg-gray-50 dark:bg-[#161922] text-center">
                <p className="text-xl font-extrabold text-blue-600 dark:text-blue-400">3.6/4.0</p>
                <p className="text-[11px] text-gray-500 dark:text-[#9ca3af] mt-0.5">IPK</p>
              </div>
              <div className="p-3 rounded-xl border border-gray-100 dark:border-[#1f2937] bg-gray-50 dark:bg-[#161922] text-center">
                <p className="text-sm font-bold text-gray-900 dark:text-[#f5f5f5]">D3</p>
                <p className="text-[11px] text-gray-500 dark:text-[#9ca3af] mt-0.5">Teknik Informatika</p>
              </div>
              <div className="p-3 rounded-xl border border-gray-100 dark:border-[#1f2937] bg-gray-50 dark:bg-[#161922] text-center">
                <p className="text-sm font-bold text-gray-900 dark:text-[#f5f5f5]">2026</p>
                <p className="text-[11px] text-gray-500 dark:text-[#9ca3af] mt-0.5">Lulus</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Experience Section */}
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-[#f5f5f5] tracking-tight">
            Experience
          </h2>
          <p className="text-sm text-gray-500 dark:text-[#9ca3af] mt-1">
            Pengalaman magang dan proyek akademik yang telah dikerjakan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {experiences.map((item, index) => (
            <div
              key={index}
              className="journey-card rounded-2xl border border-gray-200 dark:border-[#1f2937] bg-white dark:bg-[#111318] overflow-hidden flex flex-col justify-between hover:-translate-y-1 hover:shadow-lg transition-all duration-200 group"
            >
              <div>
                {/* Header */}
                <div className={`${item.color} px-5 py-3.5 flex items-center gap-3`}>
                  <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-white/80 text-[10px] font-semibold uppercase tracking-wider">
                      {item.role}
                    </p>
                    <p className="text-white font-bold text-sm sm:text-base leading-snug">
                      {item.project}
                    </p>
                  </div>
                </div>

                {/* Project Image */}
                <div className="w-full h-44 bg-gray-100 dark:bg-[#161922] flex items-center justify-center overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.project}
                    className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500 grayscale group-hover:grayscale-0"
                  />
                </div>

                {/* Card Content */}
                <div className="p-5">
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {item.stack.map((tech, i) => (
                      <span
                        key={i}
                        className="text-[10px] font-semibold bg-gray-100 dark:bg-[#161922] text-gray-600 dark:text-[#9ca3af] px-2.5 py-1 rounded-md border border-gray-200/60 dark:border-[#1f2937]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <p className="text-gray-600 dark:text-[#9ca3af] text-xs sm:text-sm leading-relaxed border-l-2 border-blue-500 pl-3 whitespace-pre-line">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tech Stack Section */}
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-[#f5f5f5] tracking-tight">
            Tech Stack & Soft Skills
          </h2>
          <p className="text-sm text-gray-500 dark:text-[#9ca3af] mt-1">
            Bahasa pemrograman, basis data, perkakas kerja, serta kemampuan interpersonal.
          </p>
        </div>

        {/* Languages & Databases */}
        <div className="rounded-2xl border border-gray-200 dark:border-[#1f2937] bg-white dark:bg-[#111318] p-6 space-y-4">
          <h3 className="text-xs font-bold text-gray-400 dark:text-[#9ca3af] uppercase tracking-wider">
            Languages & Databases
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {languages.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-gray-200 dark:border-[#1f2937] bg-gray-50 dark:bg-[#161922] text-xs font-semibold text-gray-700 dark:text-[#f5f5f5] hover:border-blue-500 transition-colors"
              >
                <span className="text-base">{item.icon}</span>
                <span>{item.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Frameworks & Tools */}
        <div className="rounded-2xl border border-gray-200 dark:border-[#1f2937] bg-white dark:bg-[#111318] p-6 space-y-4">
          <h3 className="text-xs font-bold text-gray-400 dark:text-[#9ca3af] uppercase tracking-wider">
            Frameworks & Tools
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {tools.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-gray-200 dark:border-[#1f2937] bg-gray-50 dark:bg-[#161922] text-xs font-semibold text-gray-700 dark:text-[#f5f5f5] hover:border-blue-500 transition-colors"
              >
                <span className="text-base">{item.icon}</span>
                <span>{item.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Soft Skills */}
        <div className="rounded-2xl border border-gray-200 dark:border-[#1f2937] bg-white dark:bg-[#111318] p-6 space-y-4">
          <h3 className="text-xs font-bold text-gray-400 dark:text-[#9ca3af] uppercase tracking-wider">
            Soft Skills
          </h3>
          <div className="flex flex-wrap gap-2">
            {[
              'Attention to Detail',
              'Structured',
              'Administrative Discipline',
              'Problem Solving',
              'Team Collaboration',
              'Fast Learner',
            ].map((skill) => (
              <span
                key={skill}
                className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-gray-100 dark:bg-[#161922] text-gray-700 dark:text-[#f5f5f5] border border-gray-200/60 dark:border-[#1f2937]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
