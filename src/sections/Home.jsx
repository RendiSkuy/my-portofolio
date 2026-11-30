import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import Typewriter from 'typewriter-effect';
import {
  FaFolder,
  FaUser,
  FaThLarge,
  FaArrowRight,
  FaServer,
  FaMicrosoft,
} from 'react-icons/fa';
import {
  SiNodedotjs,
  SiExpress,
  SiLaravel,
  SiFlutter,
  SiDart,
  SiFirebase,
  SiPostgresql,
  SiMysql,
  SiPrisma,
  SiGithub,
  SiPostman,
  SiN8N,
  SiJavascript,
  SiTypescript,
  SiPython,
  SiPhp,
  SiGraphql,
  SiGo,
  SiLinux,
  SiUbuntu,
  SiDebian,
  SiDocker,
  SiProxmox,
  SiMongodb,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';

import { initHomeAnimations } from '../utils/homeAnimations';

const skillsList = [
  { name: 'Node.js', icon: <SiNodedotjs className="text-[#339933]" /> },
  { name: 'Express.js', icon: <SiExpress className="text-gray-800 dark:text-gray-200" /> },
  { name: 'Laravel', icon: <SiLaravel className="text-[#FF2D20]" /> },
  { name: 'REST API', icon: <FaServer className="text-blue-500" /> },
  { name: 'Go', icon: <SiGo className="text-[#00ADD8]" /> },
  { name: 'Flutter', icon: <SiFlutter className="text-[#02569B]" /> },
  { name: 'Dart', icon: <SiDart className="text-[#0175C2]" /> },
  { name: 'Firebase', icon: <SiFirebase className="text-[#FFCA28]" /> },
  { name: 'PostgreSQL', icon: <SiPostgresql className="text-[#4169E1]" /> },
  { name: 'MySQL', icon: <SiMysql className="text-[#4479A1]" /> },
  { name: 'MongoDB', icon: <SiMongodb className="text-[#47A248]" /> },
  { name: 'Prisma ORM', icon: <SiPrisma className="text-gray-800 dark:text-gray-200" /> },
  { name: 'Git & GitHub', icon: <SiGithub className="text-gray-900 dark:text-white" /> },
  { name: 'Postman', icon: <SiPostman className="text-[#FF6C37]" /> },
  { name: 'n8n', icon: <SiN8N className="text-[#FF6D5B]" /> },
  { name: 'VS Code', icon: <VscVscode className="text-[#007ACC]" /> },
  { name: 'Linux', icon: <SiLinux className="text-[#FCC624]" /> },
  { name: 'Ubuntu', icon: <SiUbuntu className="text-[#E95420]" /> },
  { name: 'Debian', icon: <SiDebian className="text-[#A80030]" /> },
  { name: 'Docker', icon: <SiDocker className="text-[#2496ED]" /> },
  { name: 'Proxmox', icon: <SiProxmox className="text-[#E57000]" /> },
];

const languagesAndDatabases = [
  { name: 'Dart', icon: <SiDart className="text-[#0175C2]" /> },
  { name: 'JavaScript', icon: <SiJavascript className="text-[#F7DF1E]" /> },
  { name: 'TypeScript', icon: <SiTypescript className="text-[#3178C6]" /> },
  { name: 'Python', icon: <SiPython className="text-[#3776AB]" /> },
  { name: 'Go', icon: <SiGo className="text-[#00ADD8]" /> },
  { name: 'PHP', icon: <SiPhp className="text-[#777BB4]" /> },
  { name: 'MySQL', icon: <SiMysql className="text-[#4479A1]" /> },
  { name: 'PostgreSQL', icon: <SiPostgresql className="text-[#4169E1]" /> },
  { name: 'MongoDB', icon: <SiMongodb className="text-[#47A248]" /> },
  { name: 'Firebase Firestore', icon: <SiFirebase className="text-[#FFCA28]" /> },
];

const frameworksAndTools = [
  { name: 'Flutter', icon: <SiFlutter className="text-[#02569B]" /> },
  { name: 'Node.js', icon: <SiNodedotjs className="text-[#339933]" /> },
  { name: 'Express.js', icon: <SiExpress className="text-gray-800 dark:text-gray-200" /> },
  { name: 'Laravel', icon: <SiLaravel className="text-[#FF2D20]" /> },
  { name: 'REST API', icon: <FaServer className="text-blue-500" /> },
  { name: 'GraphQL', icon: <SiGraphql className="text-[#E10098]" /> },
  { name: 'Prisma ORM', icon: <SiPrisma className="text-gray-800 dark:text-gray-200" /> },
  { name: 'Git / GitHub', icon: <SiGithub className="text-gray-900 dark:text-white" /> },
  { name: 'n8n', icon: <SiN8N className="text-[#FF6D5B]" /> },
  { name: 'Postman', icon: <SiPostman className="text-[#FF6C37]" /> },
  { name: 'MS Office', icon: <FaMicrosoft className="text-[#D83B01]" /> },
  { name: 'Linux', icon: <SiLinux className="text-[#FCC624]" /> },
  { name: 'Ubuntu', icon: <SiUbuntu className="text-[#E95420]" /> },
  { name: 'Debian', icon: <SiDebian className="text-[#A80030]" /> },
  { name: 'Docker', icon: <SiDocker className="text-[#2496ED]" /> },
  { name: 'Proxmox', icon: <SiProxmox className="text-[#E57000]" /> },
];

const techGroups = [
  { title: 'Languages & Databases', items: languagesAndDatabases },
  { title: 'Frameworks & Tools', items: frameworksAndTools },
];

const journeyCards = [
  {
    to: '/projects',
    icon: <FaFolder className="text-blue-500 text-2xl" />,
    title: 'Projects',
    description: 'Lihat berbagai proyek aplikasi mobile, sistem informasi, dan backend yang telah saya kembangkan.',
  },
  {
    to: '/about',
    icon: <FaUser className="text-emerald-500 text-2xl" />,
    title: 'About Me',
    description: 'Perjalanan di dunia teknologi, latar belakang pendidikan, dan kompetensi profesional saya.',
  },
  {
    to: '/dashboard',
    icon: <FaThLarge className="text-purple-500 text-2xl" />,
    title: 'Dashboard & Skills',
    description: 'Rangkuman menyeluruh keahlian teknis dan linimasa pengalaman kerja serta proyek.',
  },
];

const Home = () => {
  const homeRef = useRef(null);

  useGSAP(
    () => {
      const ctx = initHomeAnimations(homeRef);
      return () => ctx.revert();
    },
    { scope: homeRef },
  );

  return (
    <div ref={homeRef} className="space-y-16">
      {/* ===== HERO SECTION ===== */}
      <section className="pt-4 md:pt-8">
        <span className="home-anim inline-block text-xs md:text-sm font-semibold tracking-wider text-blue-600 dark:text-blue-400 uppercase mb-3">
          Hi, I&apos;m
        </span>

        <h1 className="home-anim text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-[#f5f5f5] tracking-tight leading-tight mb-3">
          Rendi Ripaldi
        </h1>

        {/* Typewriter role */}
        <div className="home-anim text-2xl sm:text-3xl font-bold text-blue-600 dark:text-blue-400 mb-6 h-10">
          <Typewriter
            options={{
              strings: [
                'Backend Developer',
                'Fullstack Developer',
                'Flutter Developer',
              ],
              autoStart: true,
              loop: true,
              delay: 75,
              deleteSpeed: 50,
            }}
          />
        </div>

        {/* Bio */}
        <p className="home-anim text-base sm:text-lg text-gray-600 dark:text-[#9ca3af] leading-relaxed max-w-2xl mb-8">
          Fresh graduate D3 Teknik Informatika (IPK 3,6/4,00) dengan pengalaman magang backend serta proyek aplikasi backend dan mobile.
        </p>

        {/* Action Buttons */}
        <div className="home-anim flex flex-wrap items-center gap-4">
          <Link
            to="/projects"
            className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 inline-flex items-center gap-2"
          >
            <span>View Projects</span>
            <FaArrowRight className="text-xs" />
          </Link>

          <Link
            to="/contact"
            className="px-6 py-3 rounded-xl border border-gray-300 dark:border-[#1f2937] bg-white dark:bg-[#111318] text-gray-800 dark:text-[#f5f5f5] hover:border-blue-500 font-semibold text-sm shadow-sm hover:shadow transition-all duration-200 hover:-translate-y-0.5"
          >
            Contact
          </Link>
        </div>
      </section>

      {/* ===== SKILLS SECTION ===== */}
      <section className="home-card">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-[#f5f5f5] tracking-tight">
              Skills
            </h2>
            <p className="text-sm text-gray-500 dark:text-[#9ca3af] mt-1">
              Teknologi dan tools yang sering saya gunakan dalam pengembangan perangkat lunak.
            </p>
          </div>
        </div>

        {/* 6 columns on desktop, 4 on mobile */}
        <div className="grid grid-cols-4 sm:grid-cols-6 gap-3 sm:gap-4">
          {skillsList.map((skill) => (
            <div
              key={skill.name}
              className="rounded-2xl border border-gray-200 dark:border-[#1f2937] bg-white dark:bg-[#111318] p-4 flex flex-col items-center justify-center gap-2 hover:-translate-y-1 hover:shadow-md hover:border-blue-500/40 transition-all duration-200 group relative"
              title={skill.name}
            >
              <div className="text-2xl sm:text-3xl transition-transform duration-300 group-hover:scale-110">
                {skill.icon}
              </div>
              <span className="text-[11px] sm:text-xs font-medium text-gray-600 dark:text-[#9ca3af] group-hover:text-blue-600 dark:group-hover:text-blue-400 text-center truncate w-full">
                {skill.name}
              </span>
            </div>
          ))}
        </div>

        {/* Tech Groups */}
        <div className="mt-4 space-y-4">
          {techGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl border border-gray-200 dark:border-[#1f2937] bg-white dark:bg-[#111318] p-6 space-y-4"
            >
              <h3 className="text-xs font-bold text-gray-400 dark:text-[#9ca3af] uppercase tracking-wider">
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {group.items.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-gray-200 dark:border-[#1f2937] bg-gray-50 dark:bg-[#161922] text-xs font-semibold text-gray-700 dark:text-[#f5f5f5] hover:border-blue-500 transition-colors"
                  >
                    <span className="text-base">{item.icon}</span>
                    <span>{item.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== JOURNEY SECTION ===== */}
      <section className="home-card space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-[#f5f5f5] tracking-tight">
            Journey
          </h2>
          <p className="text-sm text-gray-500 dark:text-[#9ca3af] mt-1">
            Jelajahi halaman profil, karya proyek, dan rangkuman keahlian saya.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {journeyCards.map((card) => (
            <Link
              key={card.title}
              to={card.to}
              className="rounded-2xl border border-gray-200 dark:border-[#1f2937] bg-white dark:bg-[#111318] p-6 flex flex-col justify-between hover:-translate-y-1 hover:shadow-lg hover:border-blue-500/40 transition-all duration-200 group"
            >
              <div>
                <div className="p-3 rounded-xl bg-gray-100 dark:bg-[#161922] w-fit mb-4 group-hover:scale-110 transition-transform">
                  {card.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-[#f5f5f5] group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mb-2">
                  {card.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-[#9ca3af] leading-relaxed">
                  {card.description}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 group-hover:translate-x-1 transition-transform">
                <span>Pelajari lebih lanjut</span>
                <FaArrowRight className="text-[10px]" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
