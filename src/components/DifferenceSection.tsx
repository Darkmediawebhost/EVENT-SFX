import React from 'react';
import { motion } from 'motion/react';
import { DIFFERENCE_PILLARS, PageId } from '../data/eventFxData';

interface DifferenceSectionProps {
  onNavigate?: (page: PageId) => void;
}

const COMPARISON_ROWS = [
  {
    feature: 'Indoor & Venue Safety',
    standard: 'Basic spark sticks or smoky outdoor pyro',
    eventFx: 'Certified smoke-free Sparkular, CO2 jets & dual E-stop shutoffs',
  },
  {
    feature: 'Cue Synchronization',
    standard: 'Manual button press with inconsistent lag',
    eventFx: 'DMX & music-synced triggering timed to the beat or varmala',
  },
  {
    feature: 'On-Site Execution',
    standard: 'Drop-off equipment without dedicated tech',
    eventFx: 'Trained Sandesh SFX crew handling setup, firing & wrap',
  },
  {
    feature: 'Track Record',
    standard: 'Unverified local gear rental',
    eventFx: '5+ years · 20+ celebrity & band acts, weddings & festivals',
  },
];

export const DifferenceSection: React.FC<DifferenceSectionProps> = ({ onNavigate }) => {
  return (
    <section
      id="the-difference"
      className="w-full px-gutter lg:px-margin py-space-2xl bg-surface text-on-surface scroll-mt-20"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md mb-space-xl"
      >
        <div className="space-y-2">
          <span className="font-label-md text-label-md uppercase tracking-[0.22em] text-primary">
            THE DIFFERENCE
          </span>
          <h2 className="font-headline-lg text-headline-lg uppercase text-on-surface">
            WHY CHOOSE EVENT SFX
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
            Special effects only feel effortless when backed by 5+ years of disciplined stage
            engineering, safety redundancy, and musical timing.
          </p>
        </div>

        {onNavigate && (
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-primary-container hover:bg-secondary-container text-on-primary-container font-label-md text-label-md uppercase tracking-wider shadow-[0_0_20px_rgba(229,9,20,0.4)] transition-all cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Plan Your Show With Us</span>
            <span className="material-symbols-outlined text-sm">bolt</span>
          </button>
        )}
      </motion.div>

      {/* 4 Architectural Difference Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-md mb-space-2xl">
        {DIFFERENCE_PILLARS.map((pillar, idx) => (
          <motion.div
            key={pillar.number}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            whileHover={{ y: -5 }}
            transition={{ duration: 0.35, delay: idx * 0.05 }}
            className="flex flex-col justify-between p-6 rounded-2xl bg-surface-container-low border border-white/[0.08] hover:border-primary-container/60 transition-all gap-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-headline-md text-2xl font-extrabold text-primary-container tabular-nums">
                  {pillar.number}
                </span>
                <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">{pillar.icon}</span>
                </div>
              </div>

              <h3 className="font-headline-sm text-lg font-bold text-white">
                {pillar.title}
              </h3>

              <p className="font-body-sm text-sm text-on-surface-variant leading-relaxed">
                {pillar.description}
              </p>
            </div>

            <div className="pt-3 border-t border-white/[0.06] font-mono text-xs text-primary uppercase tracking-wider">
              {pillar.metric}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Mobile Comparison Stack (< md) + Desktop Table (>= md) */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.45 }}
        className="space-y-3 md:space-y-0"
      >
        <div className="grid grid-cols-1 gap-3 md:hidden">
          {COMPARISON_ROWS.map((row) => (
            <div
              key={row.feature}
              className="p-4 rounded-xl bg-surface-container-lowest border border-white/[0.08] space-y-2.5"
            >
              <div className="font-headline-sm text-sm font-bold text-white uppercase tracking-wide">
                {row.feature}
              </div>
              <div className="text-xs text-[#9496a1]">
                <span className="uppercase tracking-wider font-semibold text-[#6b7280] block mb-0.5">
                  Standard Gear:
                </span>
                {row.standard}
              </div>
              <div className="pt-2 border-t border-white/[0.06] text-xs text-white font-medium flex items-start gap-2">
                <span className="material-symbols-outlined text-base text-primary-container shrink-0 mt-0.5">
                  check_circle
                </span>
                <span>{row.eventFx}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="hidden md:block rounded-2xl bg-surface-container-lowest border border-white/[0.08] overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/[0.08] text-xs font-bold uppercase tracking-[0.1em] text-on-surface-variant">
                <th className="py-4 px-6">Production Factor</th>
                <th className="py-4 px-6">Standard Rental Gear</th>
                <th className="py-4 px-6 text-primary">Event SFX (by Sandesh SFX)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06] text-sm">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.feature} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-6 font-semibold text-white">{row.feature}</td>
                  <td className="py-4 px-6 text-[#9496a1]">{row.standard}</td>
                  <td className="py-4 px-6 text-white font-medium">
                    <span className="inline-flex items-center gap-2">
                      <span className="material-symbols-outlined text-base text-primary-container">
                        check_circle
                      </span>
                      <span>{row.eventFx}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </section>
  );
};
