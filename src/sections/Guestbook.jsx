import React, { useState, useEffect, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import {
  FaBookOpen,
  FaPaperPlane,
  FaUser,
  FaCommentDots,
  FaCheckCircle,
  FaExclamationCircle,
  FaClock,
} from 'react-icons/fa';
import { supabase } from '../lib/supabase';

const Guestbook = () => {
  const [entries, setEntries] = useState([]);
  const [loadingEntries, setLoadingEntries] = useState(true);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  const guestRef = useRef(null);
  const isConfigured = Boolean(supabase);

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReducedMotion) return;

      gsap.from('.guest-anim', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
      });
    },
    { scope: guestRef },
  );

  useEffect(() => {
    if (!isConfigured) {
      setLoadingEntries(false);
      return;
    }

    fetchApprovedEntries();
  }, [isConfigured]);

  const fetchApprovedEntries = async () => {
    setLoadingEntries(true);
    try {
      const { data, error } = await supabase
        .from('guestbook')
        .select('*')
        .eq('approved', true)
        .order('created_at', { ascending: false });

      if (error) {
        const fallback = await supabase
          .from('guestbook')
          .select('*')
          .eq('approved', true)
          .order('id', { ascending: false });

        if (fallback.error) throw fallback.error;
        setEntries(fallback.data || []);
      } else {
        setEntries(data || []);
      }
    } catch (err) {
      console.error('Error fetching guestbook entries:', err);
    } finally {
      setLoadingEntries(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMessage(null);
    setErrorMessage(null);

    if (!isConfigured) {
      setErrorMessage(
        'Konfigurasi Supabase belum lengkap. Tambahkan VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY pada environment.'
      );
      return;
    }

    const trimmedName = name.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setErrorMessage('Nama tidak boleh kosong.');
      return;
    }
    if (trimmedName.length > 50) {
      setErrorMessage('Nama maksimal 50 karakter.');
      return;
    }
    if (!trimmedMessage) {
      setErrorMessage('Pesan tidak boleh kosong.');
      return;
    }
    if (trimmedMessage.length > 500) {
      setErrorMessage('Pesan maksimal 500 karakter.');
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await supabase.from('guestbook').insert([
        {
          name: trimmedName,
          message: trimmedMessage,
          approved: false,
        },
      ]);

      if (error) throw error;

      setStatusMessage(
        'Terima kasih! Pesan Anda telah dikirim dan menunggu persetujuan moderator sebelum ditampilkan.'
      );
      setName('');
      setMessage('');
    } catch (err) {
      console.error('Error submitting guestbook message:', err);
      setErrorMessage(
        'Gagal mengirim pesan: ' + (err.message || 'Terjadi kesalahan sistem.')
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div ref={guestRef} className="space-y-8">
      {/* Page Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
            <FaCommentDots className="text-xl" />
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-[#f5f5f5] tracking-tight">
            Guestbook
          </h1>
        </div>
        <p className="text-sm md:text-base text-gray-500 dark:text-[#9ca3af]">
          Tinggalkan pesan, saran, atau sapaan untuk saya. Pesan yang disetujui akan tampil di bawah.
        </p>
      </div>

      {/* Warning if env vars are missing */}
      {!isConfigured && (
        <div className="guest-anim p-4 sm:p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3">
          <FaExclamationCircle className="text-amber-500 text-lg flex-shrink-0 mt-0.5" />
          <div>
            <h2 className="text-xs sm:text-sm font-bold text-amber-600 dark:text-amber-400">
              Fitur Guestbook Belum Terhubung
            </h2>
            <p className="text-xs text-gray-600 dark:text-[#9ca3af] mt-1">
              Kunci API Supabase (<code className="font-mono">VITE_SUPABASE_URL</code> &{' '}
              <code className="font-mono">VITE_SUPABASE_ANON_KEY</code>) belum ditemukan di file environment. Harap konfigurasikan file <code className="font-mono">.env</code> untuk mengaktifkan database guestbook.
            </p>
          </div>
        </div>
      )}

      {/* Form Card */}
      <div className="guest-anim rounded-2xl border border-gray-200 dark:border-[#1f2937] bg-white dark:bg-[#111318] p-5 sm:p-7 shadow-sm hover:-translate-y-1 hover:shadow-lg hover:border-blue-500/40 transition-all duration-200">
        <div className="flex items-center gap-3 mb-5">
          <div className="p-2 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
            <FaBookOpen className="text-base" />
          </div>
          <div>
            <h2 className="text-base font-bold text-gray-900 dark:text-[#f5f5f5]">
              Tulis Pesan
            </h2>
            <p className="text-xs text-gray-500 dark:text-[#9ca3af]">
              Bagikan kesan, feedback, atau sapaan Anda.
            </p>
          </div>
        </div>

        {statusMessage && (
          <div className="mb-5 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-start gap-2.5 text-emerald-700 dark:text-emerald-400 text-xs sm:text-sm">
            <FaCheckCircle className="text-emerald-500 text-base flex-shrink-0 mt-0.5" />
            <span>{statusMessage}</span>
          </div>
        )}

        {errorMessage && (
          <div className="mb-5 p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 flex items-start gap-2.5 text-red-700 dark:text-red-400 text-xs sm:text-sm">
            <FaExclamationCircle className="text-red-500 text-base flex-shrink-0 mt-0.5" />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label
                htmlFor="guestbook-name"
                className="text-xs font-semibold text-gray-700 dark:text-[#f5f5f5] flex items-center gap-1.5"
              >
                <FaUser className="text-[10px] text-blue-500" />
                <span>Nama Anda</span>
              </label>
              <span className="text-[10px] text-gray-400 dark:text-gray-500">
                {name.length}/50
              </span>
            </div>
            <input
              id="guestbook-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={50}
              required
              placeholder="Contoh: Budi Santoso"
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-[#1f2937] bg-gray-50 dark:bg-[#161922] text-gray-900 dark:text-[#f5f5f5] focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs sm:text-sm transition"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label
                htmlFor="guestbook-message"
                className="text-xs font-semibold text-gray-700 dark:text-[#f5f5f5] flex items-center gap-1.5"
              >
                <FaCommentDots className="text-[10px] text-blue-500" />
                <span>Pesan</span>
              </label>
              <span className="text-[10px] text-gray-400 dark:text-gray-500">
                {message.length}/500
              </span>
            </div>
            <textarea
              id="guestbook-message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              maxLength={500}
              rows={3}
              required
              placeholder="Tulis pesan atau komentar Anda di sini..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-[#1f2937] bg-gray-50 dark:bg-[#161922] text-gray-900 dark:text-[#f5f5f5] focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs sm:text-sm resize-none transition"
            />
          </div>

          <button
            type="submit"
            disabled={submitting || !isConfigured}
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-xs sm:text-sm text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow transition-all"
          >
            <FaPaperPlane className="text-[10px]" />
            <span>{submitting ? 'Mengirim...' : 'Kirim Pesan'}</span>
          </button>
        </form>
      </div>

      {/* Messages List Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900 dark:text-[#f5f5f5] tracking-tight">
            Pesan Komunitas
          </h2>
          <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-gray-100 dark:bg-[#161922] text-gray-600 dark:text-[#9ca3af] border border-gray-200/60 dark:border-[#1f2937]">
            {entries.length} Ditampilkan
          </span>
        </div>

        {loadingEntries ? (
          <div className="text-center py-10 text-gray-400">
            <div className="inline-block w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mb-2"></div>
            <p className="text-xs">Memuat pesan...</p>
          </div>
        ) : entries.length === 0 ? (
          <div className="rounded-2xl border border-gray-200 dark:border-[#1f2937] bg-white dark:bg-[#111318] p-8 text-center">
            <FaBookOpen className="text-3xl text-gray-300 dark:text-gray-600 mx-auto mb-2" />
            <p className="text-xs sm:text-sm font-medium text-gray-500 dark:text-[#9ca3af]">
              Belum ada pesan yang disetujui. Jadilah yang pertama mengisi guestbook!
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {entries.map((item) => (
              <div
                key={item.id}
                className="guest-anim rounded-2xl border border-gray-200 dark:border-[#1f2937] bg-white dark:bg-[#111318] p-4 sm:p-5 shadow-sm hover:-translate-y-0.5 hover:border-blue-500/40 transition-all duration-200"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-xs uppercase">
                      {item.name ? item.name.charAt(0) : 'U'}
                    </div>
                    <span className="font-bold text-xs sm:text-sm text-gray-900 dark:text-[#f5f5f5]">
                      {item.name}
                    </span>
                  </div>

                  {item.created_at && (
                    <span className="inline-flex items-center gap-1 text-[10px] text-gray-400 dark:text-gray-500">
                      <FaClock className="text-[9px]" />
                      {new Date(item.created_at).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-gray-600 dark:text-[#9ca3af] leading-relaxed whitespace-pre-line pl-9">
                  {item.message}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Guestbook;
