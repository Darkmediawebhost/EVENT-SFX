import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CASE_STUDIES } from '../data/sfxData';
import { FxCategory, ScreenId } from '../types/sfx';
import { StageSimulator } from './StageSimulator';

interface OverviewScreenProps {
  onNavigate: (screen: ScreenId) => void;
  onSelectCategory: (category: FxCategory) => void;
}

const CAPABILITIES: {
  num: string;
  title: string;
  category: FxCategory;
  span: string;
  summary: string;
  specs: string[];
}[] = [
  {
    num: '01.',
    title: 'Liquid Flame & Concussion Pyrotechnics',
    category: 'Pyrotechnics',
    span: 'lg:col-span-7',
    summary:
      'Dual-accumulator Isopar-G flame mortars and zero-fallout cold-spark trusses engineered for rapid 60 Hz DMX musical sync in stadiums and indoor arenas.',
    specs: ['14 m vertical flame plume', 'NFPA-1126 certified crews', 'Zero-heat 48 °C cold sparks'],
  },
  {
    num: '02.',
    title: 'Class-4 Tour Laser Arrays',
    category: 'Lasers',
    span: 'lg:col-span-5',
    summary:
      'Weather-sealed 60W RGB OPSL projectors with 45 kpps optical scanners and FAA variance compliance pre-cleared for open-air festivals.',
    specs: ['60 W RGB optical output', 'FB4 & Art-Net 4 native', '0.65 mrad beam divergence'],
  },
  {
    num: '03.',
    title: 'Cryogenic CO2 & Micro-Haze',
    category: 'Atmospherics',
    span: 'lg:col-span-5',
    summary:
      'Sub-25 ms dual-solenoid CO2 jets paired with 0.5-micron dry oil haze generators that carve crisp laser beams without clouding broadcast lenses.',
    specs: ['11 m instant vapor column', 'Zero-residue dry dispersion', 'IP65 articulating yoke'],
  },
  {
    num: '04.',
    title: 'Redundant SMPTE & SIL-3 Interlock',
    category: 'Control',
    span: 'lg:col-span-7',
    summary:
      'Dual-CPU timecode racks locking every pyro, cryo, and laser cue to the artist playback rig with hardware-keyed zone arming and dead-man E-stop loops.',
    specs: ['0.4 ms SMPTE frame lock', '8 isolated sACN universes', 'Hardware zone safety matrix'],
  },
];

