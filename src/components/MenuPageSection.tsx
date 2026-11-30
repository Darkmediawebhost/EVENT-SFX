import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import { EVENTFX_INFO, MENU_EFFECTS } from '../data/eventFxData';

interface MenuPageSectionProps {
  selectedFx: string[];
  onToggleFx: (label: string) => void;
  onSetFxList: (labels: string[]) => void;
  onProceedToBook: () => void;
  compactPreview?: boolean;
  onOpenFullMenu?: () => void;
}

export const MenuPageSection: React.FC<MenuPageSectionProps> = ({
  selectedFx,
  onToggleFx,
  onSetFxList,
  onProceedToBook,
  compactPreview = false,
  onOpenFullMenu,
}) => {
  const getLabel = (num: string, title: string) => `${num}. ${title}`;

  const whatsappMenuHref = useMemo(() => {
    const listText =
      selectedFx.length > 0
        ? `Selected Effects:\n- ${selectedFx.join('\n- ')}`
        : 'I would like to inquire about your special effects menu (01–12).';

    return `${EVENTFX_INFO.whatsappUrl}?text=${encodeURIComponent(
      `Hi Event SFX (Sandesh SFX),\n${listText}`
    )}`;
  }, [selectedFx]);

  return (
    <section
      id="the-menu"
      className="w-full px-gutter lg:px-margin py-space-2xl bg-white text-[#121317] scroll-mt-20"
    >
      {/* Simple Clean Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-7 border-b border-black/10"
      >
        <div className="space-y-1.5">
          <span className="font-label-md text-label-md uppercase tracking-[0.22em] text-[#e50914]">
            THE MENU
          </span>
          <h2 className="font-headline-lg text-headline-lg uppercase text-[#121317]">
            EFFECTS OFFERED
          </h2>
          <p className="font-body-md text-sm sm:text-base text-[#4b5563] max-w-xl">
            Tap any effect below to select it for your event, then send your list on WhatsApp.
          </p>
        </div>

        {compactPreview && onOpenFullMenu && (
          <button
            type="button"
            onClick={onOpenFullMenu}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#e50914] hover:bg-[#c5020b] text-white font-label-md text-xs font-bold uppercase tracking-wider shadow-[0_6px_20px_rgba(229,9,20,0.25)] transition-all cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Open Full Menu</span>
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        )}
      </motion.div>

      {/* Clean 01–12 Effects Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
        {MENU_EFFECTS.map((item, idx) => {
          const label = getLabel(item.number, item.title);
          const isSelected = selectedFx.includes(label);

          return (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.28, delay: Math.min(idx * 0.025, 0.2) }}
              onClick={() => onToggleFx(label)}
              aria-pressed={isSelected}
              className={`group text-left flex items-center justify-between gap-3 p-4 sm:p-5 rounded-xl border transition-all cursor-pointer ${
                isSelected
                  ? 'bg-[#0d0e12] text-white border-[#e50914] shadow-[0_12px_28px_rgba(229,9,20,0.18)]'
                  : 'bg-[#f7f7f9] text-[#121317] border-black/[0.08] hover:border-[#e50914]/50 hover:bg-white hover:shadow-sm'
              }`}
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span
                  className={`font-headline-md text-2xl font-extrabold tabular-nums shrink-0 ${
                    isSelected ? 'text-[#ff453a]' : 'text-[#e50914]'
                  }`}
                >
                  {item.number}
                </span>

                <div className="min-w-0">
                  <h3
                    className={`font-headline-sm text-base sm:text-lg font-bold truncate ${
                      isSelected ? 'text-white' : 'text-[#121317]'
                    }`}
                  >
                    {item.title}
                  </h3>
                  {!compactPreview && (
                    <p
                      className={`text-xs truncate mt-0.5 ${
                        isSelected ? 'text-[#c7c7d1]' : 'text-[#6b7280]'
                      }`}
                    >
                      {item.venue}
                    </p>
                  )}
                </div>
              </div>

              <div
                className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                  isSelected
                    ? 'bg-[#e50914] text-white'
                    : 'bg-white border border-black/[0.08] text-[#374151] group-hover:bg-[#e50914] group-hover:text-white group-hover:border-[#e50914]'
                }`}
              >
                <span className="material-symbols-outlined text-lg">
                  {isSelected ? 'check' : item.icon}
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Simple Bottom Action Bar */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.35 }}
        className="mt-7 p-4 sm:p-5 rounded-2xl bg-[#0d0e12] text-white border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="flex items-center gap-3">
          <span className="w-2.5 h-2.5 rounded-full bg-[#e50914] shrink-0" />
          <span className="text-sm font-semibold tabular-nums">
            {selectedFx.length > 0
              ? `${selectedFx.length} Effect${selectedFx.length > 1 ? 's' : ''} Selected`
              : 'No effects selected yet — tap cards above'}
          </span>
          {selectedFx.length > 0 && (
            <button
              type="button"
              onClick={() => onSetFxList([])}
              className="text-xs font-semibold text-[#ffb4aa] hover:text-white underline underline-offset-2 cursor-pointer ml-1"
            >
              Clear
            </button>
          )}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
          <a
            href={whatsappMenuHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-[#07190e] font-label-md text-xs font-extrabold uppercase tracking-wider transition-colors"
          >
            <span>Send List on WhatsApp</span>
            <span className="material-symbols-outlined text-base">chat</span>
          </a>

          <button
            type="button"
            onClick={onProceedToBook}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#e50914] hover:bg-[#c5020b] text-white font-label-md text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
          >
            <span>Contact Us</span>
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>
      </motion.div>
    </section>
  );
};
