import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { VIDEO_REELS, VideoReelItem } from '../data/eventFxData';

interface VideoReelSectionProps {
  variant?: 'light' | 'dark';
  onSelectFx?: (label: string) => void;
  onNavigate?: (page: 'home' | 'about' | 'menu' | 'services' | 'works' | 'contact') => void;
}

interface ReelCardProps {
  reel: VideoReelItem;
  slot: 'left' | 'center' | 'right';
  isSectionInView: boolean;
  isMuted: boolean;
  isManualPaused: boolean;
  onActivate: () => void;
  onToggleMute: (e: React.MouseEvent) => void;
  onTogglePlay: (e: React.MouseEvent) => void;
}

const ReelCard: React.FC<ReelCardProps> = ({
  reel,
  slot,
  isSectionInView,
  isMuted,
  isManualPaused,
  onActivate,
  onToggleMute,
  onTogglePlay,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const isCenter = slot === 'center';

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    vid.loop = true;
    vid.muted = isMuted;

    // Only play center video when section is actually visible in viewport
    if (isCenter && isSectionInView && !isManualPaused) {
      const playPromise = vid.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          vid.muted = true;
          vid.play().catch(() => {});
        });
      }
    } else {
      vid.pause();
    }
  }, [isCenter, isSectionInView, isMuted, isManualPaused]);

  return (
    <motion.div
      layout
      onClick={!isCenter ? onActivate : undefined}
      animate={{
        scale: isCenter ? 1 : 0.9,
        opacity: isCenter ? 1 : 0.62,
      }}
      whileHover={!isCenter ? { scale: 0.94, opacity: 0.9 } : undefined}
      transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
      className={`relative rounded-2xl overflow-hidden bg-[#0d0e12] border transition-shadow ${
        isCenter
          ? 'w-[min(100%,340px)] z-20 border-[#e50914]/80 shadow-[0_18px_48px_rgba(229,9,20,0.24)]'
          : 'hidden md:block w-[200px] lg:w-[220px] z-10 border-black/15 shadow-lg cursor-pointer'
      }`}
    >
      <div className="relative aspect-[9/16] w-full bg-[#0d0e12]">
        <video
          ref={videoRef}
          src={reel.videoUrl}
          poster={reel.posterUrl || undefined}
          autoPlay={isCenter}
          muted={isMuted}
          loop
          playsInline
          preload={isCenter ? 'auto' : 'metadata'}
          aria-label={reel.title}
          className={`w-full h-full object-cover transition-all duration-500 ${
            isCenter ? 'brightness-100' : 'brightness-55 saturate-75'
          }`}
        />

        {/* Center Video: Controls Only (Play/Pause & Mute/Unmute) */}
        {isCenter && (
          <div className="absolute bottom-3 right-3 sm:bottom-3.5 sm:right-3.5 flex items-center gap-2 z-10">
            <button
              type="button"
              onClick={onTogglePlay}
              aria-label={isManualPaused ? 'Play video' : 'Pause video'}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#0d0e12]/80 hover:bg-[#e50914] border border-white/20 flex items-center justify-center text-white backdrop-blur-md transition-colors cursor-pointer shadow-lg"
            >
              <span className="material-symbols-outlined text-lg sm:text-xl">
                {isManualPaused ? 'play_arrow' : 'pause'}
              </span>
            </button>
            <button
              type="button"
              onClick={onToggleMute}
              aria-label={isMuted ? 'Unmute video' : 'Mute video'}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#0d0e12]/80 hover:bg-[#e50914] border border-white/20 flex items-center justify-center text-white backdrop-blur-md transition-colors cursor-pointer shadow-lg"
            >
              <span className="material-symbols-outlined text-lg sm:text-xl">
                {isMuted ? 'volume_off' : 'volume_up'}
              </span>
            </button>
          </div>
        )}

        {/* Side Paused Videos: Play Icon Control Only */}
        {!isCenter && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-12 h-12 rounded-full bg-[#0d0e12]/75 border border-white/25 flex items-center justify-center text-white shadow-xl backdrop-blur-sm">
              <span className="material-symbols-outlined text-2xl">play_arrow</span>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export const VideoReelSection: React.FC<VideoReelSectionProps> = ({ variant = 'light' }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const [centerIdx, setCenterIdx] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [isManualPaused, setIsManualPaused] = useState(false);
  const [isSectionInView, setIsSectionInView] = useState(true);

  const isDark = variant === 'dark';
  const total = VIDEO_REELS.length;
  const leftIdx = (centerIdx - 1 + total) % total;
  const rightIdx = (centerIdx + 1) % total;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        setIsSectionInView(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const visibleSlots: { reel: VideoReelItem; index: number; slot: 'left' | 'center' | 'right' }[] = [
    { reel: VIDEO_REELS[leftIdx], index: leftIdx, slot: 'left' },
    { reel: VIDEO_REELS[centerIdx], index: centerIdx, slot: 'center' },
    { reel: VIDEO_REELS[rightIdx], index: rightIdx, slot: 'right' },
  ];

  const handleGoTo = (idx: number) => {
    setCenterIdx(idx);
    setIsManualPaused(false);
  };

  const handlePrev = () => handleGoTo((centerIdx - 1 + total) % total);
  const handleNext = () => handleGoTo((centerIdx + 1) % total);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const deltaX = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(deltaX) > 45) {
      if (deltaX < 0) handleNext();
      else handlePrev();
    }
  };

  return (
    <section
      ref={sectionRef}
      id="live-video-reels"
      className={`w-full px-gutter lg:px-margin py-space-2xl scroll-mt-20 overflow-hidden ${
        isDark
          ? 'bg-surface text-on-surface border-t border-white/[0.06]'
          : 'bg-white text-[#121317]'
      }`}
    >
      {/* Clean Header with Carousel Navigation Controls */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="flex items-center justify-between gap-space-md mb-6 sm:mb-space-xl"
      >
        <h2
          className={`font-headline-lg text-headline-lg uppercase ${
            isDark ? 'text-on-surface' : 'text-[#121317]'
          }`}
        >
          EVENT SFX IN ACTION
        </h2>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous video"
            className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
              isDark
                ? 'bg-surface-container-low hover:bg-surface-container-high text-white border-white/15'
                : 'bg-[#f4f4f7] hover:bg-[#121317] hover:text-white border-black/10'
            }`}
          >
            <span className="material-symbols-outlined text-xl">arrow_back</span>
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next video"
            className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
              isDark
                ? 'bg-surface-container-low hover:bg-[#e50914] text-white border-white/15'
                : 'bg-[#f4f4f7] hover:bg-[#e50914] hover:text-white border-black/10'
            }`}
          >
            <span className="material-symbols-outlined text-xl">arrow_forward</span>
          </button>
        </div>
      </motion.div>

      {/* 3-Video Stage with Mobile Swipe Support */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1, margin: '0px 0px -30px 0px' }}
        transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="flex items-center justify-center gap-3 sm:gap-5 touch-pan-y"
      >
        {visibleSlots.map(({ reel, index, slot }) => (
          <ReelCard
            key={reel.id}
            reel={reel}
            slot={slot}
            isSectionInView={isSectionInView}
            isMuted={isMuted}
            isManualPaused={isManualPaused}
            onActivate={() => handleGoTo(index)}
            onToggleMute={(e) => {
              e.stopPropagation();
              setIsMuted((prev) => !prev);
            }}
            onTogglePlay={(e) => {
              e.stopPropagation();
              setIsManualPaused((prev) => !prev);
            }}
          />
        ))}
      </motion.div>

      {/* Minimal Dot Controls Only */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.4, delay: 0.14 }}
        className="mt-5 sm:mt-space-lg flex items-center justify-center gap-2.5"
      >
        {VIDEO_REELS.map((item, idx) => {
          const active = idx === centerIdx;
          return (
            <button
              key={item.id}
              type="button"
              aria-label={`Play reel ${idx + 1}`}
              onClick={() => handleGoTo(idx)}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                active
                  ? 'w-9 bg-[#e50914]'
                  : isDark
                  ? 'w-2.5 bg-white/25 hover:bg-white/55'
                  : 'w-2.5 bg-black/20 hover:bg-black/45'
              }`}
            />
          );
        })}
      </motion.div>
    </section>
  );
};
