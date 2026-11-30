import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { EVENTFX_SERVICES, EventFxService, PageId } from '../data/eventFxData';

type ServiceFilter = 'All' | EventFxService['category'];

interface CapabilitiesSectionProps {
  onSelectFxModule?: (label: string) => void;
  onSelectPackage?: (fxLabels: string[]) => void;
  onNavigate?: (page: PageId) => void;
  showPackages?: boolean;
  limitCount?: number;
  variant?: 'dark' | 'light';
}

const PACKAGES = [
  {
    name: 'Royal Wedding & Varmala FX',
    tag: 'Indoor & Lawn Safe',
    description:
      'Designed for bridal/groom entries, varmala stage reveals, and reception first dances with zero smoke hazard.',
    included: [
      '01. Sparkular Show',
      '03. Flower Shower',
      '06. Ribbon Blast',
      '10. Low Fog',
      '11. Snow',
    ],
    highlights: ['6–12 Cold Sparkular Fountains', 'Dry-Ice Low Cloud Carpet', 'Petal & Ribbon Cannons'],
  },
  {
    name: 'Concert & Festival Mainstage',
    tag: 'High-Impact Arena',
    description:
      'Timecode-locked pyrotechnics and atmospheric blasts engineered for live bands, DJs, and celebrity headliners.',
    included: [
      '12. Flame Show',
      '02. Smoke Jet',
      '08. Laser Show',
      '09. Laser Dome',
    ],
    highlights: ['Beat-Matched Flame Projectors', '850 PSI CO2 Cryo Columns', '45 kpps RGB Laser Sweeps'],
  },
  {
    name: 'Corporate Launch & Gala',
    tag: 'Precision Reveal',
    description:
      'Sharp stage transitions, countdown laser mapping, and clean confetti drops for product launches and awards nights.',
    included: [
      '01. Sparkular Show',
      '08. Laser Show',
      '07. Glitter Blast',
      '06. Ribbon Blast',
    ],
    highlights: ['Synchronized Stage Spark Curtain', '360° Laser Reveal Mapping', 'Metallic Streamer Finale'],
  },
];

