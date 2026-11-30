import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';

import { initContactAnimations } from '../utils/contactAnimations';
import setupImg from '../assets/rendi.jpeg';

const Contact = () => {
  const contactRef = useRef(null);

  useGSAP(
    () => {
      const ctx = initContactAnimations(contactRef);
      return () => ctx.revert();
    },
    { scope: contactRef },
  );

  const emailHref = `https://mail.google.com/mail/?view=cm&to=rendiripaldi225@gmail.com&su=${encodeURIComponent(
    'Hello Rendi — I would like to connect'
  )}&body=${encodeURIComponent(
    'Hello Rendi,\n\nI came across your portfolio and would like to connect regarding [an opportunity / collaboration / question].\n\nBest regards,\n[Your name]'
  )}`;

  return (
    <div ref={contactRef} className="space-y-8">
      {/* Page Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
            <FaEnvelope className="text-xl" />
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-[#f5f5f5] tracking-tight">
            Contact
          </h1>
        </div>
        <p className="text-sm md:text-base text-gray-500 dark:text-[#9ca3af]">
          Punya pertanyaan, peluang kerja sama, atau sekadar ingin menyapa? Hubungi saya.
        </p>
      </div>

      {/* Main Contact Card */}
      <div className="rounded-2xl border border-gray-200 dark:border-[#1f2937] bg-white dark:bg-[#111318] p-6 sm:p-10 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-200">
        <div className="flex flex-col md:flex-row items-center gap-10">
          {/* Photo */}
          <div className="contact-image-container w-36 h-36 sm:w-48 sm:h-48 rounded-2xl overflow-hidden flex-shrink-0 ring-2 ring-gray-200 dark:ring-[#1f2937] shadow-lg">
            <img
              src={setupImg}
              alt="Rendi Ripaldi"
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
            />
          </div>

          {/* Details */}
          <div className="space-y-6 text-center md:text-left flex-1">
            <div className="contact-text space-y-1">
              <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
                Let&apos;s Connect
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-[#f5f5f5]">
                Find <span className="text-blue-600 dark:text-blue-400">Me</span>
              </h2>
            </div>

            <p className="contact-text text-sm sm:text-base text-gray-600 dark:text-[#9ca3af] leading-relaxed">
              Punya pertanyaan, ingin berkolaborasi, atau sekadar menyapa? Kirim pesan langsung melalui email atau media sosial di bawah.
            </p>

            <div className="contact-text pt-2">
              <a
                href={emailHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-base sm:text-xl font-bold text-gray-900 dark:text-[#f5f5f5] hover:text-blue-600 dark:hover:text-blue-400 border-b-2 border-blue-500 pb-1 break-all transition-colors"
              >
                rendiripaldi225@gmail.com
              </a>
            </div>

            {/* Social Media Buttons */}
            <div className="contact-text flex items-center justify-center md:justify-start gap-3 pt-2">
              <a
                href="https://github.com/RendiSkuy"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-xl bg-gray-100 dark:bg-[#161922] border border-gray-200 dark:border-[#1f2937] flex items-center justify-center text-gray-700 dark:text-[#f5f5f5] hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 transition-all shadow-sm"
                aria-label="GitHub Profile"
              >
                <FaGithub className="text-xl" />
              </a>

              <a
                href="https://www.linkedin.com/in/rendi-ripaldi"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-xl bg-gray-100 dark:bg-[#161922] border border-gray-200 dark:border-[#1f2937] flex items-center justify-center text-gray-700 dark:text-[#f5f5f5] hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 transition-all shadow-sm"
                aria-label="LinkedIn Profile"
              >
                <FaLinkedin className="text-xl" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
