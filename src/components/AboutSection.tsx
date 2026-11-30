import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { EVENTFX_INFO } from '../data/eventFxData';

interface AboutSectionProps {
  expanded?: boolean;
  onNavigateServices?: () => void;
}

const ABOUT_PILLARS = [
  { stat: '5+ YRS', label: 'Founded by Sandesh Padubidri in Karnataka' },
  { stat: '20+ ACTS', label: 'Celebrity Concerts, Live Bands & Grand Weddings' },
  { stat: 'PAN-INDIA', label: 'Custom Choreography, Rigging & Live Execution' },
];

const MILESTONES = [
  {
    year: 'YEAR 1',
    title: 'Sandesh SFX Founded in Karnataka',
    detail:
      'Launched in Padubidri with custom stage pyrotechnics and atmospheric rigging for regional tours and cultural festivals.',
  },
  {
    year: 'YEAR 2–3',
    title: 'Mega-Stage & Concert Fleet',
    detail:
      'Scaled into stadium-grade flame bars, CO2 smoke jets, and synchronized DMX cues powering major Bollywood and indie headliners.',
  },
  {
    year: 'YEAR 4',
    title: 'Cold Pyro, Laser Domes & Eco Showers',
    detail:
      'Expanded indoor-safe Sparkular shows, 360° laser domes, low-lying fog clouds, and biodegradable confetti & floral cannons.',
  },
  {
    year: '5+ YRS',
    title: '20+ Celebrity Acts & 1,500+ Shows',
    detail:
      'Trusted by India’s top music icons, destination wedding planners, and festival directors with 9 AM – 11 PM daily dispatch.',
  },
];

