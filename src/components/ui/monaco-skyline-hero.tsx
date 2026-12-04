import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, ArrowRight, Pause, Play } from 'lucide-react';

export interface MonacoSkylineHeroProps {
  videoSrc: string;
  posterSrc: string;
  imageAlt: string;
  kicker: string;
  headline: string;
  intro: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  scrollHintLabel: string;
  pauseVideoLabel: string;
  playVideoLabel: string;
  onPrimaryCtaClick: () => void;
  onSecondaryCtaClick: () => void;
}

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

export function MonacoSkylineHero({
  videoSrc,
  posterSrc,
  imageAlt,
  kicker,
  headline,
  intro,
  primaryCtaLabel,
  secondaryCtaLabel,
  scrollHintLabel,
  pauseVideoLabel,
  playVideoLabel,
  onPrimaryCtaClick,
  onSecondaryCtaClick,
}: MonacoSkylineHeroProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaLayerRef = useRef<HTMLDivElement>(null);
  const editorialRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const [videoError, setVideoError] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion) return;

    let rafId = 0;

    const updateOnScroll = () => {
      const wrapper = wrapperRef.current;
      if (!wrapper) return;

      const rect = wrapper.getBoundingClientRect();
      const totalScrollable = Math.max(1, wrapper.offsetHeight - window.innerHeight);
      const rawProgress = clamp(-rect.top / totalScrollable, 0, 1);

      if (mediaLayerRef.current) {
        mediaLayerRef.current.style.transform = `scale(${1 + rawProgress * 0.06})`;
      }

      if (editorialRef.current) {
        const fadeOut = 1 - clamp(rawProgress * 0.85, 0, 0.72);
        editorialRef.current.style.opacity = String(fadeOut);
        editorialRef.current.style.transform = `translateY(${rawProgress * -22}px)`;
      }

      if (hintRef.current) {
        hintRef.current.style.opacity = rawProgress > 0.06 ? '0' : '0.85';
      }

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${rawProgress})`;
      }
    };

    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateOnScroll);
    };

    updateOnScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const handleTogglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play().catch(() => {});
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div ref={wrapperRef} className="relative h-[125dvh] sm:h-[135dvh] border-b border-[#ECE7DF]">
      <div className="sticky top-16 h-[calc(100dvh-4rem)] min-h-[480px] w-full overflow-hidden bg-[#FAF8F4]">
        {/* Full-bleed Monaco motion video with gentle scroll parallax (no body lock) */}
        <div
          ref={mediaLayerRef}
          className="absolute inset-0 will-change-transform transition-transform duration-75 ease-out"
        >
          {!videoError ? (
            <video
              ref={videoRef}
              src={videoSrc}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster={posterSrc}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onError={() => setVideoError(true)}
              aria-label={imageAlt}
              className="h-full w-full object-cover object-center"
            />
          ) : !imageError ? (
            <img
              src={posterSrc}
              alt={imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover object-center"
            />
          ) : (
            <div className="h-full w-full bg-[#EFECE6]" />
          )}

          {/* Soft alabaster editorial veil keeping typography clear */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#FAF8F4]/78 lg:bg-transparent lg:bg-gradient-to-r lg:from-[#FAF8F4]/94 lg:via-[#FAF8F4]/80 lg:to-[#FAF8F4]/18"
          />
        </div>

        {/* Foreground Content */}
        <div className="relative z-10 mx-auto flex h-full max-w-[1240px] flex-col justify-between px-4 pt-10 pb-8 sm:px-6 sm:pt-14 sm:pb-10 lg:px-10 lg:pt-16 lg:pb-12">
          <div
            ref={editorialRef}
            className="my-auto max-w-xl will-change-transform"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-5"
            >
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#8A6B3F]">
                {kicker}
              </p>

              <h1
                className="font-serif text-3xl font-normal leading-[1.12] tracking-[-0.02em] text-[#18181B] sm:text-5xl lg:text-[3.5rem]"
                style={{ textWrap: 'balance' }}
              >
                {headline}
              </h1>

              <p className="max-w-lg text-sm leading-[1.7] text-[#3F3F46] sm:text-base lg:text-lg">
                {intro}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={onPrimaryCtaClick}
                  className="group inline-flex min-h-[46px] items-center gap-2.5 rounded-lg bg-[#18181B] px-6 py-2.5 text-xs font-medium text-[#FAF8F4] transition-colors duration-200 hover:bg-[#8A6B3F] whitespace-nowrap sm:min-h-[48px] sm:text-sm cursor-pointer"
                >
                  <span>{primaryCtaLabel}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>

                <button
                  type="button"
                  onClick={onSecondaryCtaClick}
                  className="min-h-[46px] rounded-lg border border-[#D6D0C4] bg-white/85 px-5 py-2.5 text-xs font-medium text-[#18181B] backdrop-blur-xs transition-colors duration-200 hover:border-[#18181B] hover:bg-white whitespace-nowrap sm:min-h-[48px] sm:text-sm cursor-pointer"
                >
                  {secondaryCtaLabel}
                </button>
              </div>
            </motion.div>
          </div>

          {/* Bottom Utility Row: Subtle Scroll Cue + Discreet Video Play/Pause */}
          <div className="flex items-end justify-between gap-4 pt-4">
            <div
              ref={hintRef}
              className="hidden items-center gap-2 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#57534E] transition-opacity duration-300 sm:inline-flex"
            >
              <span>{scrollHintLabel}</span>
              <ArrowDown className="h-3.5 w-3.5 text-[#8A6B3F]" aria-hidden="true" />
            </div>

            <div className="ml-auto">
              {!videoError && (
                <button
                  type="button"
                  onClick={handleTogglePlayback}
                  aria-label={isPlaying ? pauseVideoLabel : playVideoLabel}
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-[#E6E1D8] bg-white/85 px-3 py-1.5 text-xs font-medium text-[#18181B] shadow-xs backdrop-blur-xs transition-colors duration-150 hover:bg-white cursor-pointer"
                >
                  {isPlaying ? (
                    <Pause className="h-3.5 w-3.5 text-[#8A6B3F]" aria-hidden="true" />
                  ) : (
                    <Play className="h-3.5 w-3.5 text-[#8A6B3F]" aria-hidden="true" />
                  )}
                  <span>{isPlaying ? 'Pause' : 'Play'}</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Hairline Champagne Scroll Progress Bar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 left-0 z-20 h-[2px] bg-[#E6E1D8]"
        >
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left bg-[#8A6B3F] will-change-transform"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
      </div>
    </div>
  );
}