export const OverviewScreen: React.FC<OverviewScreenProps> = ({
  onNavigate,
  onSelectCategory,
}) => {
  const handleCapabilityClick = (category: FxCategory) => {
    onSelectCategory(category);
    onNavigate('systems');
  };

  return (
    <div className="space-y-20">
      {/* Hero Split + Live Stage Simulator */}
      <section className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between py-2 gap-8">
            <div className="space-y-6">
              <p className="text-xs font-medium tracking-[0.06em] text-[#9496a1]">
                Arena Pyrotechnics <span aria-hidden="true">·</span> Class-4 Laser Arrays{' '}
                <span aria-hidden="true">·</span> SMPTE Cue Control
              </p>

              <h1
                className="font-display font-extrabold text-white tracking-[-0.03em] leading-[1.06]"
                style={{
                  fontSize: 'clamp(2.25rem, 3.8vw, 3.5rem)',
                  textWrap: 'balance',
                }}
              >
                Tour-Grade Flame, Laser &amp; Cryo Engineering.
              </h1>

              <p className="text-base md:text-[17px] leading-relaxed text-[#9496a1] max-w-xl">
                We design, rig, and operate synchronized pyrotechnics, 60W laser rigs, and
                cryogenic atmospherics for stadium tours, festival mainstages, and live
                broadcasts—pre-patched in rolling flight carts for rapid changeover.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('tours')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded text-sm font-semibold bg-[#e50914] text-white hover:bg-[#ff3b30] laser-btn-glow transition-all cursor-pointer whitespace-nowrap"
                >
                  Book Production
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('console')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded text-sm font-semibold bg-white/[0.04] border border-white/15 text-[#e3e2e8] hover:border-[#ff3b30] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  Open Cue Console
                </button>
              </div>

              <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#9496a1]">
                <span>NFPA-1126 Licensed Operators</span>
                <span aria-hidden="true">·</span>
                <span>FAA Laser Variance Included</span>
                <span aria-hidden="true">·</span>
                <span>Los Angeles &amp; Rotterdam Depots</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col">
            <StageSimulator />
          </div>
        </div>

        {/* Full-Width 4-Column Proof & Spec Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border border-white/[0.08] rounded-lg bg-[#121317] divide-y lg:divide-y-0 lg:divide-x divide-white/[0.08]">
          <div className="p-5 sm:p-6 space-y-1">
            <div className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
              480+
            </div>
            <div className="text-xs text-[#9496a1]">Stadium &amp; festival dates executed</div>
          </div>
          <div className="p-5 sm:p-6 space-y-1">
            <div className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
              60 W
            </div>
            <div className="text-xs text-[#9496a1]">Class-4 OPSL RGB tour diode arrays</div>
          </div>
          <div className="p-5 sm:p-6 space-y-1">
            <div className="font-display text-2xl sm:text-3xl font-bold text-[#ffb4aa] tabular-nums">
              0.4 ms
            </div>
            <div className="text-xs text-[#9496a1]">Redundant SMPTE timecode lock</div>
          </div>
          <div className="p-5 sm:p-6 space-y-1">
            <div className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
              18 min
            </div>
            <div className="text-xs text-[#9496a1]">Pre-plumbed rolling cart changeover</div>
          </div>
        </div>
      </section>

      {/* Capabilities Asymmetric Bento Grid */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/[0.08] pb-5">
          <div className="space-y-2">
            <p className="text-xs font-medium tracking-[0.06em] text-[#ffb4aa]">
              Production Capabilities
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Four Integrated Rig Disciplines
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('systems')}
            className="text-xs font-medium text-[#e3e2e8] hover:text-[#ffb4aa] inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
          >
            Inspect All Hardware Specs
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {CAPABILITIES.map((cap) => (
            <button
              key={cap.num}
              type="button"
              onClick={() => handleCapabilityClick(cap.category)}
              className={`${cap.span} text-left glass-panel rounded-lg p-6 sm:p-8 flex flex-col justify-between gap-6 hover:border-[#e50914]/60 transition-colors group cursor-pointer`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs text-[#ffb4aa] tabular-nums">{cap.num}</span>
                  <span className="text-xs text-[#9496a1] group-hover:text-white transition-colors inline-flex items-center gap-1">
                    View Hardware
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
                  {cap.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#9496a1] max-w-2xl">
                  {cap.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.07] flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono tabular-nums text-[#e3e2e8]">
                {cap.specs.map((spec, idx) => (
                  <React.Fragment key={spec}>
                    {idx > 0 && (
                      <span aria-hidden="true" className="text-white/25">
                        /
                      </span>
                    )}
                    <span>{spec}</span>
                  </React.Fragment>
                ))}
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Proof of Impact: Verified Tour Case Studies */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/[0.08] pb-5">
          <div className="space-y-2">
            <p className="text-xs font-medium tracking-[0.06em] text-[#ffb4aa]">
              Verified Tour Proof
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Field-Proven Across Arena &amp; Stadium Runs
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('tours')}
            className="text-xs font-medium text-[#e3e2e8] hover:text-[#ffb4aa] inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
          >
            Build Production Rider
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {CASE_STUDIES.map((study) => (
            <article
              key={study.id}
              className="rounded-lg border border-white/[0.08] bg-[#121317] p-6 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="text-xs text-[#9496a1]">
                  {study.client} <span aria-hidden="true">·</span> {study.venueScale}
                </div>

                <div>
                  <div className="font-display text-2xl font-bold text-white tabular-nums">
                    {study.metricHeadline}
                  </div>
                  <p className="mt-1 text-xs text-[#ffb4aa]">{study.metricContext}</p>
                </div>

                <h3 className="font-display text-lg font-semibold text-[#e3e2e8]">
                  {study.tourName}
                </h3>

                <blockquote className="text-sm leading-relaxed text-[#9496a1]">
                  &ldquo;{study.quote}&rdquo;
                </blockquote>
              </div>

              <div className="pt-4 border-t border-white/[0.07] space-y-2">
                <div className="text-xs font-semibold text-white">{study.directorName}</div>
                <div className="text-xs text-[#9496a1]">{study.directorRole}</div>
                <div className="pt-2 text-[11px] font-mono text-[#9496a1] tabular-nums">
                  {study.systemsUsed.join(' · ')}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
