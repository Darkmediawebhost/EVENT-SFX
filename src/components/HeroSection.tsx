import React from 'react';
import { motion } from 'motion/react';
import { PyroShaderCanvas } from './PyroShaderCanvas';

interface HeroSectionProps {
  onExploreServices: () => void;
  onOpenReel: () => void;
}

const HUD_METRICS = [
  { value: '5+', suffix: 'YRS', label: ' Experience', accent: true },
  { value: '1,500+', label: 'Concerts & Grand Weddings', accent: false },
  { value: '20+', label: 'Celebrity & Band Acts', accent: true },
  { value: '100%', label: 'Safety-First Pyro Crew', accent: false },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreServices,
  onOpenReel,
}) => {
  return (
    <section
      id="hero-showcase"
      className="relative w-full min-h-[100svh] sm:min-h-[90vh] flex items-center justify-center -mt-20 overflow-hidden bg-surface-container-lowest"
    >
      <PyroShaderCanvas />

      {/* Deep Smoked Glass & Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-surface-container-lowest/70 to-surface-container-lowest/90 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(229,9,20,0.18)_0%,transparent_70%)] pointer-events-none" />

      {/* Hero Interior Stage */}
      <div className="relative z-10 w-full min-w-0 px-4 sm:px-gutter lg:px-margin pt-24 sm:pt-36 pb-8 sm:pb-space-2xl flex flex-col items-center text-center max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 px-3.5 sm:px-space-md py-1.5 rounded-full bg-surface-container/80 border border-white/[0.08] backdrop-blur-md shadow-[0_0_20px_rgba(229,9,20,0.25)] mb-5 sm:mb-space-lg max-w-full"
        >
          <span className="w-2 h-2 rounded-full bg-primary-container animate-ping shrink-0" />
          <span className="font-label-sm text-[10px] sm:text-[11px] uppercase text-primary-fixed tracking-wide sm:tracking-widest">
            EVENT SFX • 5+ YEARS • PAN-INDIA
          </span>
        </motion.div>

        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="font-label-lg text-[10px] sm:text-[13px] uppercase tracking-[0.12em] sm:tracking-[0.25em] text-primary-container mb-2 sm:mb-space-xs max-w-full text-balance leading-relaxed px-1"
        >
          CONCERT PYROTECHNICS, WEDDING SFX &amp; LASER DOMES
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-headline-xl text-[clamp(1.15rem,5.2vw,3.5rem)] uppercase tracking-tight text-on-surface w-full max-w-5xl leading-[1.08] sm:leading-[1.06] drop-shadow-2xl mb-3 sm:mb-space-lg text-balance"
        >
          TURNING CELEBRATIONS INTO{' '}
          <span className="text-primary">UNFORGETTABLE SPECTACLES</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="font-body-lg text-[13px] sm:text-lg leading-relaxed text-on-surface-variant max-w-3xl mb-5 sm:mb-space-xl px-0.5"
        >
          From Sparkular cold-pyro entrances, low-lying clouds, and flower showers to stadium
          flame shows, CO2 smoke jets, and 360° laser domes—engineered with music-synced
          precision across 5+ years of live shows.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center gap-3 sm:gap-space-md w-full sm:w-auto"
        >
          <button
            type="button"
            onClick={onExploreServices}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary-container hover:bg-secondary-container text-on-primary-container font-label-lg text-[11px] sm:text-sm uppercase tracking-wider px-4 sm:px-space-xl py-3.5 sm:py-4 rounded-lg shadow-[0_0_30px_rgba(229,9,20,0.65)] hover:shadow-[0_0_45px_rgba(229,9,20,0.9)] sm:hover:-translate-y-0.5 transition-all cursor-pointer text-center"
          >
            <span>Explore Effects Menu (01–12)</span>
            <span className="material-symbols-outlined text-lg">local_fire_department</span>
          </button>

          <button
            type="button"
            onClick={onOpenReel}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-surface-container-high/70 hover:bg-surface-container-highest/90 border border-white/10 hover:border-primary-container/50 text-on-surface font-label-lg text-[11px] sm:text-sm uppercase tracking-wider px-4 sm:px-space-lg py-3.5 sm:py-4 rounded-lg backdrop-blur-md transition-all group cursor-pointer text-center"
          >
            <span className="w-7 h-7 rounded-full bg-primary-container/20 group-hover:bg-primary-container flex items-center justify-center text-primary-fixed group-hover:text-on-primary-container transition-all">
              <span className="material-symbols-outlined text-base">play_arrow</span>
            </span>
            <span>Watch Live Showreel</span>
          </button>
        </motion.div>

        {/* Quick Telemetry HUD */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-space-md w-full mt-7 sm:mt-space-2xl pt-5 sm:pt-space-xl"
        >
          {HUD_METRICS.map((item) => (
            <motion.div
              key={item.label}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col items-center min-w-0 p-3 sm:p-space-md bg-surface-container-low/75 border border-white/[0.06] hover:border-primary-container/40 rounded-xl backdrop-blur-md transition-colors"
            >
              <span
                className={`font-headline-lg text-[clamp(1.15rem,5vw,2.5rem)] tracking-tight tabular-nums ${
                  item.accent ? 'text-primary' : 'text-on-surface'
                }`}
              >
                {item.value}
                {item.suffix && (
                  <span className="text-primary text-base sm:text-headline-sm ml-1">{item.suffix}</span>
                )}
              </span>
              <span className="font-label-sm text-[10px] sm:text-[11px] uppercase tracking-wide sm:tracking-wider text-on-surface-variant text-center mt-0.5 leading-tight text-balance">
                {item.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
