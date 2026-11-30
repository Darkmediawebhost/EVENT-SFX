import React from 'react';
import { motion } from 'motion/react';
import { EVENTFX_INFO } from '../data/eventFxData';

export const SocialToggleWidget: React.FC = () => {
  const whatsappHref = `${EVENTFX_INFO.whatsappUrl}?text=${encodeURIComponent(
    'Hi Event FX by Sandesh SFX, I would like to inquire about special effects for my upcoming event.'
  )}`;

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-center gap-2.5">
      {/* Round Instagram Floating Button */}
      <motion.a
        href={EVENTFX_INFO.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Follow us on Instagram (${EVENTFX_INFO.instagram})`}
        title={`Instagram • ${EVENTFX_INFO.instagram}`}
        whileHover={{ scale: 1.08, y: -2 }}
        whileTap={{ scale: 0.94 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="group relative flex items-center justify-center rounded-full p-2 bg-[#dd2a7b]/12 transition-shadow"
      >
        <span className="w-12 h-12 sm:w-[54px] sm:h-[54px] rounded-full bg-[linear-gradient(225deg,#515bd4_0%,#8134af_26%,#dd2a7b_56%,#f58529_82%,#feda77_100%)] text-[#0d0e12] flex items-center justify-center shadow-[0_8px_24px_rgba(221,42,123,0.4)]">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-6 h-6 sm:w-[26px] sm:h-[26px]"
            aria-hidden="true"
          >
            <rect width="18" height="18" x="3" y="3" rx="5" ry="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
          </svg>
        </span>
      </motion.a>

      {/* Round WhatsApp Floating Button */}
      <motion.a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat on WhatsApp (${EVENTFX_INFO.phonePrimary})`}
        title={`WhatsApp • ${EVENTFX_INFO.phonePrimary}`}
        whileHover={{ scale: 1.08, y: -2 }}
        whileTap={{ scale: 0.94 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="group relative flex items-center justify-center rounded-full p-2 bg-[#25D366]/18 transition-shadow"
      >
        <span className="w-12 h-12 sm:w-[54px] sm:h-[54px] rounded-full bg-[#25D366] text-[#0d0e12] flex items-center justify-center shadow-[0_8px_24px_rgba(37,211,102,0.42)]">
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-6 h-6 sm:w-7 sm:h-7"
            aria-hidden="true"
          >
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.31 20.62C8.76 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM16.56 14.99C16.37 15.53 15.46 16.02 15.02 16.09C14.62 16.15 14.11 16.18 13.55 16C13.21 15.89 12.78 15.75 12.23 15.51C9.91 14.51 8.4 12.16 8.28 12C8.16 11.84 7.34 10.75 7.34 9.62C7.34 8.49 7.93 7.93 8.14 7.7C8.35 7.47 8.6 7.41 8.75 7.41C8.9 7.41 9.06 7.41 9.19 7.42C9.33 7.43 9.52 7.37 9.71 7.82C9.9 8.28 10.36 9.41 10.42 9.52C10.48 9.64 10.52 9.78 10.44 9.94C10.36 10.1 10.32 10.2 10.2 10.34C10.08 10.48 9.95 10.65 9.84 10.76C9.72 10.88 9.59 11.01 9.73 11.25C9.87 11.49 10.35 12.27 11.07 12.91C11.99 13.73 12.76 13.99 13 14.11C13.24 14.23 13.38 14.21 13.52 14.05C13.66 13.89 14.12 13.35 14.28 13.11C14.44 12.87 14.6 12.91 14.82 12.99C15.04 13.07 16.21 13.65 16.45 13.77C16.69 13.89 16.85 13.95 16.91 14.05C16.97 14.15 16.97 14.63 16.56 14.99Z" />
          </svg>
        </span>
      </motion.a>
    </div>
  );
};

