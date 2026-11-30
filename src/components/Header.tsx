import React, { useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { PageId } from '../data/eventFxData';

interface HeaderProps {
  activePage: PageId;
  onSelectPage: (page: PageId) => void;
}

const NAV_LINKS: { label: string; page: PageId }[] = [
  { label: 'Home', page: 'home' },
  { label: 'About Us', page: 'about' },
  { label: 'Menu', page: 'menu' },
  { label: 'Services', page: 'services' },
  { label: 'Our Works', page: 'works' },
  { label: 'Contact Us', page: 'contact' },
];

export const Header: React.FC<HeaderProps> = ({ activePage, onSelectPage }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  const handleLinkClick = (page: PageId) => {
    setMobileMenuOpen(false);
    onSelectPage(page);
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-surface-container-lowest/90 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_4px_24px_rgba(0,0,0,0.6)]">
      <div className="h-20 w-full px-gutter lg:px-margin flex items-center justify-between gap-4">
        <div className="flex items-center gap-space-lg">
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="flex items-center group focus-visible:outline-2 focus-visible:outline-primary-container focus-visible:outline-offset-4 rounded cursor-pointer"
          >
            {!logoError ? (
              <img
                src="/assets/aistudio/Event_SFX_39bb422a.png"
                alt="Event FX — Event Special Effects by Sandesh SFX"
                onError={() => setLogoError(true)}
                className="h-9 sm:h-10 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
              />
            ) : (
              <div className="flex flex-col text-left">
                <span className="font-headline-sm text-headline-sm uppercase tracking-wider text-on-surface leading-none">
                  EVENT <span className="text-primary-container">FX</span>
                </span>
                <span className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant leading-tight">
                  BY SANDESH SFX
                </span>
              </div>
            )}
          </button>
        </div>

        <nav className="hidden lg:flex items-center gap-5 xl:gap-space-lg" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activePage === link.page;
            return (
              <button
                key={link.page}
                type="button"
                onClick={() => handleLinkClick(link.page)}
                className={`relative font-label-lg text-label-lg uppercase tracking-wider transition-colors py-2 whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'text-white font-bold'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-primary-container shadow-[0_0_12px_rgba(229,9,20,0.85)]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-space-md shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className="hidden sm:inline-flex items-center gap-space-xs bg-primary-container hover:bg-secondary-container text-on-primary-container font-label-md text-label-md uppercase tracking-widest px-space-lg py-3 rounded-lg shadow-[0_0_20px_rgba(229,9,20,0.45)] hover:shadow-[0_0_30px_rgba(229,9,20,0.75)] transition-all whitespace-nowrap cursor-pointer"
          >
            <span>Book Event FX</span>
            <span className="material-symbols-outlined text-sm">bolt</span>
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden text-on-surface hover:text-primary transition-colors p-2 cursor-pointer"
          >
            <span className="material-symbols-outlined">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Scroll Progress Indicator */}
      <motion.div
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="h-[2px] w-full bg-gradient-to-r from-[#e50914] via-[#ff6b35] to-[#ffb4aa]"
      />

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="lg:hidden bg-surface-container-lowest/95 backdrop-blur-xl border-t border-white/10 px-gutter py-space-md flex flex-col gap-space-xs"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activePage === link.page;
              return (
                <button
                  key={link.page}
                  type="button"
                  onClick={() => handleLinkClick(link.page)}
                  className={`w-full text-left py-2.5 px-space-sm rounded-lg font-label-lg text-label-lg uppercase tracking-wider transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-primary-container/15 text-primary font-bold'
                      : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="mt-space-xs w-full inline-flex items-center justify-center gap-space-xs bg-primary-container hover:bg-secondary-container text-on-primary-container font-label-md text-label-md uppercase tracking-widest px-space-lg py-3 rounded-lg cursor-pointer"
            >
              <span>Book Event FX</span>
              <span className="material-symbols-outlined text-sm">bolt</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
