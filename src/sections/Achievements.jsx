import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import {
  FaAward,
  FaBuilding,
  FaCalendarAlt,
  FaCertificate,
  FaHashtag,
  FaSearch,
  FaTimes,
} from 'react-icons/fa';
import achievements from '../data/achievements';

const Achievements = () => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [activeItem, setActiveItem] = useState(null);
  const achRef = useRef(null);

  const categories = useMemo(
    () => ['All', ...new Set(achievements.map((item) => item.category).filter(Boolean))],
    [],
  );

  const filteredAchievements = useMemo(() => {
    const query = search.trim().toLowerCase();
    return achievements.filter((item) => {
      const matchesCategory = category === 'All' || item.category === category;
      const matchesSearch =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.issuer.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [search, category]);

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReducedMotion) return;

      gsap.from('.ach-anim', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
      });
    },
    { scope: achRef },
  );

  // Lock body scroll and handle Escape while the modal is open.
  useEffect(() => {
    if (!activeItem) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setActiveItem(null);
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeItem]);

  return (
    <div ref={achRef} className="space-y-8">
      {/* Page Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
            <FaAward className="text-xl" />
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-[#f5f5f5] tracking-tight">
            Achievements
          </h1>
        </div>
        <p className="text-sm md:text-base text-gray-500 dark:text-[#9ca3af]">
          Daftar sertifikasi kompetensi, pencapaian akademik, dan penghargaan resmi.
        </p>
      </div>

      {/* Filters */}
      <div className="ach-anim flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="relative flex-1">
          <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 dark:text-[#6b7280] pointer-events-none" />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Cari judul atau penerbit..."
            aria-label="Cari sertifikat berdasarkan judul atau penerbit"
            className="w-full pl-9 pr-3 py-2.5 rounded-xl text-sm border border-gray-200 dark:border-[#1f2937] bg-white dark:bg-[#111318] text-gray-900 dark:text-[#f5f5f5] placeholder:text-gray-400 dark:placeholder:text-[#6b7280] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 transition"
          />
        </div>

        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          aria-label="Filter kategori sertifikat"
          className="px-3 py-2.5 rounded-xl text-sm border border-gray-200 dark:border-[#1f2937] bg-white dark:bg-[#111318] text-gray-900 dark:text-[#f5f5f5] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 transition"
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <span className="text-sm font-semibold text-gray-600 dark:text-[#9ca3af] whitespace-nowrap sm:px-1">
          Total: {filteredAchievements.length}
        </span>
      </div>

      {/* Grid */}
      {filteredAchievements.length === 0 ? (
        <p className="ach-anim text-sm text-gray-500 dark:text-[#9ca3af] text-center py-12">
          Tidak ada sertifikat yang cocok.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAchievements.map((item) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setActiveItem(item)}
              aria-label={`Lihat detail sertifikat ${item.title}`}
              className="ach-anim group flex flex-col text-left rounded-2xl border border-gray-200 dark:border-[#1f2937] bg-white dark:bg-[#111318] overflow-hidden hover:-translate-y-1 hover:shadow-lg hover:border-blue-500/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#0a0a0a] transition-all duration-200"
            >
              <div className="aspect-[4/3] w-full bg-gray-100 dark:bg-[#161922] overflow-hidden">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={`Preview sertifikat ${item.title}`}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-blue-500/70">
                    <FaCertificate className="text-5xl group-hover:scale-110 transition-transform duration-300" />
                  </div>
                )}
              </div>

              <div className="flex flex-col flex-1 gap-2 p-4">
                <span className="inline-flex w-fit items-center gap-1.5 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                  <FaCalendarAlt className="text-[10px]" />
                  {item.date}
                </span>

                <h2 className="text-base font-bold text-gray-900 dark:text-[#f5f5f5] leading-snug line-clamp-2">
                  {item.title}
                </h2>

                <p className="text-xs sm:text-sm text-gray-500 dark:text-[#9ca3af] leading-relaxed">
                  {item.issuer}
                </p>

                {item.tags?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-auto pt-1">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-gray-100 dark:bg-[#161922] text-gray-600 dark:text-[#9ca3af]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="achievement-modal-title"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[90vh] flex flex-col bg-white dark:bg-[#111318] border border-gray-200 dark:border-[#1f2937] rounded-2xl shadow-2xl overflow-hidden"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-end p-3 border-b border-gray-100 dark:border-[#1f2937]">
              <button
                type="button"
                autoFocus
                onClick={() => setActiveItem(null)}
                aria-label="Tutup detail sertifikat"
                className="p-2 rounded-lg text-gray-500 dark:text-[#9ca3af] hover:bg-gray-100 dark:hover:bg-[#161922] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 transition"
              >
                <FaTimes />
              </button>
            </div>

            <div className="overflow-y-auto p-4">
              <div className="flex items-center justify-center rounded-xl bg-gray-100 dark:bg-[#161922] overflow-hidden">
                <img
                  src={activeItem.image}
                  alt={`Sertifikat ${activeItem.title}`}
                  className="max-h-[80vh] w-auto max-w-full object-contain"
                />
              </div>

              <div className="mt-4 space-y-2">
                <h3
                  id="achievement-modal-title"
                  className="text-lg font-bold text-gray-900 dark:text-[#f5f5f5] leading-snug"
                >
                  {activeItem.title}
                </h3>

                <p className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-[#9ca3af]">
                  <FaBuilding className="text-blue-500 shrink-0" />
                  <span>{activeItem.issuer}</span>
                </p>

                <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-500 dark:text-[#9ca3af]">
                  <span className="inline-flex items-center gap-2">
                    <FaCalendarAlt className="text-blue-500 shrink-0" />
                    {activeItem.date}
                  </span>

                  {activeItem.certificateNumber && activeItem.certificateNumber !== 'TODO' && (
                    <span className="inline-flex items-center gap-2">
                      <FaHashtag className="text-blue-500 shrink-0" />
                      {activeItem.certificateNumber}
                    </span>
                  )}
                </div>

                {activeItem.tags?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {activeItem.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-gray-100 dark:bg-[#161922] text-gray-600 dark:text-[#9ca3af]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Achievements;
