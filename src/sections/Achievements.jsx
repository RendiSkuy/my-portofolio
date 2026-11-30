import React, { useState, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import {
  FaCertificate,
  FaExternalLinkAlt,
  FaCalendarAlt,
  FaTimes,
  FaAward,
} from 'react-icons/fa';
import achievements from '../data/achievements';

const Achievements = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const achRef = useRef(null);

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

      {/* Grid of Achievements: 1 col mobile, 2 cols desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {achievements.map((item, index) => (
          <div
            key={index}
            className="ach-anim rounded-2xl border border-gray-200 dark:border-[#1f2937] bg-white dark:bg-[#111318] p-5 flex flex-col justify-between hover:-translate-y-1 hover:shadow-lg hover:border-blue-500/40 transition-all duration-200 group"
          >
            <div>
              {/* Media Preview */}
              <div className="w-full h-44 rounded-xl bg-gray-100 dark:bg-[#161922] flex items-center justify-center overflow-hidden relative mb-4">
                {item.image ? (
                  <button
                    type="button"
                    onClick={() => setSelectedImage({ src: item.image, title: item.title })}
                    className="w-full h-full cursor-zoom-in"
                    aria-label={`Lihat gambar sertifikat ${item.title}`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-contain p-3 group-hover:scale-105 transition-transform duration-500 grayscale group-hover:grayscale-0"
                    />
                  </button>
                ) : (
                  <div className="flex flex-col items-center justify-center text-blue-500/70 group-hover:scale-110 transition-transform duration-300">
                    <FaCertificate className="text-5xl" />
                  </div>
                )}
              </div>

              {/* Year & Link */}
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                  <FaCalendarAlt className="text-[10px]" />
                  {item.year}
                </span>

                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1"
                  >
                    <span>Verifikasi</span>
                    <FaExternalLinkAlt className="text-[10px]" />
                  </a>
                )}
              </div>

              <h2 className="text-base sm:text-lg font-bold text-gray-900 dark:text-[#f5f5f5] mb-2 leading-snug">
                {item.title}
              </h2>

              <p className="text-xs sm:text-sm text-gray-600 dark:text-[#9ca3af] leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Zoom Preview */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white dark:bg-[#111318] border border-gray-200 dark:border-[#1f2937] rounded-2xl p-4 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-gray-100 dark:border-[#1f2937]">
              <h3 className="text-sm sm:text-base font-semibold text-gray-900 dark:text-[#f5f5f5] truncate">
                {selectedImage.title}
              </h3>
              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-[#161922] transition"
                aria-label="Tutup preview"
              >
                <FaTimes />
              </button>
            </div>
            <div className="max-h-[75vh] flex items-center justify-center overflow-auto">
              <img
                src={selectedImage.src}
                alt={selectedImage.title}
                className="max-h-[70vh] w-auto object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Achievements;