export const CapabilitiesSection: React.FC<CapabilitiesSectionProps> = ({
  onSelectFxModule,
  onSelectPackage,
  onNavigate,
  showPackages = false,
  limitCount,
  variant = 'dark',
}) => {
  const [filter, setFilter] = useState<ServiceFilter>('All');
  const isLight = variant === 'light';

  const visibleCards = useMemo(() => {
    const base =
      filter === 'All'
        ? EVENTFX_SERVICES
        : EVENTFX_SERVICES.filter((c) => c.category === filter);
    return limitCount ? base.slice(0, limitCount) : base;
  }, [filter, limitCount]);

  return (
    <>
      <section
        id="services"
        className={`w-full px-gutter lg:px-margin py-space-2xl scroll-mt-20 ${
          isLight ? 'bg-white text-[#121317]' : 'bg-surface text-on-surface'
        }`}
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md mb-space-xl"
        >
          <div className="flex flex-col gap-space-xs">
            <span
              className={`font-label-md text-label-md uppercase tracking-[0.2em] ${
                isLight ? 'text-[#e50914]' : 'text-primary'
              }`}
            >
              SERVICES &amp; SPECIAL EFFECTS FLEET
            </span>
            <h2
              className={`font-headline-lg text-headline-lg uppercase ${
                isLight ? 'text-[#121317]' : 'text-on-surface'
              }`}
            >
              SIGNATURE STAGE &amp; WEDDING EFFECTS
            </h2>
            <p
              className={`font-body-md text-body-md max-w-2xl ${
                isLight ? 'text-[#4b5563]' : 'text-on-surface-variant'
              }`}
            >
              Click any effect module below to add it straight into your custom event quote.
            </p>
          </div>

          {!limitCount ? (
            <div
              className={`flex flex-wrap items-center gap-1.5 p-1 rounded-xl shrink-0 border ${
                isLight
                  ? 'bg-[#f7f7f9] border-black/[0.08]'
                  : 'bg-surface-container-low border-white/[0.08]'
              }`}
            >
              {(['All', 'Pyro & Flame', 'Atmospherics', 'Confetti & Floral'] as const).map(
                (tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setFilter(tab)}
                    className={`px-3.5 py-2 rounded-lg font-label-md text-label-md uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                      filter === tab
                        ? 'bg-primary-container text-on-primary-container shadow-[0_0_14px_rgba(229,9,20,0.45)]'
                        : isLight
                        ? 'text-[#4b5563] hover:text-[#121317]'
                        : 'text-on-surface-variant hover:text-white'
                    }`}
                  >
                    {tab}
                  </button>
                )
              )}
            </div>
          ) : (
            onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-lg font-label-md text-label-md uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  isLight
                    ? 'bg-[#121317] hover:bg-[#e50914] text-white shadow-[0_8px_22px_rgba(18,19,23,0.16)]'
                    : 'bg-primary-container hover:bg-secondary-container text-on-primary-container shadow-[0_0_20px_rgba(229,9,20,0.4)]'
                }`}
              >
                <span>View All 6 Services</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            )
          )}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg">
          {visibleCards.map((card, index) => (
            <motion.div
              key={card.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.35, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => onSelectFxModule?.(card.fxModuleLabel)}
              className={`group relative flex flex-col border rounded-xl overflow-hidden transition-all duration-300 cursor-pointer ${
                isLight
                  ? 'bg-[#f7f7f9] hover:bg-white border-black/[0.08] hover:border-[#e50914]/60 shadow-sm hover:shadow-[0_14px_34px_rgba(18,19,23,0.12)]'
                  : 'bg-surface-container-low hover:bg-surface-container border-white/[0.07] hover:border-primary-container/60 shadow-xl hover:shadow-[0_14px_38px_rgba(229,9,20,0.22)]'
              }`}
            >
              <div className="relative h-52 sm:h-64 w-full overflow-hidden bg-[#0d0e12]">
                <img
                  alt={card.imageAlt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  src={card.imageUrl}
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${
                    isLight ? 'from-black/55' : 'from-surface-container-low'
                  } via-transparent to-transparent`}
                />
                <div className="absolute top-space-sm left-space-sm flex items-center gap-space-xs px-space-sm py-1 bg-[#0d0e12]/85 rounded-md backdrop-blur-md border border-white/10">
                  <span className="w-2 h-2 rounded-full bg-primary-container animate-pulse" />
                  <span className="font-label-sm text-label-sm text-primary uppercase">
                    {card.badge}
                  </span>
                </div>
              </div>

              <div className="p-space-lg flex flex-col flex-1 justify-between gap-space-md">
                <div className="flex flex-col gap-space-xs">
                  <span
                    className={`font-label-sm text-label-sm uppercase tracking-wider ${
                      isLight ? 'text-[#6b7280]' : 'text-outline'
                    }`}
                  >
                    {card.overline} • {card.idealFor}
                  </span>
                  <h3
                    className={`font-headline-md text-headline-md transition-colors ${
                      isLight
                        ? 'text-[#121317] group-hover:text-[#e50914]'
                        : 'text-on-surface group-hover:text-primary'
                    }`}
                  >
                    {card.title}
                  </h3>
                  <p
                    className={`font-body-sm text-body-sm ${
                      isLight ? 'text-[#4b5563]' : 'text-on-surface-variant'
                    }`}
                  >
                    {card.description}
                  </p>
                </div>
                <div
                  className={`pt-space-sm border-t flex items-center justify-between ${
                    isLight ? 'border-black/[0.08]' : 'border-white/[0.06]'
                  }`}
                >
                  <span
                    className={`font-label-sm text-label-sm uppercase ${
                      isLight ? 'text-[#4b5563]' : 'text-on-surface-variant'
                    }`}
                  >
                    {card.leftSpec}
                  </span>
                  <span
                    className={`font-label-sm text-label-sm uppercase font-bold inline-flex items-center gap-1 ${
                      isLight ? 'text-[#e50914]' : 'text-primary'
                    }`}
                  >
                    {card.rightSpec}
                    <span className="material-symbols-outlined text-xs">add_circle</span>
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Crisp White Package Blueprints Section for Standalone Services Page */}
      {showPackages && (
        <section className="w-full px-gutter lg:px-margin py-space-2xl bg-white text-[#121317]">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col gap-space-xs mb-space-xl"
          >
            <span className="font-label-md text-label-md uppercase tracking-[0.2em] text-[#e50914]">
              CURATED SHOW COMBINATIONS
            </span>
            <h2 className="font-headline-lg text-headline-lg uppercase text-[#121317]">
              READY-TO-BOOK EVENT SFX PACKAGES
            </h2>
            <p className="font-body-md text-body-md text-[#4b5563] max-w-2xl">
              Load a pre-configured multi-effect package directly into our booking form and
              customize quantities with our Padubidri crew.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-space-lg">
            {PACKAGES.map((pkg, idx) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="flex flex-col justify-between p-space-xl rounded-2xl bg-[#f7f7f9] border border-black/[0.08] hover:border-[#e50914]/60 shadow-sm transition-all gap-space-lg"
              >
                <div className="space-y-4">
                  <span className="inline-block px-3 py-1 rounded bg-[#e50914]/10 text-[#e50914] font-label-sm text-label-sm uppercase tracking-wider">
                    {pkg.tag}
                  </span>
                  <h3 className="font-headline-md text-headline-md text-[#121317]">
                    {pkg.name}
                  </h3>
                  <p className="font-body-sm text-body-sm text-[#4b5563]">
                    {pkg.description}
                  </p>
                  <ul className="space-y-2 pt-2 border-t border-black/[0.08]">
                    {pkg.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-center gap-2 text-xs font-medium text-[#121317]"
                      >
                        <span className="material-symbols-outlined text-sm text-[#e50914]">
                          check_circle
                        </span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPackage?.(pkg.included)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#121317] hover:bg-[#e50914] text-white font-label-md text-label-md uppercase tracking-wider transition-colors cursor-pointer"
                >
                  <span>Select Package &amp; Book</span>
                  <span className="material-symbols-outlined text-sm">bolt</span>
                </button>
              </motion.div>
            ))}
          </div>
        </section>
      )}
    </>
  );
};
