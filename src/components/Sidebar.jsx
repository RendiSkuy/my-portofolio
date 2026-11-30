import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { navLinks } from '../config/navigation';
import avatarImg from '../assets/rendi.jpeg';
import {
  FaHome,
  FaUser,
  FaThLarge,
  FaAward,
  FaFolder,
  FaFileAlt,
  FaLink,
  FaCommentDots,
  FaEnvelope,
  FaSun,
  FaMoon,
  FaBars,
  FaTimes,
} from 'react-icons/fa';

const iconMap = {
  '/': FaHome,
  '/about': FaUser,
  '/dashboard': FaThLarge,
  '/achievements': FaAward,
  '/projects': FaFolder,
  '/resume': FaFileAlt,
  '/links': FaLink,
  '/guestbook': FaCommentDots,
  '/contact': FaEnvelope,
};

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();

  // Close mobile drawer on route change
  const [prevPathname, setPrevPathname] = useState(location.pathname);
  if (prevPathname !== location.pathname) {
    setPrevPathname(location.pathname);
    setIsOpen(false);
  }

  // Prevent background scrolling when mobile drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const navContent = (
    <div className="flex flex-col h-full justify-between p-6">
      {/* Top Section: Avatar, Name, Handle & Toggles */}
      <div className="flex flex-col items-center text-center">
        {/* Avatar */}
        <div className="relative mb-4 group">
          <div className="w-[120px] h-[120px] rounded-full overflow-hidden ring-2 ring-gray-200 dark:ring-[#1f2937] shadow-lg transition-transform duration-300 group-hover:scale-105">
            <img
              src={avatarImg}
              alt="Rendi Ripaldi"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Name & Handle */}
        <h1 className="text-xl font-bold text-gray-900 dark:text-[#f5f5f5] tracking-tight">
          Rendi Ripaldi
        </h1>
        <p className="text-sm text-gray-500 dark:text-[#9ca3af] mt-0.5 mb-5 font-mono">
          @RendiSkuy
        </p>

        {/* Theme Toggle Button (Pill shaped) */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 dark:border-[#1f2937] bg-gray-100/80 dark:bg-[#111318] text-xs font-semibold text-gray-700 dark:text-[#9ca3af] hover:text-blue-600 dark:hover:text-[#f5f5f5] hover:border-blue-500/50 transition-all shadow-sm"
          >
            {isDark ? (
              <>
                <FaMoon className="text-blue-400 text-sm" />
                <span>Dark Mode</span>
              </>
            ) : (
              <>
                <FaSun className="text-amber-500 text-sm" />
                <span>Light Mode</span>
              </>
            )}
          </button>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gray-200 dark:bg-[#1f2937] mb-6" />

        {/* Navigation Links */}
        <nav className="w-full flex flex-col gap-1">
          {navLinks.map((item) => {
            const isActive = location.pathname === item.to;
            const Icon = iconMap[item.to] || FaLink;

            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setIsOpen(false)}
                className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${
                  isActive
                    ? 'bg-blue-600/10 text-blue-600 dark:text-blue-400 dark:bg-blue-600/15 font-semibold'
                    : 'text-gray-600 dark:text-[#9ca3af] hover:bg-gray-100 dark:hover:bg-[#161922] hover:text-gray-900 dark:hover:text-[#f5f5f5]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`text-base transition-colors ${
                      isActive
                        ? 'text-blue-600 dark:text-blue-400'
                        : 'text-gray-400 dark:text-gray-500 group-hover:text-blue-500'
                    }`}
                  />
                  <span>{item.label}</span>
                </div>

                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400 shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer */}
      <div className="pt-6 border-t border-gray-200 dark:border-[#1f2937] text-center mt-6">
        <p className="text-xs text-gray-400 dark:text-gray-500">
          &copy; 2026 RendiSkuy. All rights reserved.
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* ===== MOBILE TOP BAR (< md) ===== */}
      <header className="md:hidden fixed top-0 left-0 right-0 h-16 bg-white/90 dark:bg-[#0f0f10]/90 backdrop-blur-md border-b border-gray-200 dark:border-[#1f2937] z-50 flex items-center justify-between px-5">
        <Link
          to="/"
          className="text-lg font-bold text-gray-900 dark:text-[#f5f5f5] hover:text-blue-600 transition tracking-tight"
        >
          RendiSkuy.
        </Link>

        <div className="flex items-center gap-2">
          {/* Quick theme toggle on mobile top bar */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-xl text-gray-600 dark:text-[#9ca3af] hover:bg-gray-100 dark:hover:bg-[#161922] transition"
          >
            {isDark ? <FaMoon className="text-blue-400 text-sm" /> : <FaSun className="text-amber-500 text-sm" />}
          </button>

          {/* Hamburger button */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Tutup menu' : 'Buka menu'}
            className="p-2 rounded-xl text-gray-700 dark:text-[#f5f5f5] hover:bg-gray-100 dark:hover:bg-[#161922] transition"
          >
            {isOpen ? <FaTimes className="text-lg" /> : <FaBars className="text-lg" />}
          </button>
        </div>
      </header>

      {/* ===== MOBILE OVERLAY ===== */}
      <div
        onClick={() => setIsOpen(false)}
        className={`md:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* ===== MOBILE SLIDE-IN DRAWER ===== */}
      <aside
        className={`md:hidden fixed top-0 right-0 h-full w-[280px] bg-white dark:bg-[#0f0f10] border-l border-gray-200 dark:border-[#1f2937] shadow-2xl z-50 overflow-y-auto transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex justify-end p-4">
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Tutup menu"
            className="p-2 rounded-xl text-gray-500 hover:bg-gray-100 dark:hover:bg-[#161922] transition"
          >
            <FaTimes className="text-lg" />
          </button>
        </div>
        {navContent}
      </aside>

      {/* ===== DESKTOP FIXED SIDEBAR (>= md) ===== */}
      <aside className="hidden md:flex fixed top-0 left-0 h-screen w-[280px] bg-white dark:bg-[#0f0f10] border-r border-gray-200 dark:border-[#1f2937] z-40 overflow-y-auto flex-col">
        {navContent}
      </aside>
    </>
  );
};

export default Sidebar;
