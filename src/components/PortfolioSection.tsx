import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ARTIST_ROSTER, ArtistCredit, PageId } from '../data/eventFxData';

interface PortfolioSectionProps {
  compact?: boolean;
  onNavigate?: (page: PageId) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  compact = false,
  onNavigate,
}) => {
  const [artistFilter, setArtistFilter] = useState<'All' | ArtistCredit['category']>('All');

  const filteredArtists = useMemo(() => {
    if (artistFilter === 'All') return ARTIST_ROSTER;
    return ARTIST_ROSTER.filter((a) => a.category === artistFilter);
  }, [artistFilter]);

  return (
    <section
      id="our-works"
      className="w-full py-space-2xl bg-white text-[#121317] scroll-mt-20 overflow-hidden"
    >
      <div className="px-gutter lg:px-margin">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-xl"
        >
          <div className="flex flex-col gap-space-xs">
            <span className="font-label-md text-label-md uppercase tracking-[0.2em] text-[#e50914]">
              OUR WORKS • POWERED BY EVENT SFX
            </span>
            <h2 className="font-headline-lg text-headline-lg uppercase text-[#121317]">
              SIGNATURE SHOWS &amp; CELEBRITY TOURS
            </h2>
          </div>

          {compact && onNavigate ? (
            <button
              type="button"
              onClick={() => onNavigate('works')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#121317] hover:bg-[#e50914] text-white font-label-md text-label-md uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Explore Our Works</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          ) : (
            <p className="font-body-md text-body-md text-[#4b5563] max-w-md">
              High-profile Bollywood concerts, regional headliners, destination weddings, and mega
              festivals across Karnataka and pan-India.
            </p>
          )}
        </motion.div>

        {/* Works Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="group lg:col-span-7 flex flex-col bg-[#0d0e12] text-white rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(13,14,18,0.18)]"
          >
            <div className="relative h-64 sm:h-80 lg:h-96 w-full overflow-hidden bg-surface-container-lowest">
              <img
                alt="Massive live concert mainstage erupting in synchronized flame jets and lasers over huge crowd"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDurTjLum7QPRRinmByXZkNg_ihXPUCFIV6YQWiH9vm-pJs76y8BGsC0xK4VFuS2Dk2kBAkzZ9T-wulKrgeQVD0s-GGWzYTLGnile7iUxm7TgXxo8ALgP4Z9-pVsX5zZP5hANfxm5irmvnVL_oIanofQv8UQQ31NsyKoZ2NhjTuHYtqcBw93xGgoyX-cAQ10Tuf91ELrkTcJrayc42ljfYTbPCMl3gVtR33DLL7SMe4"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d0e12] via-[#0d0e12]/25 to-transparent" />
              <div className="absolute top-space-md left-space-md bg-[#e50914] px-space-md py-1 rounded-md text-white font-label-sm text-label-sm uppercase tracking-wider shadow-[0_0_20px_rgba(229,9,20,0.5)]">
                Bollywood &amp; Stadium Tours
              </div>
            </div>

            <div className="p-space-xl flex flex-col gap-space-md">
              <div className="flex items-center justify-between gap-2">
                <span className="font-label-sm text-label-sm uppercase text-[#ffb4aa] tracking-widest">
                  Celebrity Live Concerts
                </span>
                <span className="font-label-sm text-label-sm text-[#e9bcb6]">
                  Pan-India Production
                </span>
              </div>
              <h3 className="font-headline-md text-headline-md uppercase text-white">
                National Arena &amp; Festival Headliners
              </h3>
              <p className="font-body-md text-body-md text-[#d1d5db]">
                Timecode-locked Flame Projectors, CO2 Smoke Jets, Sparkular curtains, and RGB Laser
                Domes engineered for icons including Shah Rukh Khan, Sonu Nigam, Shreya Ghoshal,
                Neha Kakkar, Armaan Malik, Raftaar, and Seedhe Maut.
              </p>
              <div className="flex flex-wrap gap-space-xs pt-space-xs">
                <span className="px-space-sm py-1 bg-[#1f1f24] rounded text-white font-label-sm text-label-sm uppercase">
                  Flame &amp; Sparkular
                </span>
                <span className="px-space-sm py-1 bg-[#1f1f24] rounded text-white font-label-sm text-label-sm uppercase">
                  CO2 Smoke Jets
                </span>
                <span className="px-space-sm py-1 bg-[#1f1f24] rounded text-white font-label-sm text-label-sm uppercase">
                  360° Laser Domes
                </span>
              </div>
            </div>
          </motion.div>

          <div className="lg:col-span-5 flex flex-col gap-space-lg">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col bg-[#f7f7f9] border border-black/[0.08] hover:border-[#e50914]/50 rounded-2xl overflow-hidden shadow-md transition-all"
            >
              <div className="relative h-44 sm:h-48 w-full overflow-hidden bg-[#121317]">
                <img
                  alt="Live band tour stage with perimeter flame jets and cryo curtain"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMScueDq1lCTWkCFXO5H-Kv2b7uC4FqGOFepIOZva_EsesICXNNwzM_QQSkwVjkMbKUFS7pxw6aAJt4sbMPtWQQzxtrOjzwS8yfIlvIm8EQZxo0qHjlaOg3K-qipt0VxZiyvwJ9rne8WNdJSDDbiUDXEFdSlMrRF1BKAMwrP6XB2-ky28h3A2ncRerqmvo5GiysLxg5raVsayxA-_kaujSFtySRVhrDws_-rE9zlpJ"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>
              <div className="p-space-lg flex flex-col gap-space-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label-sm text-label-sm uppercase text-[#e50914] tracking-wider">
                    Regional &amp; Live Bands
                  </span>
                  <span className="font-label-sm text-label-sm text-[#4b5563]">
                    Karnataka &amp; South India
                  </span>
                </div>
                <h4 className="font-headline-sm text-headline-sm text-[#121317] group-hover:text-[#e50914] transition-colors">
                  Thaikkudam Bridge, Raghu Dixit &amp; Mega Star Shows
                </h4>
                <p className="font-body-sm text-body-sm text-[#4b5563]">
                  High-energy stage pyro and synchronized cryogenic blasts for Sudeep, Rakshit
                  Shetty, Vijay Prakash, Masala Coffee, and multi-city college festivals.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col bg-[#f7f7f9] border border-black/[0.08] hover:border-[#e50914]/50 rounded-2xl overflow-hidden shadow-md transition-all"
            >
              <div className="relative h-44 sm:h-48 w-full overflow-hidden bg-[#121317]">
                <img
                  alt="Grand celebration with cold spark fountains and confetti streamer finale"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAJLE4c9gomHYJTazanYruOxi41QlHY5Rf1xQogXdRHBPRTUr5897KQkQiGrHZ-sHvRSmzGu51S4WBqZ590zvKV_2Dk57o4s_F25V6VoynOFqdiCFiKvckxR3S58FlhhCinz_Fhr0UzZys46V8QE28LZtlcjiAaMfe1rw6XtGyQfCWKFYyKIeLQJVIP0Jj3BH9c-BFtIjMHsuy85W07h57wE7w3M8YiAN6BSrnqN88L"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>
              <div className="p-space-lg flex flex-col gap-space-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label-sm text-label-sm uppercase text-[#e50914] tracking-wider">
                    Grand Weddings &amp; Galas
                  </span>
                  <span className="font-label-sm text-label-sm text-[#4b5563]">
                    Indoor Safe &amp; Custom
                  </span>
                </div>
                <h4 className="font-headline-sm text-headline-sm text-[#121317] group-hover:text-[#e50914] transition-colors">
                  Varmala Cold Spark, Low Fog &amp; Flower Showers
                </h4>
                <p className="font-body-sm text-body-sm text-[#4b5563]">
                  Dreamy dry-ice floor clouds, zero-smoke Sparkular corridors, snow effects, and
                  synchronized petal &amp; metallic ribbon blasts for luxury receptions.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Continuous Animated Celebrity Roster Marquee */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1, margin: '0px 0px -30px 0px' }}
        transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
        className="mt-space-2xl pt-space-xl border-t border-black/10"
      >
        <div className="px-gutter lg:px-margin mb-space-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="font-label-sm text-label-sm uppercase tracking-[0.2em] text-[#e50914]">
              ARTISTS &amp; ICONS WE&apos;VE POWERED
            </span>
            <h3 className="font-headline-md text-headline-md uppercase text-[#121317]">
              TRUSTED ON INDIA&apos;S BIGGEST STAGES
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-lg bg-[#f2f2f5] border border-black/[0.08]">
            {(['All', 'Bollywood & National', 'Regional & Live Bands'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setArtistFilter(cat)}
                className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  artistFilter === cat
                    ? 'bg-[#e50914] text-white'
                    : 'text-[#4b5563] hover:text-[#121317]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Scrolling Ribbon */}
        <div className="relative w-full overflow-hidden py-4 bg-[#f7f7f9] border-y border-black/[0.08]">
          <div className="animate-marquee flex items-center gap-6 px-4">
            {[...filteredArtists, ...filteredArtists].map((artist, idx) => (
              <div
                key={`${artist.name}-${idx}`}
                className="inline-flex items-center gap-3 px-5 py-2.5 rounded-lg bg-white border border-black/[0.08] shadow-xs whitespace-nowrap shrink-0"
              >
                <span className="w-2 h-2 rounded-full bg-[#e50914]" />
                <span className="font-headline-sm text-sm font-bold uppercase tracking-wide text-[#121317]">
                  {artist.name}
                </span>
                <span className="text-[11px] font-medium text-[#6b7280]">
                  {artist.category}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Full Artist Grid Directory when viewed on Standalone Our Works Page */}
        {!compact && (
          <div className="px-gutter lg:px-margin pt-space-xl">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {filteredArtists.map((artist, idx) => (
                <motion.div
                  key={artist.name}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.25, delay: idx * 0.02 }}
                  className="p-4 rounded-xl bg-[#f7f7f9] border border-black/[0.08] hover:border-[#e50914]/50 transition-colors"
                >
                  <div className="font-headline-sm text-sm font-bold text-[#121317]">
                    {artist.name}
                  </div>
                  <div className="text-[11px] text-[#6b7280] mt-1">{artist.category}</div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </section>
  );
};
