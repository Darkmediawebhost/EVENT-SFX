import React, { useState } from 'react';
import { EVENTFX_INFO, PageId } from '../data/eventFxData';
import { ScrollReveal } from './ScrollReveal';

interface FooterProps {
  onSelectPage: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectPage }) => {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="w-full bg-surface-container-lowest text-on-surface border-t border-white/[0.06]">
      <div className="w-full px-gutter lg:px-margin pt-space-2xl pb-space-xl">
        <ScrollReveal className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-space-xl mb-space-2xl">
          <div className="lg:col-span-4 flex flex-col gap-space-md">
            <div className="flex items-center">
              {!logoError ? (
                <img
                  src="/assets/aistudio/Event_SFX_-_Footer_Logo_2e5e00e2.png"
                  alt="Event SFX — Event Special Effects, A Unit of Saiash Group"
                  onError={() => setLogoError(true)}
                  className="h-14 sm:h-16 w-auto object-contain"
                />
              ) : (
                <span className="font-headline-sm text-headline-sm uppercase text-on-surface">
                  EVENT <span className="text-primary-container">FX</span>
                </span>
              )}
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-sm">
              Event FX (by Sandesh SFX), backed by {EVENTFX_INFO.established} of live stage
              experience. Turning weddings, concerts, and festivals into unforgettable spectacles
              with safe, music-synchronized special effects.
            </p>
            <div className="flex items-center gap-space-md pt-space-xs">
              <div className="px-space-sm py-1 rounded bg-surface-container-high font-label-sm text-label-sm text-primary uppercase">
                5+ Years • Sandesh SFX
              </div>
              <div className="px-space-sm py-1 rounded bg-surface-container-high font-label-sm text-label-sm text-primary uppercase">
                Safety-First Pyro
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-space-sm">
            <span className="font-label-lg text-label-lg uppercase tracking-wider text-primary">
              Pages
            </span>
            <ul className="flex flex-col gap-space-xs font-body-sm text-body-sm text-on-surface-variant">
              {(
                [
                  { label: 'Home Showcase', page: 'home' },
                  { label: 'About Us', page: 'about' },
                  { label: 'The Menu (01–12)', page: 'menu' },
                  { label: 'Services', page: 'services' },
                  { label: 'Our Works', page: 'works' },
                  { label: 'Contact Us', page: 'contact' },
                ] as { label: string; page: PageId }[]
              ).map((item) => (
                <li key={item.page}>
                  <button
                    type="button"
                    onClick={() => onSelectPage(item.page)}
                    className="hover:text-on-surface transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-space-sm">
            <span className="font-label-lg text-label-lg uppercase tracking-wider text-primary">
              The Menu Highlights
            </span>
            <ul className="flex flex-col gap-space-xs font-body-sm text-body-sm text-on-surface-variant">
              {[
                'Sparkular Show & Flame Show',
                'Smoke Jet & Low Fog',
                'Flower Shower & Paper Shower',
                'Paper Gun & Ribbon Blast',
                'Glitter Blast & Snow',
                'Laser Show & Laser Dome',
              ].map((fx) => (
                <li
                  key={fx}
                  onClick={() => onSelectPage('menu')}
                  className="hover:text-on-surface transition-colors cursor-pointer"
                >
                  {fx}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-space-sm">
            <span className="font-label-lg text-label-lg uppercase tracking-wider text-primary">
              Padubidri HQ &amp; Booking
            </span>
            <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
              {EVENTFX_INFO.address}
              <br />
              Phone: {EVENTFX_INFO.phonePrimary} / {EVENTFX_INFO.phoneSecondary}
              <br />
              Email: {EVENTFX_INFO.email}
              <br />
              {EVENTFX_INFO.hours}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-space-xs">
              <a
                href={EVENTFX_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#25D366]/15 border border-[#25D366]/40 text-xs font-semibold text-[#4ade80] hover:bg-[#25D366] hover:text-white transition-colors"
              >
                <span>WhatsApp</span>
              </a>
              <a
                href={EVENTFX_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#e1306c]/15 border border-[#e1306c]/40 text-xs font-semibold text-[#ff7ab8] hover:bg-[#e1306c] hover:text-white transition-colors"
              >
                <span>IG {EVENTFX_INFO.instagram}</span>
              </a>
            </div>
          </div>
        </ScrollReveal>

        <div className="pt-space-lg border-t border-white/[0.06] flex flex-col md:flex-row items-center justify-between gap-space-md bg-surface-container-lowest">
          <p className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant">
            © {new Date().getFullYear()} EVENT FX BY SANDESH SFX. ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center gap-space-lg font-label-sm text-label-sm uppercase text-on-surface-variant">
            <button
              type="button"
              onClick={() => onSelectPage('menu')}
              className="hover:text-on-surface transition-colors cursor-pointer"
            >
              12-Effect Menu
            </button>
            <button
              type="button"
              onClick={() => onSelectPage('about')}
              className="hover:text-on-surface transition-colors cursor-pointer"
            >
              Why Choose Us
            </button>
            <button
              type="button"
              onClick={() => onSelectPage('works')}
              className="hover:text-on-surface transition-colors cursor-pointer"
            >
              Artist Portfolio
            </button>
            <button
              type="button"
              onClick={() => onSelectPage('contact')}
              className="hover:text-on-surface transition-colors cursor-pointer"
            >
              Direct Booking
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
