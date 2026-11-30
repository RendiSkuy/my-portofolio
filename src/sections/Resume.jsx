import React, { useState, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import {
  FaDownload,
  FaCompress,
  FaFilePdf,
  FaEye,
  FaShieldAlt,
  FaFileAlt,
} from 'react-icons/fa';
import { initResumeAnimations } from '../utils/resumeAnimations';

const CV_PATHS = {
  id: '/CV-Rendi-Ripaldi-indonesia.pdf',
  en: '/CV-Rendi-Ripaldi - English.pdf',
};

const Resume = () => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [cvLanguage, setCvLanguage] = useState('id');

  const currentCvPath = CV_PATHS[cvLanguage];
  const resumeRef = useRef(null);

  useGSAP(
    () => {
      const ctx = initResumeAnimations(resumeRef);
      return () => ctx.revert();
    },
    { scope: resumeRef },
  );

  return (
    <div ref={resumeRef} className="space-y-8">
      {/* Page Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
            <FaFileAlt className="text-xl" />
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-[#f5f5f5] tracking-tight">
            Curriculum Vitae
          </h1>
        </div>
        <p className="text-sm md:text-base text-gray-500 dark:text-[#9ca3af]">
          Dokumen CV resmi dalam Bahasa Indonesia dan English yang siap diunduh atau dipratinjau langsung.
        </p>
      </div>

      {/* Action Card: Language switch & Download button */}
      <div className="resume-btn rounded-2xl border border-gray-200 dark:border-[#1f2937] bg-white dark:bg-[#111318] p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Language Tabs */}
        <div className="flex bg-gray-100 dark:bg-[#161922] p-1 rounded-xl border border-gray-200/60 dark:border-[#1f2937]">
          <button
            type="button"
            onClick={() => setCvLanguage('id')}
            className={`px-5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
              cvLanguage === 'id'
                ? 'bg-white dark:bg-[#1f2937] text-blue-600 dark:text-blue-400 shadow-sm'
                : 'text-gray-500 dark:text-[#9ca3af] hover:text-gray-900 dark:hover:text-[#f5f5f5]'
            }`}
          >
            Indonesia
          </button>
          <button
            type="button"
            onClick={() => setCvLanguage('en')}
            className={`px-5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
              cvLanguage === 'en'
                ? 'bg-white dark:bg-[#1f2937] text-blue-600 dark:text-blue-400 shadow-sm'
                : 'text-gray-500 dark:text-[#9ca3af] hover:text-gray-900 dark:hover:text-[#f5f5f5]'
            }`}
          >
            English
          </button>
        </div>

        {/* Download Button */}
        <a
          href={currentCvPath}
          download={`CV-Rendi-Ripaldi-${cvLanguage.toUpperCase()}.pdf`}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all"
        >
          <FaDownload className="text-xs" />
          <span>Download CV ({cvLanguage === 'id' ? 'ID' : 'EN'})</span>
        </a>
      </div>

      {/* PDF Viewer Container */}
      <div
        className={`resume-viewer rounded-2xl border border-gray-200 dark:border-[#1f2937] bg-white dark:bg-[#111318] overflow-hidden transition-all duration-300 ${
          isFullscreen
            ? 'fixed inset-4 md:inset-8 z-[60] shadow-2xl'
            : 'relative z-10 shadow-sm'
        }`}
      >
        {/* Custom Header Bar */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-gray-100 dark:bg-[#161922] border-b border-gray-200 dark:border-[#1f2937]">
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-amber-400"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400"></div>
            </div>
            <div className="h-3 w-px bg-gray-300 dark:bg-gray-700 mx-1 hidden sm:block"></div>
            <div className="flex items-center gap-2">
              <FaFilePdf className="text-red-500 text-sm" />
              <span className="text-xs font-semibold text-gray-700 dark:text-[#f5f5f5] truncate max-w-xs sm:max-w-md">
                {currentCvPath.replace('/', '')}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={currentCvPath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
            >
              <FaEye className="text-xs" />
              <span>Full Tab</span>
            </a>

            {isFullscreen && (
              <button
                type="button"
                onClick={() => setIsFullscreen(false)}
                className="p-1.5 bg-gray-200 dark:bg-gray-800 hover:bg-red-500 hover:text-white text-gray-700 dark:text-gray-300 rounded-lg transition"
                aria-label="Tutup layar penuh"
              >
                <FaCompress className="text-xs" />
              </button>
            )}
          </div>
        </div>

        {/* Iframe Viewport */}
        <div className="bg-[#4b5563] relative">
          <iframe
            src={`${currentCvPath}#view=FitH&toolbar=0&navpanes=0&scrollbar=1`}
            title={`CV Rendi Ripaldi - ${cvLanguage === 'id' ? 'Indonesia' : 'English'}`}
            className={`w-full transition-all duration-300 ${
              isFullscreen ? 'h-[calc(100vh-8rem)]' : 'h-[500px] sm:h-[650px] md:h-[800px]'
            }`}
            style={{ border: 'none' }}
          />
        </div>
      </div>

      {/* Fullscreen Overlay */}
      {isFullscreen && (
        <div
          className="fixed inset-0 bg-black/80 z-[55] backdrop-blur-sm"
          onClick={() => setIsFullscreen(false)}
        />
      )}

      {/* Note */}
      <div className="resume-note text-center space-y-2 py-4">
        <div className="flex items-center justify-center gap-2 text-gray-400">
          <FaShieldAlt className="text-xs" />
          <span className="text-xs font-medium">Verified Document</span>
        </div>
        <p className="text-xs text-gray-500 dark:text-[#9ca3af] max-w-md mx-auto">
          Jika pratinjau tidak muncul di browser Anda, silakan unduh berkas secara langsung melalui tombol di atas.
        </p>
      </div>
    </div>
  );
};

export default Resume;
