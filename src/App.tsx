/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense, useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { DifferenceSection } from './components/DifferenceSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MenuPageSection } from './components/MenuPageSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ScrollReveal } from './components/ScrollReveal';
import { SocialToggleWidget } from './components/SocialToggleWidget';
import { VideoReelSection } from './components/VideoReelSection';
import { EVENTFX_INFO, PageId } from './data/eventFxData';

const AboutSection = lazy(() =>
  import('./components/AboutSection').then((m) => ({ default: m.AboutSection }))
);
const SpecBuilderSection = lazy(() =>
  import('./components/SpecBuilderSection').then((m) => ({ default: m.SpecBuilderSection }))
);
const TourReelModal = lazy(() =>
  import('./components/TourReelModal').then((m) => ({ default: m.TourReelModal }))
);

const PAGE_HEADERS: Record<
  Exclude<PageId, 'home'>,
  { kicker: string; title: string; subtitle: string }
> = {
  about: {
    kicker: 'EVENT FX BY SANDESH SFX • 5+ YEARS EXPERIENCE',
    title: 'ABOUT OUR TEAM & SAFETY LEGACY',
    subtitle:
      'Founded by Sandesh Padubidri in Karnataka—5+ years of music-synchronized pyrotechnics and atmospheric stage engineering.',
  },
  menu: {
    kicker: 'THE MENU',
    title: 'EFFECTS OFFERED (01 – 12)',
    subtitle:
      'Choose from our 12 signature special effects and send your selection directly on WhatsApp.',
  },
  services: {
    kicker: 'SPECIAL EFFECTS FLEET',
    title: 'SERVICES & STAGE EFFECTS',
    subtitle:
      'Sparkular cold pyro, CO2 smoke jets, flame shows, laser domes, low fog, snow, flower showers, and glitter blasts.',
  },
  works: {
    kicker: 'PROVEN ACROSS INDIA',
    title: 'OUR WORKS & CELEBRITY ROSTER',
    subtitle:
      'Powering mega-concerts, live bands, destination weddings, and cultural festivals for India’s most celebrated artists.',
  },
  contact: {
    kicker: 'PADUBIDRI NH 66 • OPEN MON–SUN 9 AM – 11 PM',
    title: 'CONTACT US & WHATSAPP BOOKING',
    subtitle:
      'Message us directly on WhatsApp or call +91 87922 48494 / event.sfx0595@gmail.com.',
  },
};

