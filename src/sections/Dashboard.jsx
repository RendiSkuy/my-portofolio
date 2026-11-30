import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import {
  FaServer,
  FaMobileAlt,
  FaDatabase,
  FaTools,
  FaBriefcase,
  FaCalendarAlt,
  FaThLarge,
} from 'react-icons/fa';
import skills from '../data/skills';
import experience from '../data/experience';

const categoryIcons = {
  Backend: <FaServer className="text-blue-500" />,
  Mobile: <FaMobileAlt className="text-emerald-500" />,
  Database: <FaDatabase className="text-purple-500" />,
  Tools: <FaTools className="text-amber-500" />,
};

const Dashboard = () => {
  const dashRef = useRef(null);

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReducedMotion) return;

      gsap.from('.dash-anim', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
      });
    },
    { scope: dashRef },
  );

  return (
    <div ref={dashRef} className="space-y-12">
      {/* Page Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
            <FaThLarge className="text-xl" />
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-[#f5f5f5] tracking-tight">
            Dashboard
          </h1>
        </div>
        <p className="text-sm md:text-base text-gray-500 dark:text-[#9ca3af]">
          Ringkasan keahlian teknis dan riwayat pengalaman kerja serta proyek.
        </p>
      </div>

      {/* Skills Summary by Category */}
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-[#f5f5f5] tracking-tight">
            Skills Summary
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-[#9ca3af] mt-1">
            Pengelompokan kompetensi berdasarkan ranah pengembangan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {skills.map((cat) => (
            <div
              key={cat.category}
              className="dash-anim rounded-2xl border border-gray-200 dark:border-[#1f2937] bg-white dark:bg-[#111318] p-5 sm:p-6 hover:-translate-y-1 hover:shadow-lg hover:border-blue-500/40 transition-all duration-200"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-lg p-2 rounded-xl bg-gray-100 dark:bg-[#161922]">
                  {categoryIcons[cat.category] || <FaTools className="text-blue-500" />}
                </span>
                <h3 className="text-base font-bold text-gray-900 dark:text-[#f5f5f5]">
                  {cat.category}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {cat.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-gray-100 dark:bg-[#161922] text-gray-700 dark:text-[#9ca3af] border border-gray-200/60 dark:border-[#1f2937] hover:border-blue-500 transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Timeline of Experience */}
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-[#f5f5f5] tracking-tight">
            Experience Timeline
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-[#9ca3af] mt-1">
            Jejak langkah profesional dan proyek utama yang pernah dikerjakan.
          </p>
        </div>

        <div className="relative border-l-2 border-blue-500/30 ml-3 sm:ml-4 space-y-6">
          {experience.map((item) => (
            <div key={item.id} className="dash-anim relative pl-6 sm:pl-7 group">
              {/* Bullet */}
              <div className="absolute -left-[7px] top-2 w-3 h-3 rounded-full bg-blue-600 ring-4 ring-white dark:ring-[#0a0a0a] group-hover:scale-125 transition-transform" />

              <div className="rounded-2xl border border-gray-200 dark:border-[#1f2937] bg-white dark:bg-[#111318] p-5 sm:p-6 hover:-translate-y-1 hover:shadow-lg hover:border-blue-500/40 transition-all duration-200">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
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
                    {item.tags.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] font-semibold bg-gray-100 dark:bg-[#161922] text-gray-600 dark:text-[#9ca3af] px-2.5 py-0.5 rounded-md border border-gray-200/60 dark:border-[#1f2937]"
                      >
                        {t}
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

export default Dashboard;
