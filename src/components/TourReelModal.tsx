import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { VIDEO_REELS } from '../data/eventFxData';

interface TourReelModalProps {
  open: boolean;
  onClose: () => void;
}

export const TourReelModal: React.FC<TourReelModalProps> = ({ open, onClose }) => {
  const [activeReelIdx, setActiveReelIdx] = useState(0);
  const currentReel = VIDEO_REELS[activeReelIdx];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-gutter bg-surface-container-lowest/90 backdrop-blur-xl"
          id="reel-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Event SFX Live Showreel Player"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg bg-surface-container border border-white/10 rounded-2xl p-space-lg flex flex-col gap-space-md shadow-[0_0_50px_rgba(229,9,20,0.35)]"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-space-xs">
                <span className="w-2.5 h-2.5 rounded-full bg-primary-container animate-pulse" />
                <span className="font-label-md text-label-md uppercase tracking-wider text-on-surface">
                  Event SFX Master Showreel • {currentReel.number}. {currentReel.title}
                </span>
              </div>
              <button
                type="button"
                aria-label="Close tour reel modal"
                onClick={onClose}
                className="p-2 text-on-surface-variant hover:text-on-surface cursor-pointer"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="relative mx-auto h-[min(68vh,720px)] aspect-[9/16] w-auto max-w-full rounded-xl overflow-hidden bg-surface-container-lowest">
              <video
                key={currentReel.id}
                src={currentReel.videoUrl}
                poster={currentReel.posterUrl || undefined}
                autoPlay
                muted
                loop
                playsInline
                controls
                className="w-full h-full object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {VIDEO_REELS.map((reel, idx) => (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => setActiveReelIdx(idx)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    idx === activeReelIdx
                      ? 'bg-primary-container text-white'
                      : 'bg-surface-container-high text-on-surface-variant hover:text-white'
                  }`}
                >
                  {reel.number}. {reel.title}
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
