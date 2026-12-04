import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { SITE_MEDIA } from '../data/conciergeData';
import { Language, TRANSLATIONS } from '../i18n/translations';

interface HeroSectionProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  onDiscoverClick: () => void;
  onCreateExperienceClick: () => void;
}

export function HeroSection({
  language,
  onChangeLanguage,
  onDiscoverClick,
  onCreateExperienceClick,
}: HeroSectionProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoError, setVideoError] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);

  const t = TRANSLATIONS[language].hero;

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
    <section
      id="home"
      className="relative min-h-[600px] overflow-hidden border-b border-[#E6E1D8] bg-[#FAF8F4] lg:min-h-[680px]"
    >
      {/* Full-bleed background motion video with image fallback */}
      <div className="absolute inset-0">
        {!videoError ? (
          <video
            ref={videoRef}
            src={SITE_MEDIA.heroVideo}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster={SITE_MEDIA.hero.src}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onError={() => setVideoError(true)}
            aria-label={SITE_MEDIA.hero.alt[language]}
            className="h-full w-full object-cover object-center"
          />
        ) : !imageError ? (
          <img
            src={SITE_MEDIA.hero.src}
            alt={SITE_MEDIA.hero.alt[language]}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <div className="h-full w-full bg-[#EFECE6]" />
        )}

        {/* Luminous Alabaster editorial veil keeping the site bright and crisp */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#FAF8F4]/82 lg:bg-transparent lg:bg-gradient-to-r lg:from-[#FAF8F4]/96 lg:via-[#FAF8F4]/86 lg:to-[#FAF8F4]/18"
        />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto flex min-h-[600px] max-w-[1240px] flex-col justify-between px-6 pt-6 pb-14 lg:min-h-[680px] lg:px-10 lg:pt-8 lg:pb-16">
        {/* Clean top utility bar with FR / EN switcher */}
        <div className="flex items-center justify-between gap-4">
          <p className="text-xs font-medium tracking-[0.06em] uppercase text-[#57534E]">
            {t.kickerRight}
          </p>

          <div
            role="group"
            aria-label={t.languageLabel}
            className="inline-flex items-center rounded-md border border-[#E6E1D8] bg-white/95 p-0.5 shadow-xs backdrop-blur-xs"
          >
            {(['fr', 'en'] as const).map((langOption) => {
              const active = language === langOption;
              return (
                <button
                  key={langOption}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onChangeLanguage(langOption)}
                  className={`relative min-h-[32px] rounded px-3 py-1 text-xs font-semibold tracking-wide uppercase transition-colors duration-200 whitespace-nowrap cursor-pointer ${
                    active ? 'text-[#FAF8F4]' : 'text-[#57534E] hover:text-[#18181B]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="hero-lang-indicator"
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-0 rounded bg-[#18181B]"
                    />
                  )}
                  <span className="relative z-10">{langOption.toUpperCase()}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Left Editorial Lockup */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="my-auto max-w-xl space-y-6 py-12 lg:py-16"
        >
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#8A6B3F]">
            THE ART OF ORCHESTRATION
          </p>

          <h1
            className="font-serif text-4xl font-normal leading-[1.08] tracking-[-0.02em] text-[#18181B] sm:text-5xl lg:text-[3.75rem]"
            style={{ textWrap: 'balance' }}
          >
            {t.headline}
          </h1>

          <p className="max-w-lg text-base leading-[1.7] text-[#3F3F46] sm:text-lg">
            {t.intro}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={onCreateExperienceClick}
              className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-md bg-[#18181B] px-6 py-3 text-sm font-medium text-[#FAF8F4] transition-colors duration-200 hover:bg-[#8A6B3F] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{t.primaryCta}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={onDiscoverClick}
              className="min-h-[48px] rounded-md border border-[#D6D0C4] bg-white/95 px-5 py-3 text-sm font-medium text-[#18181B] backdrop-blur-xs transition-colors duration-200 hover:border-[#18181B] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.secondaryCta}
            </button>
          </div>
        </motion.div>

        {/* Bottom bar with subtle video play/pause control */}
        <div className="flex items-center justify-between gap-4">
          <span className="font-serif text-xs italic tracking-wide text-[#57534E]">
            Monte-Carlo · French Riviera
          </span>

          {!videoError && (
            <button
              type="button"
              onClick={handleTogglePlayback}
              aria-label={isPlaying ? t.pauseVideo : t.playVideo}
              className="inline-flex min-h-[36px] items-center gap-2 rounded-md border border-[#E6E1D8] bg-white/90 px-3 py-1.5 text-xs font-medium text-[#18181B] shadow-xs backdrop-blur-xs transition-colors duration-150 hover:border-[#18181B] hover:bg-white cursor-pointer"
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
    </section>
  );
}