function getPageFromHash(): PageId {
  const raw = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (
    raw === 'about' ||
    raw === 'menu' ||
    raw === 'services' ||
    raw === 'works' ||
    raw === 'contact'
  ) {
    return raw;
  }
  return 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() => getPageFromHash());
  const [reelOpen, setReelOpen] = useState<boolean>(false);
  const [selectedFx, setSelectedFx] = useState<string[]>([
    '01. Sparkular Show',
    '02. Smoke Jet',
    '08. Laser Show',
  ]);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getPageFromHash());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleSelectPage = (page: PageId) => {
    const targetHash = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setActivePage(page);
  };

  const handleToggleFx = (label: string) => {
    setSelectedFx((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const handleSetFxList = (labels: string[]) => {
    setSelectedFx(labels);
  };

  const handleSelectService = (label: string) => {
    setSelectedFx((prev) => (prev.includes(label) ? prev : [...prev, label]));
    handleSelectPage('contact');
  };

  const handleSelectPackage = (labels: string[]) => {
    setSelectedFx(labels);
    handleSelectPage('contact');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-background text-on-surface flex flex-col">
        <Header activePage={activePage} onSelectPage={handleSelectPage} />

        <main className="flex-1 w-full pt-20 bg-background">
          <AnimatePresence mode="wait">
            {activePage === 'home' ? (
              <motion.div
                key="page-home"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                className="flex flex-col w-full"
              >
                {/* 1. Hero Section (Dark Obsidian + WebGL Pyro Canvas) */}
                <HeroSection
                  onExploreServices={() => handleSelectPage('services')}
                  onOpenReel={() => setReelOpen(true)}
                />

                {/* 2. Crisp White Band: Services & Special Effects Fleet */}
                <CapabilitiesSection
                  variant="light"
                  limitCount={3}
                  onNavigate={handleSelectPage}
                  onSelectFxModule={handleSelectService}
                />

                {/* 3. Dark Obsidian Band: EVENT SFX IN ACTION (Controls-Only Video Showreel) */}
                <VideoReelSection
                  variant="dark"
                  onSelectFx={handleSelectService}
                  onNavigate={handleSelectPage}
                />

                {/* 4. Crisp White Band: The Menu — Effects Offered (01–12) */}
                <MenuPageSection
                  compactPreview
                  selectedFx={selectedFx}
                  onToggleFx={handleToggleFx}
                  onSetFxList={handleSetFxList}
                  onProceedToBook={() => handleSelectPage('contact')}
                  onOpenFullMenu={() => handleSelectPage('menu')}
                />

                {/* 5. Dark Obsidian Band: The Difference — Why Choose Event SFX */}
                <DifferenceSection onNavigate={handleSelectPage} />

                {/* 6. Crisp White Band: Our Works & Celebrity Roster */}
                <PortfolioSection compact onNavigate={handleSelectPage} />

                {/* 7. Dark Obsidian Bottom Showcase: 5+ Years Trust + Direct WhatsApp Booking */}
                <section className="w-full px-gutter lg:px-margin py-space-2xl bg-surface-container-lowest text-on-surface border-t border-white/[0.06] relative overflow-hidden">
                  <div className="absolute -right-24 -top-24 w-80 h-80 bg-primary-container/12 rounded-full blur-3xl pointer-events-none" />
                  <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
                    <ScrollReveal className="lg:col-span-7 space-y-5">
                      <span className="font-label-md text-label-md uppercase tracking-[0.2em] text-primary">
                        ABOUT EVENT FX • PADUBIDRI, KARNATAKA
                      </span>
                      <h2 className="font-headline-lg text-headline-lg uppercase text-on-surface">
                        5+ YEARS OF SAFE, MUSIC-SYNCED PYRO &amp; STAGE FX
                      </h2>
                      <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
                        Led by Sandesh Padubidri, Event FX delivers indoor-safe Sparkular fountains,
                        850 PSI CO2 smoke jets, RGB laser domes, and floral blasts for weddings,
                        college fests, and stadium concerts across India.
                      </p>

                      <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-1 max-w-lg">
                        <div className="p-3 sm:p-4 rounded-xl bg-surface-container border border-white/[0.08]">
                          <div className="font-headline-md text-lg sm:text-2xl font-bold text-primary-container tabular-nums">
                            5+ YRS
                          </div>
                          <div className="text-[11px] sm:text-xs text-on-surface-variant mt-1">
                            Stage Experience
                          </div>
                        </div>
                        <div className="p-3 sm:p-4 rounded-xl bg-surface-container border border-white/[0.08]">
                          <div className="font-headline-md text-lg sm:text-2xl font-bold text-white tabular-nums">
                            20+
                          </div>
                          <div className="text-[11px] sm:text-xs text-on-surface-variant mt-1">
                            Celebrity Acts
                          </div>
                        </div>
                        <div className="p-3 sm:p-4 rounded-xl bg-surface-container border border-white/[0.08]">
                          <div className="font-headline-md text-lg sm:text-2xl font-bold text-white tabular-nums">
                            1,500+
                          </div>
                          <div className="text-[11px] sm:text-xs text-on-surface-variant mt-1">
                            Events Powered
                          </div>
                        </div>
                      </div>

                      <div className="pt-2 flex flex-wrap gap-3">
                        <button
                          type="button"
                          onClick={() => handleSelectPage('about')}
                          className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-surface-container-high hover:bg-surface-bright border border-white/10 text-white font-label-md text-label-md uppercase tracking-wider transition-all cursor-pointer"
                        >
                          <span>About Us &amp; Safety</span>
                          <span className="material-symbols-outlined text-sm">arrow_forward</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSelectPage('contact')}
                          className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-primary-container hover:bg-secondary-container text-on-primary-container font-label-md text-label-md uppercase tracking-wider shadow-[0_0_20px_rgba(229,9,20,0.4)] transition-all cursor-pointer"
                        >
                          <span>Contact &amp; Booking</span>
                          <span className="material-symbols-outlined text-sm">bolt</span>
                        </button>
                      </div>
                    </ScrollReveal>

                    <ScrollReveal delay={0.08} className="lg:col-span-5">
                      <div className="p-space-xl rounded-2xl bg-surface-container border border-white/[0.1] shadow-2xl space-y-5">
                        <div className="space-y-1.5">
                          <span className="font-label-sm text-label-sm uppercase tracking-[0.2em] text-[#25D366]">
                            INSTANT BOOKING DESK
                          </span>
                          <h3 className="font-headline-md text-headline-md uppercase text-white">
                            BOOK ON WHATSAPP IN 1 CLICK
                          </h3>
                          <p className="font-body-sm text-body-sm text-on-surface-variant">
                            Open daily {EVENTFX_INFO.hours} at Anantha Towers, NH 66, Padubidri.
                          </p>
                        </div>

                        <div className="p-4 rounded-xl bg-surface-container-lowest border border-white/[0.06] flex items-center justify-between gap-3">
                          <div>
                            <div className="text-[11px] uppercase tracking-wider text-outline">
                              Direct Call / Dispatch
                            </div>
                            <div className="text-base sm:text-lg font-bold text-white tabular-nums mt-0.5">
                              {EVENTFX_INFO.phonePrimary}
                            </div>
                          </div>
                          <a
                            href={`tel:${EVENTFX_INFO.phonePrimary.replace(/\s+/g, '')}`}
                            className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-bold uppercase tracking-wider transition-colors whitespace-nowrap"
                          >
                            Call Now
                          </a>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3">
                          <a
                            href={`${EVENTFX_INFO.whatsappUrl}?text=${encodeURIComponent(
                              'Hi Event FX by Sandesh SFX! I would like to inquire about stage special effects for my upcoming event.'
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-[#0d0e12] font-bold text-xs uppercase tracking-wider shadow-[0_8px_22px_rgba(37,211,102,0.3)] transition-all whitespace-nowrap"
                          >
                            <span className="material-symbols-outlined text-base">chat</span>
                            <span>WhatsApp Now</span>
                          </a>
                          <a
                            href={EVENTFX_INFO.instagramUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-surface-container-high hover:bg-surface-bright border border-white/10 text-white font-bold text-xs uppercase tracking-wider transition-all whitespace-nowrap"
                          >
                            <span>{EVENTFX_INFO.instagram}</span>
                          </a>
                        </div>
                      </div>
                    </ScrollReveal>
                  </div>
                </section>
              </motion.div>
            ) : (
              <motion.div
                key={`page-${activePage}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col w-full"
              >
                {/* Standalone Page Hero Header */}
                <div className="w-full px-gutter lg:px-margin py-space-2xl bg-surface-container-lowest border-b border-white/[0.08] relative overflow-hidden">
                  <div className="absolute -right-24 -top-24 w-72 h-72 bg-primary-container/15 rounded-full blur-3xl pointer-events-none" />
                  <div className="relative z-10 max-w-5xl space-y-3">
                    <button
                      type="button"
                      onClick={() => handleSelectPage('home')}
                      className="inline-flex items-center gap-1.5 text-xs font-label-md uppercase tracking-wider text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-sm">arrow_back</span>
                      Back to Home
                    </button>
                    <div className="font-label-md text-label-md uppercase tracking-[0.2em] text-primary">
                      {PAGE_HEADERS[activePage].kicker}
                    </div>
                    <h1 className="font-headline-xl text-headline-xl uppercase text-on-surface">
                      {PAGE_HEADERS[activePage].title}
                    </h1>
                    <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl">
                      {PAGE_HEADERS[activePage].subtitle}
                    </p>
                  </div>
                </div>

                <Suspense fallback={<div className="w-full py-20 bg-surface" />}>
                  {activePage === 'about' && (
                    <>
                      <AboutSection
                        expanded
                        onNavigateServices={() => handleSelectPage('services')}
                      />
                      <DifferenceSection onNavigate={handleSelectPage} />
                    </>
                  )}

                  {activePage === 'menu' && (
                    <>
                      <MenuPageSection
                        selectedFx={selectedFx}
                        onToggleFx={handleToggleFx}
                        onSetFxList={handleSetFxList}
                        onProceedToBook={() => handleSelectPage('contact')}
                      />
                      <DifferenceSection onNavigate={handleSelectPage} />
                    </>
                  )}

                  {activePage === 'services' && (
                    <CapabilitiesSection
                      showPackages
                      onSelectFxModule={handleSelectService}
                      onSelectPackage={handleSelectPackage}
                    />
                  )}

                  {activePage === 'works' && (
                    <>
                      <PortfolioSection />
                      <VideoReelSection variant="dark" />
                    </>
                  )}

                  {activePage === 'contact' && (
                    <SpecBuilderSection selectedFx={selectedFx} onToggleFx={handleToggleFx} />
                  )}
                </Suspense>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <Suspense fallback={null}>
          {reelOpen && <TourReelModal open={reelOpen} onClose={() => setReelOpen(false)} />}
        </Suspense>

        <SocialToggleWidget />

        <Footer onSelectPage={handleSelectPage} />
      </div>
    </MotionConfig>
  );
}
