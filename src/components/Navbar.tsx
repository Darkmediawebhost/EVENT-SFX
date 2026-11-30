import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ScreenId } from '../types/sfx';

interface NavbarProps {
  activeScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  riderTotalCount: number;
}

const NAV_ITEMS: { id: ScreenId; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'console', label: 'Cue Console' },
  { id: 'systems', label: 'Rig Systems' },
  { id: 'tours', label: 'Tours' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeScreen,
  onNavigate,
  riderTotalCount,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (screen: ScreenId) => {
    onNavigate(screen);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#0b0c10]/90 backdrop-blur-md">
      <div className="max-w-[1360px] mx-auto px-5 md:px-12 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('overview')}
          className="font-display text-xl font-extrabold tracking-tight text-white hover:text-[#ffb4aa] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#e50914] focus-visible:outline-offset-4"
        >
          Event SFX
        </button>

        {/* Zone 2: 4 Single-line Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeScreen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#e50914] focus-visible:outline-offset-4 ${
                  isActive ? 'text-white' : 'text-[#9496a1] hover:text-white'
                }`}
              >
                {item.label}
                {item.id === 'tours' && riderTotalCount > 0 && (
                  <span className="ml-1.5 font-mono text-xs tabular-nums text-[#ffb4aa]">
                    ({riderTotalCount})
                  </span>
                )}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#e50914]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('tours')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded text-xs font-semibold tracking-[0.04em] bg-[#e50914] text-white hover:bg-[#ff3b30] laser-btn-glow transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
          >
            Book Production
          </button>
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded border border-white/10 text-[#e3e2e8] hover:border-[#ff3b30] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/[0.08] bg-[#121317] px-5 py-4 flex flex-col gap-2">
          {NAV_ITEMS.map((item) => {
            const isActive = activeScreen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`w-full text-left px-3 py-2.5 rounded text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#1f1f24] text-white border border-white/10'
                    : 'text-[#9496a1] hover:text-white'
                }`}
              >
                {item.label}
                {item.id === 'tours' && riderTotalCount > 0 ? ` (${riderTotalCount})` : ''}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => handleSelect('tours')}
            className="mt-2 w-full px-4 py-2.5 rounded text-xs font-semibold bg-[#e50914] text-white hover:bg-[#ff3b30] transition-colors cursor-pointer"
          >
            Book Production
          </button>
        </div>
      )}
    </header>
  );
};
