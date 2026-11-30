import React, { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { FaFolder, FaEye, FaExternalLinkAlt } from 'react-icons/fa';
import { SiGithub } from 'react-icons/si';

import ProjectModal from '../components/ProjectModal';
import GitHubContributions from '../components/GitHubContributions';

import bankSampahImg from '../assets/Web-bank-sampah.jpeg';
import gudangProImg from '../assets/aplikasi-mobile-gudang-pro.jpg';
import myDailyKosImg from '../assets/Mydailykos.png';
import amandaImg from '../assets/amanda.png';
import turuImg from '../assets/semua-project.jpg';

const projectsData = [
  {
    title: 'Bank Sampah Web Berbasis Poin',
    description:
      'Sistem manajemen bank sampah berbasis web untuk pencatatan anggota, transaksi, dan laporan.',
    longDescription:
      'Proyek akademik kelompok di sisi backend untuk mendigitalkan operasional bank sampah. Membangun modul CRUD anggota, transaksi, dan laporan dengan PHP, Laravel, dan Filament; mengintegrasikan dashboard admin real-time; mengelola database MySQL hingga deployment server lokal.',
    tags: ['PHP', 'Laravel', 'Filament', 'MySQL'],
    github: 'https://github.com/RendiSkuy/Sistem-Bank-Sampah-Berbasis-Poin',
    demo: null,
    imagePlaceholder: bankSampahImg,
  },
  {
    title: 'Gudang Pro — Warehouse Management System',
    description:
      'REST API backend untuk sinkronisasi stok gudang real-time antara aplikasi web dan mobile.',
    longDescription:
      'Proyek akademik kelompok. Membangun REST API Node.js untuk menyinkronkan data stok antara aplikasi web dan mobile, termasuk pelacakan inventaris, laporan barang masuk/keluar, dan notifikasi real-time.',
    tags: ['Node.js', 'REST API', 'Flutter', 'MySQL'],
    github: 'https://github.com/RendiSkuy/gudangpro-api-js',
    demo: null,
    imagePlaceholder: gudangProImg,
  },
  {
    title: 'My Daily Kos — Boarding House Finance App',
    description:
      'Aplikasi Flutter individu untuk keuangan harian anak kos dengan OCR kwitansi otomatis.',
    longDescription:
      'Membangun aplikasi mobile keuangan individu dengan Flutter dan Firebase (Firestore, Auth, Storage). Mengotomatiskan pemindaian dan pencatatan kwitansi lewat OCR + n8n, serta merancang ringkasan dan grafik pengeluaran bulanan.',
    tags: ['Flutter', 'Firebase', 'OCR', 'n8n'],
    github: 'https://github.com/RendiSkuy/fe_flutter_MydailyKos',
    demo: null,
    imagePlaceholder: myDailyKosImg,
  },
  {
    title: 'T.U.R.U App — Sleep Risk Screening',
    description:
      'Aplikasi mobile individu untuk skrining risiko kesehatan akibat pola tidur dan edukasi interaktif.',
    longDescription:
      'Membangun aplikasi Flutter yang mencatat aktivitas tidur harian dan menampilkan dashboard risiko interaktif. Mengembangkan REST API Node.js, TypeScript, dan Express dengan PostgreSQL dan Prisma; mengintegrasikan mikroservis Python K-Nearest Neighbor dan chatbot Google Gemini; serta menyediakan unduhan laporan PDF.',
    tags: ['Flutter', 'Node.js', 'TypeScript', 'PostgreSQL', 'Python', 'Gemini API'],
    github: 'https://github.com/RendiSkuy/Turu_app-fe',
    demo: null,
    imagePlaceholder: turuImg,
  },
  {
    title: 'Amanda Mart B2B Portal',
    description:
      'Backend portal B2B klien yang dikerjakan saat magang di Stara Digital Partner.',
    longDescription:
      'Berkontribusi pada pengembangan backend portal B2B Amanda Mart dengan Laravel dan PostgreSQL. Mengimplementasikan Two-Factor Authentication serta merancang dan mengoptimalkan skema database agar data klien aman, konsisten, dan mudah diaudit, dengan pendampingan mentor.',
    tags: ['Laravel', 'PostgreSQL', 'Two-Factor Authentication'],
    github: 'https://github.com/RendiSkuy/AmandaSmart',
    demo: null,
    imagePlaceholder: amandaImg,
  },
];

const Projects = () => {
  const projectsRef = useRef(null);
  const [selectedProject, setSelectedProject] = useState(null);

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReducedMotion) return;

      gsap.from('.project-anim', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
      });
    },
    { scope: projectsRef },
  );

  return (
    <div ref={projectsRef} className="space-y-8">
      {/* Page Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
            <FaFolder className="text-xl" />
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-[#f5f5f5] tracking-tight">
            Projects
          </h1>
        </div>
        <p className="text-sm md:text-base text-gray-500 dark:text-[#9ca3af]">
          Kumpulan proyek akademik dan magang di bidang backend, mobile, dan aplikasi berbasis data.
        </p>
      </div>

      {/* GitHub Contributions Card */}
      <div className="project-anim rounded-2xl border border-gray-200 dark:border-[#1f2937] bg-white dark:bg-[#111318] p-5 shadow-sm">
        <GitHubContributions />
      </div>

      {/* Projects Grid: 1 col mobile, 2 cols desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projectsData.map((project) => (
          <div
            key={project.title}
            className="project-anim rounded-2xl border border-gray-200 dark:border-[#1f2937] bg-white dark:bg-[#111318] p-5 flex flex-col justify-between hover:-translate-y-1 hover:shadow-lg hover:border-blue-500/40 transition-all duration-200 group"
          >
            <div>
              {/* Image Preview */}
              <div
                className="relative overflow-hidden rounded-xl bg-gray-100 dark:bg-[#161922] aspect-video mb-4 cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <img
                  src={project.imagePlaceholder}
                  alt={project.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-blue-600/10 group-hover:bg-transparent transition-colors" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="px-4 py-1.5 rounded-full bg-blue-600 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md">
                    <FaEye className="text-xs" /> Lihat Detail
                  </span>
                </div>
              </div>

              {/* Title & Description */}
              <h2
                onClick={() => setSelectedProject(project)}
                className="text-lg font-bold text-gray-900 dark:text-[#f5f5f5] group-hover:text-blue-600 dark:group-hover:text-blue-400 cursor-pointer transition-colors mb-2"
              >
                {project.title}
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-[#9ca3af] leading-relaxed mb-4 line-clamp-3">
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 mb-5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-lg text-[10px] font-semibold bg-gray-100 dark:bg-[#161922] text-gray-700 dark:text-[#9ca3af] border border-gray-200/60 dark:border-[#1f2937]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-gray-100 dark:border-[#1f2937] flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
              >
                <FaEye className="text-xs" />
                <span>Detail</span>
              </button>

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-gray-200 dark:border-[#1f2937] bg-gray-50 dark:bg-[#161922] text-xs font-semibold text-gray-700 dark:text-[#f5f5f5] hover:border-blue-500 transition-colors"
                >
                  <SiGithub className="text-xs" />
                  <span>Code</span>
                  <FaExternalLinkAlt className="text-[9px] text-gray-400" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </div>
  );
};

export default Projects;
