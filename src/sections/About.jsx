import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import {
  FaUser,
  FaBriefcase,
  FaGraduationCap,
  FaCalendarAlt,
} from 'react-icons/fa';
import { initAboutAnimations } from '../utils/aboutAnimations';
import { experience } from '../data/experience';
import profileImg from '../assets/rendi.jpeg';
import ulbiLogo from '../assets/ulbi2.png';
import smanLogo from '../assets/Sman2.jpg';

const softSkills = [
  'Attention to Detail',
  'Structured',
  'Administrative Discipline',
  'Problem Solving',
  'Team Collaboration',
  'Fast Learner',
];

const education = [
  {
    title: 'D3 Teknik Informatika',
    badge: 'Lulus 2026',
    institution: 'Universitas Logistik dan Bisnis Internasional, Bandung',
    body: 'IPK 3,6/4,00',
    logo: ulbiLogo,
  },
  {
    title: 'SMA Negeri 2 Garut',
    badge: 'Lulus 2023',
    institution: 'SMA Negeri 2 Garut, Kab. Garut',
    body: 'Jurusan IPS',
    logo: smanLogo,
  },
];

const About = () => {
  const aboutRef = useRef(null);

  useGSAP(
    () => {
      const ctx = initAboutAnimations(aboutRef);
      return () => ctx.revert();
    },
    { scope: aboutRef },
  );

  const internships = experience.filter((item) =>
    item.role.toLowerCase().includes('intern')
  );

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

      <div className="space-y-6">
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
                Fresh graduate D3 Teknik Informatika dengan IPK 3,6/4,00 yang berfokus membangun sistem backend yang andal dan aplikasi mobile yang fungsional. Berpengalaman melalui magang sebagai Backend Developer serta berbagai proyek akademik, dengan teknologi seperti Laravel, PostgreSQL, REST API, dan Flutter. Tertarik pada otomasi alur kerja, mulai dari pemrosesan dokumen dengan OCR hingga integrasi machine learning. Saat ini terbuka untuk peluang sebagai Backend Developer, Fullstack Developer, atau Flutter Developer tingkat junior.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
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

        {/* Soft Skills Card */}
        <div className="about-item rounded-2xl border border-gray-200 dark:border-[#1f2937] bg-white dark:bg-[#111318] p-6 space-y-4">
          <h2 className="text-xs font-bold text-gray-400 dark:text-[#9ca3af] uppercase tracking-wider">
            Soft Skills
          </h2>
          <div className="flex flex-wrap gap-2">
            {softSkills.map((skill) => (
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

      {/* Pendidikan Section */}
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-[#f5f5f5] tracking-tight">
            Pendidikan
          </h2>
          <p className="text-sm text-gray-500 dark:text-[#9ca3af] mt-1">
            Riwayat pendidikan formal.
          </p>
        </div>

        <div className="relative border-l-2 border-blue-500/30 ml-3 sm:ml-4 space-y-6">
          {education.map((item) => (
            <div key={item.title} className="about-item relative pl-6 sm:pl-7 group">
              {/* Bullet */}
              <div className="absolute -left-[7px] top-2 w-3 h-3 rounded-full bg-blue-600 ring-4 ring-white dark:ring-[#0a0a0a] group-hover:scale-125 transition-transform" />

              <div className="rounded-2xl border border-gray-200 dark:border-[#1f2937] bg-white dark:bg-[#111318] p-5 sm:p-6 hover:-translate-y-1 hover:shadow-lg hover:border-blue-500/40 transition-all duration-200">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-[#f5f5f5]">
                    {item.title}
                  </h3>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                    <FaCalendarAlt className="text-[10px]" />
                    {item.badge}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-xs font-medium text-gray-500 dark:text-[#9ca3af] mb-3">
                  {item.logo ? (
                    <div className="w-14 h-14 shrink-0 rounded-xl border border-gray-200 dark:border-[#1f2937] bg-white dark:bg-gray-800 p-1.5 flex items-center justify-center">
                      <img
                        src={item.logo}
                        alt={item.institution}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  ) : (
                    <FaGraduationCap className="text-blue-500" />
                  )}
                  <span>{item.institution}</span>
                </div>

                <p className="text-xs sm:text-sm text-gray-600 dark:text-[#9ca3af] leading-relaxed">
                  {item.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pengalaman Magang Section */}
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-[#f5f5f5] tracking-tight">
            Pengalaman Magang
          </h2>
          <p className="text-sm text-gray-500 dark:text-[#9ca3af] mt-1">
            Pengalaman kerja profesional di bidang pengembangan perangkat lunak.
          </p>
        </div>

        <div className="relative border-l-2 border-blue-500/30 ml-3 sm:ml-4 space-y-6">
          {internships.map((item) => (
            <div key={item.id} className="about-item relative pl-6 sm:pl-7 group">
              {/* Bullet */}
              <div className="absolute -left-[7px] top-2 w-3 h-3 rounded-full bg-blue-600 ring-4 ring-white dark:ring-[#0a0a0a] group-hover:scale-125 transition-transform" />

              <div className="rounded-2xl border border-gray-200 dark:border-[#1f2937] bg-white dark:bg-[#111318] p-5 sm:p-6 hover:-translate-y-1 hover:shadow-lg hover:border-blue-500/40 transition-all duration-200">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-[#f5f5f5]">
                    {item.role}
                  </h3>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                    <FaCalendarAlt className="text-[10px]" />
                    {item.period}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-xs font-medium text-gray-500 dark:text-[#9ca3af] mb-3">
                  {item.logo ? (
                    <div className="w-14 h-14 shrink-0 rounded-xl border border-gray-200 dark:border-[#1f2937] bg-white dark:bg-gray-800 p-1.5 flex items-center justify-center">
                      <img
                        src={item.logo}
                        alt={item.company}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  ) : (
                    <FaBriefcase className="text-blue-500" />
                  )}
                  <span>{item.company}</span>
                </div>

                <p className="text-xs sm:text-sm text-gray-600 dark:text-[#9ca3af] leading-relaxed mb-4 whitespace-pre-line">
                  {item.description}
                </p>

                {item.tags && item.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-gray-100 dark:border-[#1f2937]">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-semibold bg-gray-100 dark:bg-[#161922] text-gray-600 dark:text-[#9ca3af] px-2.5 py-0.5 rounded-md border border-gray-200/60 dark:border-[#1f2937]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