export const AboutSection: React.FC<AboutSectionProps> = ({
  expanded = false,
  onNavigateServices,
}) => {
  const [diagRunning, setDiagRunning] = useState(false);
  const [timecodeFrames, setTimecodeFrames] = useState(18);
  const [windKnots, setWindKnots] = useState(4.6);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimecodeFrames((prev) => (prev + 1) % 30);
      setWindKnots(Number((4.4 + Math.sin(Date.now() / 1600) * 0.4).toFixed(1)));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const runDiagnostics = () => {
    setDiagRunning(true);
    window.setTimeout(() => setDiagRunning(false), 900);
  };

  return (
    <section
      id="about-us"
      className="w-full px-gutter lg:px-margin py-space-2xl bg-white text-[#121317] scroll-mt-20"
    >
      {/* Top White Editorial Header & Brand Story */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl pb-space-2xl mb-space-2xl border-b border-black/10"
      >
        <div className="lg:col-span-6 flex flex-col gap-space-sm">
          <span className="font-label-md text-label-md uppercase tracking-[0.2em] text-[#e50914]">
            ABOUT US • EVENT FX BY SANDESH SFX
          </span>
          <h2 className="font-headline-lg text-headline-lg uppercase text-[#121317]">
            CRAFTING LIVE SPECTACLES FOR 5+ YEARS
          </h2>
          <p className="font-body-md text-body-md text-[#4b5563] max-w-xl pt-space-xs">
            Founded by <strong className="text-[#121317]">{EVENTFX_INFO.founder}</strong> in
            Padubidri, Karnataka, <strong className="text-[#121317]">EVENT FX</strong> transforms
            weddings, celebrity concerts, college fests, and mega-festivals into breathtaking
            moments. Every Sparkular fountain, CO2 smoke blast, and laser dome is custom-timed to
            music, choreography, and strict safety protocols.
          </p>
        </div>

        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-space-md items-stretch">
          {ABOUT_PILLARS.map((pillar, i) => (
            <motion.div
              key={pillar.stat}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1, margin: '0px 0px -30px 0px' }}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.4, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between p-space-lg rounded-xl bg-[#f7f7f9] border border-black/[0.08] hover:border-[#e50914]/50 shadow-sm transition-all"
            >
              <span className="font-headline-md text-headline-md text-[#e50914] tabular-nums">
                {pillar.stat}
              </span>
              <span className="font-body-sm text-body-sm text-[#374151] pt-space-md font-medium">
                {pillar.label}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Safety Protocols (Left White Cards) + High-Contrast Dark Telemetry Console (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1, margin: '0px 0px -30px 0px' }}
          transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 flex flex-col gap-space-lg"
        >
          <div className="flex flex-col gap-space-xs">
            <span className="font-label-md text-label-md uppercase tracking-[0.2em] text-[#e50914]">
              WHY PRODUCTIONS TRUST US
            </span>
            <h3 className="font-headline-lg text-headline-lg uppercase text-[#121317]">
              SAFETY-FIRST &amp; MUSIC-SYNCED RIGOR
            </h3>
          </div>

          <p className="font-body-md text-body-md text-[#4b5563]">
            Whether orchestrating a royal wedding varmala or a 40,000-capacity stadium concert, our
            experienced technical crew handles rigging, DMX programming, and live safety execution
            from load-in to finale.
          </p>

          <div className="flex flex-col gap-space-md">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              whileHover={{ x: 4 }}
              transition={{ duration: 0.35, delay: 0.04 }}
              className="flex items-start gap-space-md p-space-md rounded-xl bg-[#f7f7f9] border border-black/[0.08]"
            >
              <div className="w-10 h-10 rounded-lg bg-[#e50914] flex items-center justify-center shrink-0 text-white shadow-[0_4px_14px_rgba(229,9,20,0.3)]">
                <span className="material-symbols-outlined">security</span>
              </div>
              <div className="flex flex-col gap-space-xs">
                <h4 className="font-headline-sm text-headline-sm text-[#121317]">
                  Safety-First Cold Pyro &amp; Dual Shutoffs
                </h4>
                <p className="font-body-sm text-body-sm text-[#4b5563]">
                  Indoor-certified cold Sparkular units, non-flammable CO2 jets, and independent
                  FOH emergency cutoff switches keep artists, couples, and guests protected.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              whileHover={{ x: 4 }}
              transition={{ duration: 0.35, delay: 0.1 }}
              className="flex items-start gap-space-md p-space-md rounded-xl bg-[#f7f7f9] border border-black/[0.08]"
            >
              <div className="w-10 h-10 rounded-lg bg-[#121317] flex items-center justify-center shrink-0 text-white">
                <span className="material-symbols-outlined">graphic_eq</span>
              </div>
              <div className="flex flex-col gap-space-xs">
                <h4 className="font-headline-sm text-headline-sm text-[#121317]">
                  Choreography &amp; Beat-Matched Timing
                </h4>
                <p className="font-body-sm text-body-sm text-[#4b5563]">
                  Every flame hit, confetti blast, and laser sweep is programmed via DMX and timecode
                  to hit the exact millisecond of a drop, entry, or reveal.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              whileHover={{ x: 4 }}
              transition={{ duration: 0.35, delay: 0.16 }}
              className="flex items-start gap-space-md p-space-md rounded-xl bg-[#f7f7f9] border border-black/[0.08]"
            >
              <div className="w-10 h-10 rounded-lg bg-[#121317] flex items-center justify-center shrink-0 text-white">
                <span className="material-symbols-outlined">engineering</span>
              </div>
              <div className="flex flex-col gap-space-xs">
                <h4 className="font-headline-sm text-headline-sm text-[#121317]">
                  Premium Hardware &amp; Dedicated Crew
                </h4>
                <p className="font-body-sm text-body-sm text-[#4b5563]">
                  Maintained out of our Padubidri hub on NH 66, our touring crew manages full
                  transport, venue coordination, and rapid stage turnaround across India.
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* High-Contrast Dark Telemetry Console Card on White Canvas */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12, margin: '0px 0px -30px 0px' }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 flex flex-col bg-[#0d0e12] text-[#e3e2e8] border border-black/15 rounded-2xl p-space-lg shadow-[0_24px_60px_rgba(13,14,18,0.22)] relative overflow-hidden"
        >
          <div className="flex items-center justify-between pb-space-md gap-2">
            <div className="flex items-center gap-space-xs">
              <span className="w-3 h-3 rounded-full bg-primary-container animate-pulse" />
              <span className="font-label-md text-label-md uppercase tracking-wider text-white">
                SANDESH SFX // LIVE CUE CONSOLE
              </span>
            </div>
            <button
              type="button"
              onClick={runDiagnostics}
              className="font-label-sm text-label-sm text-primary hover:text-white uppercase px-2.5 py-1 rounded bg-surface-container-low border border-white/10 hover:border-primary-container transition-colors cursor-pointer whitespace-nowrap"
            >
              {diagRunning ? 'Checking Bus...' : 'Run Bus Check'}
            </button>
          </div>

          <div className="flex flex-col gap-space-xs font-mono py-space-sm">
            {[
              {
                key: 'SPARKULAR_DMX_CHANNELS',
                val: diagRunning ? 'SCANNING 128 CH...' : '128 / 128 ARMED',
                highlight: true,
              },
              { key: 'CO2_SMOKE_JET_PRESSURE', val: '850.0 PSI [NOMINAL]', highlight: false },
              { key: 'FLAME_PROJECTOR_VALVES', val: 'READY [SAFE-LOCKED]', highlight: false },
              {
                key: 'OUTDOOR_WIND_THRESHOLD',
                val: `${windKnots.toFixed(1)} KNOTS [CLEAR]`,
                highlight: false,
              },
              {
                key: 'SHOW_TIMECODE_SYNC',
                val: `01:44:28:${String(timecodeFrames).padStart(2, '0')} [LOCKED]`,
                highlight: true,
              },
              { key: 'CREW_DISPATCH_HUB', val: 'PADUBIDRI NH-66 • INDIA', highlight: true },
            ].map((row) => (
              <div
                key={row.key}
                className="flex items-center justify-between py-2 px-space-sm bg-[#1a1b20] rounded"
              >
                <span className="font-body-sm text-body-sm text-[#e9bcb6]">{row.key}</span>
                <span
                  className={`font-label-md text-label-md tabular-nums ${
                    row.highlight ? 'text-primary font-bold' : 'text-white'
                  }`}
                >
                  {row.val}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-space-md flex items-center justify-between gap-2">
            <span className="font-label-sm text-label-sm uppercase text-[#e9bcb6]">
              5+ YEARS • END-TO-END SFX EXECUTION
            </span>
            <div className="flex items-center gap-space-xs text-primary font-label-sm text-label-sm uppercase shrink-0">
              <span className="material-symbols-outlined text-sm">verified</span>
              <span>Safety Certified</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Expanded Timeline when viewed on dedicated About Us Page */}
      {expanded && (
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mt-space-2xl pt-space-2xl border-t border-black/10 space-y-space-lg"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="font-label-md text-label-md uppercase tracking-[0.2em] text-[#e50914]">
                OUR JOURNEY
              </span>
              <h3 className="font-headline-lg text-headline-lg uppercase text-[#121317]">
                5+ YEARS OF LIVE STAGE INNOVATION
              </h3>
            </div>
            {onNavigateServices && (
              <button
                type="button"
                onClick={onNavigateServices}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#e50914] hover:bg-[#c5020b] text-white font-label-md text-label-md uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Explore Full FX Services</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-md">
            {MILESTONES.map((m, idx) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.4, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
                className="p-space-lg rounded-xl bg-[#f7f7f9] border border-black/[0.08] space-y-2"
              >
                <div className="font-headline-md text-headline-md text-[#e50914] tabular-nums">
                  {m.year}
                </div>
                <h4 className="font-headline-sm text-headline-sm text-[#121317]">{m.title}</h4>
                <p className="font-body-sm text-body-sm text-[#4b5563]">{m.detail}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </section>
  );
};
