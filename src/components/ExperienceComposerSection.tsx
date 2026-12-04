import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Compass,
  Minus,
  Pause,
  PencilLine,
  Play,
  Plus,
  Users,
} from 'lucide-react';
import { CategoryId, EXPERIENCE_CATEGORIES } from '../data/conciergeData';
import { Language, TRANSLATIONS } from '../i18n/translations';
import {
  ComposedProposal,
  ComposerInput,
  ValidationResult,
  getTodayISO,
  validateComposerInput,
} from '../utils/proposalEngine';

interface ExperienceComposerSectionProps {
  language: Language;
  input: ComposerInput;
  proposal: ComposedProposal | null;
  onChangeLanguage: (lang: Language) => void;
  onBackToHome: () => void;
  onChangeInput: (updater: (prev: ComposerInput) => ComposerInput) => void;
  onGenerateProposal: () => boolean;
  onModifyCriteria: () => void;
  onContactWithProposal: (proposal: ComposedProposal) => void;
}

export function ExperienceComposerSection({
  language,
  input,
  proposal,
  onChangeLanguage,
  onBackToHome,
  onChangeInput,
  onGenerateProposal,
  onModifyCriteria,
  onContactWithProposal,
}: ExperienceComposerSectionProps) {
  const [validation, setValidation] = useState<ValidationResult | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [failedTeaserVideos, setFailedTeaserVideos] = useState<Record<string, boolean>>({});
  const [isTeaserPlaying, setIsTeaserPlaying] = useState(true);
  const teaserVideoRef = useRef<HTMLVideoElement>(null);

  const t = TRANSLATIONS[language].composer;
  const todayISO = getTodayISO();
  const activeCategory =
    EXPERIENCE_CATEGORIES.find((category) => category.id === input.categoryId) ?? null;

  useEffect(() => {
    if (validation && !validation.valid) {
      setValidation(validateComposerInput(input, language));
    }
  }, [language]);

  useEffect(() => {
    if (!activeCategory || proposal) return;
    setIsTeaserPlaying(true);

    const rafId = window.requestAnimationFrame(() => {
      const video = teaserVideoRef.current;
      if (video) {
        video.muted = true;
        video.currentTime = 0;
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {
            setIsTeaserPlaying(false);
          });
        }
      }
    });

    return () => window.cancelAnimationFrame(rafId);
  }, [activeCategory?.id, proposal]);

  const markImageFailed = (key: string) => {
    setFailedImages((prev) => ({ ...prev, [key]: true }));
  };

  const formatAddOnIncrement = (amount: number) =>
    `+${new Intl.NumberFormat(language === 'fr' ? 'fr-FR' : 'en-US', {
      style: 'currency',
      currency: 'EUR',
      maximumFractionDigits: 0,
    }).format(amount)}`;

  const handleSelectCategory = (categoryId: CategoryId | null) => {
    if (!categoryId) {
      onChangeInput((prev) => ({
        ...prev,
        categoryId: null,
        selectedAddOnIds: [],
        durationId: '',
      }));
      setValidation(null);
      return;
    }

    const category = EXPERIENCE_CATEGORIES.find((c) => c.id === categoryId)!;
    onChangeInput((prev) => {
      const stillValidDuration = category.durations.some((d) => d.id === prev.durationId);
      const isDifferentCategory = prev.categoryId !== categoryId;
      return {
        ...prev,
        categoryId,
        selectedAddOnIds: isDifferentCategory ? [] : prev.selectedAddOnIds,
        durationId: stillValidDuration ? prev.durationId : category.durations[0].id,
      };
    });
    setValidation(null);
  };

  const handleToggleAddOn = (serviceId: string) => {
    onChangeInput((prev) => {
      const exists = prev.selectedAddOnIds.includes(serviceId);
      return {
        ...prev,
        selectedAddOnIds: exists
          ? prev.selectedAddOnIds.filter((id) => id !== serviceId)
          : [...prev.selectedAddOnIds, serviceId],
      };
    });
  };

  const handleToggleTeaserPlayback = () => {
    const video = teaserVideoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play().catch(() => {});
      setIsTeaserPlaying(true);
    } else {
      video.pause();
      setIsTeaserPlaying(false);
    }
  };

  const handleGuestStep = (delta: number) => {
    const current = Number(input.guestsRaw);
    const base = Number.isNaN(current) || current < 1 ? 2 : Math.floor(current);
    const next = Math.max(1, Math.min(30, base + delta));
    onChangeInput((prev) => ({ ...prev, guestsRaw: String(next) }));
    setValidation(null);
  };

  const handleCompose = () => {
    const result = validateComposerInput(input, language);
    if (!result.valid) {
      setValidation(result);
      return;
    }

    const ok = onGenerateProposal();
    if (!ok) {
      setValidation(validateComposerInput(input, language));
      return;
    }

    setValidation(null);

    window.requestAnimationFrame(() => {
      const el = document.getElementById('composer-stage');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const handleModify = () => {
    onModifyCriteria();
    window.requestAnimationFrame(() => {
      const el = document.getElementById('composer-stage');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  return (
    <section
      id="create-experience"
      aria-labelledby="composer-heading"
      className="min-h-[calc(100vh-64px)] border-b border-[#E6E1D8] bg-[#F2EFE9] pt-8 pb-20 lg:pt-10 lg:pb-24"
    >
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        {/* Top Utility Bar for Dedicated Composer View */}
        <div className="flex items-center justify-between gap-4 pb-6">
          <button
            type="button"
            onClick={onBackToHome}
            className="inline-flex min-h-[36px] items-center gap-2 text-xs font-medium text-[#57534E] transition-colors hover:text-[#18181B] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.backToHome}</span>
          </button>

          <div
            role="group"
            aria-label={TRANSLATIONS[language].hero.languageLabel}
            className="inline-flex items-center rounded-md border border-[#E6E1D8] bg-white p-0.5 shadow-xs"
          >
            {(['fr', 'en'] as const).map((langOption) => {
              const active = language === langOption;
              return (
                <button
                  key={langOption}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onChangeLanguage(langOption)}
                  className={`min-h-[30px] rounded px-2.5 py-1 text-xs font-semibold uppercase transition-colors cursor-pointer ${
                    active ? 'bg-[#18181B] text-[#FAF8F4]' : 'text-[#57534E] hover:text-[#18181B]'
                  }`}
                >
                  {langOption.toUpperCase()}
                </button>
              );
            })}
          </div>
        </div>

        {/* Section Header */}
        <div className="max-w-2xl space-y-2.5 pb-8">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#8A6B3F]">
            {activeCategory ? `${activeCategory.index} · ${activeCategory.name[language]}` : `${t.kickerLeft} · ${t.kickerRight}`}
          </p>

          <h1
            id="composer-heading"
            className="font-serif text-3xl font-medium leading-tight text-[#18181B] sm:text-4xl lg:text-[2.75rem]"
            style={{ textWrap: 'balance' }}
          >
            {activeCategory ? activeCategory.teaserHeadline[language] : t.title}
          </h1>

          <p className="text-base leading-[1.65] text-[#57534E]">
            {activeCategory ? activeCategory.teaserDescription[language] : t.intro}
          </p>
        </div>

        {/* Light Workspace Card */}
        <div id="composer-stage">
          <AnimatePresence mode="wait">
            {!proposal ? (
              <motion.div
                key="composer-form"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-8 rounded-2xl border border-[#E4DFD5] bg-white p-6 shadow-xs sm:p-10"
              >
                {/* If no category selected yet: show the 6 visual experience cards */}
                {!activeCategory ? (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h2 className="font-serif text-xl font-medium text-[#18181B]">
                        {t.step1Title}
                      </h2>
                      <span className="text-xs text-[#78716C]">{t.step1Hint}</span>
                    </div>

                    <div
                      role="group"
                      aria-label={t.step1Title}
                      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
                    >
                      {EXPERIENCE_CATEGORIES.map((category) => {
                        const imgFailed = failedImages[category.id];

                        return (
                          <button
                            key={category.id}
                            type="button"
                            onClick={() => handleSelectCategory(category.id)}
                            className="group flex flex-col overflow-hidden rounded-xl border border-[#E6E1D8] bg-[#FAF8F4] text-left transition-all duration-200 hover:border-[#8A6B3F] hover:bg-white hover:shadow-xs cursor-pointer"
                          >
                            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAE5DC]">
                              {!imgFailed ? (
                                <img
                                  src={category.image}
                                  alt={category.imageAlt[language]}
                                  referrerPolicy="no-referrer"
                                  onError={() => markImageFailed(category.id)}
                                  className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                                />
                              ) : (
                                <div className="flex h-full w-full items-center justify-center bg-[#EAE5DC]">
                                  <Compass className="h-5 w-5 text-[#8A6B3F]" aria-hidden="true" />
                                </div>
                              )}
                            </div>

                            <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                              <div className="space-y-1">
                                <div className="flex items-center justify-between gap-2 text-xs font-medium">
                                  <span className="tabular-nums text-[#8A6B3F]">
                                    {category.index}
                                  </span>
                                  <span className="text-[#78716C] group-hover:text-[#8A6B3F]">
                                    {t.selectBadge}
                                  </span>
                                </div>
                                <h3 className="font-serif text-lg font-medium text-[#18181B]">
                                  {category.name[language]}
                                </h3>
                                <p className="text-xs leading-relaxed text-[#57534E]">
                                  {category.shortTagline[language]}
                                </p>
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {validation?.fieldErrors.category && (
                      <p role="alert" className="text-sm font-medium text-[#9A3412]">
                        {validation.fieldErrors.category}
                      </p>
                    )}
                  </div>
                ) : (
                  /* Associated Experience View: Compact Universe Switcher + Auto-playing Video Teaser & Add-ons right at the top */
                  <div className="space-y-6">
                    {/* Compact Quick-Switcher across the 6 universes */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ECE7DF] pb-5">
                      <div
                        role="group"
                        aria-label={t.step1Title}
                        className="flex flex-wrap items-center gap-2"
                      >
                        {EXPERIENCE_CATEGORIES.map((category) => {
                          const isCurrent = category.id === activeCategory.id;
                          return (
                            <button
                              key={category.id}
                              type="button"
                              aria-pressed={isCurrent}
                              onClick={() => handleSelectCategory(category.id)}
                              className={`min-h-[36px] rounded-md border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                                isCurrent
                                  ? 'border-[#18181B] bg-[#18181B] text-[#FAF8F4]'
                                  : 'border-[#E4DFD5] bg-[#FAF8F4] text-[#57534E] hover:border-[#8A6B3F] hover:text-[#18181B]'
                              }`}
                            >
                              <span className="mr-1.5 tabular-nums opacity-75">
                                {category.index}
                              </span>
                              <span>{category.name[language]}</span>
                            </button>
                          );
                        })}
                      </div>

                      <button
                        type="button"
                        onClick={() => handleSelectCategory(null)}
                        className="text-xs font-medium text-[#8A6B3F] underline-offset-4 hover:underline cursor-pointer"
                      >
                        {t.allUniverses}
                      </button>
                    </div>

                    {/* Video Teaser + Bespoke Additional Services Stage */}
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeCategory.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                        className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12"
                      >
                        {/* Left: Crisp 16:10 Auto-playing Video Teaser */}
                        <div className="space-y-3 lg:col-span-7">
                          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#E4DFD5] bg-[#EAE5DC]">
                            {!failedTeaserVideos[activeCategory.id] ? (
                              <video
                                key={activeCategory.videoUrl}
                                ref={teaserVideoRef}
                                src={activeCategory.videoUrl}
                                autoPlay
                                muted
                                loop
                                playsInline
                                preload="auto"
                                poster={activeCategory.image}
                                onPlay={() => setIsTeaserPlaying(true)}
                                onPause={() => setIsTeaserPlaying(false)}
                                onError={() =>
                                  setFailedTeaserVideos((prev) => ({
                                    ...prev,
                                    [activeCategory.id]: true,
                                  }))
                                }
                                aria-label={activeCategory.teaserHeadline[language]}
                                className="h-full w-full object-cover"
                              />
                            ) : !failedImages[activeCategory.id] ? (
                              <img
                                src={activeCategory.image}
                                alt={activeCategory.imageAlt[language]}
                                referrerPolicy="no-referrer"
                                onError={() => markImageFailed(activeCategory.id)}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center bg-[#EAE5DC]">
                                <Compass className="h-6 w-6 text-[#8A6B3F]" aria-hidden="true" />
                              </div>
                            )}

                            {/* Subtle bottom gradient bar with Teaser label + Play/Pause toggle */}
                            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-gradient-to-t from-[#18181B]/70 via-[#18181B]/25 to-transparent px-4 pt-10 pb-3.5">
                              <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#FAF8F4]">
                                {t.teaserBadge} · {activeCategory.name[language]}
                              </span>

                              {!failedTeaserVideos[activeCategory.id] && (
                                <button
                                  type="button"
                                  onClick={handleToggleTeaserPlayback}
                                  aria-label={isTeaserPlaying ? t.teaserPause : t.teaserPlay}
                                  className="inline-flex min-h-[32px] items-center gap-1.5 rounded bg-white/95 px-3 py-1 text-xs font-medium text-[#18181B] shadow-xs transition-colors hover:bg-white cursor-pointer"
                                >
                                  {isTeaserPlaying ? (
                                    <Pause className="h-3 w-3 text-[#8A6B3F]" aria-hidden="true" />
                                  ) : (
                                    <Play className="h-3 w-3 text-[#8A6B3F]" aria-hidden="true" />
                                  )}
                                  <span>{isTeaserPlaying ? t.teaserPause : t.teaserPlay}</span>
                                </button>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Right: Bespoke Additional Services */}
                        <div className="space-y-4 lg:col-span-5">
                          <div className="space-y-1">
                            <h2 className="font-serif text-xl font-medium text-[#18181B]">
                              {t.addOnsTitle}
                            </h2>
                            <p className="text-xs text-[#78716C]">{t.addOnsHint}</p>
                          </div>

                          <div role="group" aria-label={t.addOnsTitle} className="space-y-2.5">
                            {activeCategory.additionalServices.map((service) => {
                              const isAdded = input.selectedAddOnIds.includes(service.id);
                              return (
                                <button
                                  key={service.id}
                                  type="button"
                                  aria-pressed={isAdded}
                                  onClick={() => handleToggleAddOn(service.id)}
                                  className={`flex w-full items-start justify-between gap-3 rounded-lg border p-3.5 text-left transition-all duration-150 cursor-pointer ${
                                    isAdded
                                      ? 'border-[#8A6B3F] bg-[#FAF6EF] ring-1 ring-[#8A6B3F]'
                                      : 'border-[#E4DFD5] bg-[#FAF8F4] hover:border-[#C5B9A5] hover:bg-white'
                                  }`}
                                >
                                  <div className="space-y-0.5">
                                    <p className="text-sm font-medium leading-snug text-[#18181B]">
                                      {service.label[language]}
                                    </p>
                                    <p className="text-xs leading-relaxed text-[#57534E]">
                                      {service.detail[language]}
                                    </p>
                                  </div>

                                  <div className="flex shrink-0 flex-col items-end gap-1 pt-0.5">
                                    <span
                                      className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-semibold ${
                                        isAdded
                                          ? 'bg-[#18181B] text-[#FAF8F4]'
                                          : 'bg-white text-[#57534E] border border-[#E4DFD5]'
                                      }`}
                                    >
                                      {isAdded ? (
                                        <Check className="h-3 w-3" aria-hidden="true" />
                                      ) : (
                                        <Plus className="h-3 w-3" aria-hidden="true" />
                                      )}
                                      <span>{isAdded ? t.addOnSelected : t.addOnSelect}</span>
                                    </span>

                                    <span className="text-xs font-medium tabular-nums text-[#8A6B3F]">
                                      {formatAddOnIncrement(service.budgetIncrementEur)}
                                    </span>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                )}

                {/* Steps 2, 3, 4: Clean 3-column details row */}
                <div className="grid grid-cols-1 gap-8 border-t border-[#ECE7DF] pt-8 lg:grid-cols-12">
                  {/* 2. Preferred Date */}
                  <div className="space-y-3 lg:col-span-4">
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="composer-date"
                        className="font-serif text-lg font-medium text-[#18181B]"
                      >
                        {t.step2Title}
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          onChangeInput((prev) => ({
                            ...prev,
                            useDateRange: !prev.useDateRange,
                            endDate: !prev.useDateRange ? prev.endDate : '',
                          }))
                        }
                        className="text-xs font-medium text-[#8A6B3F] underline-offset-4 hover:underline cursor-pointer"
                      >
                        {input.useDateRange ? t.singleDateToggle : t.addEndDateToggle}
                      </button>
                    </div>

                    <input
                      id="composer-date"
                      type="date"
                      min={todayISO}
                      value={input.preferredDate}
                      onChange={(event) => {
                        const val = event.target.value;
                        onChangeInput((prev) => ({ ...prev, preferredDate: val }));
                        setValidation(null);
                      }}
                      aria-invalid={validation?.fieldErrors.preferredDate ? 'true' : 'false'}
                      className="min-h-[46px] w-full rounded-lg border border-[#D6D0C4] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#18181B] [color-scheme:light] focus:border-[#8A6B3F] focus:bg-white focus:outline-none"
                    />

                    {validation?.fieldErrors.preferredDate && (
                      <p role="alert" className="text-xs font-medium text-[#9A3412]">
                        {validation.fieldErrors.preferredDate}
                      </p>
                    )}

                    {input.useDateRange && (
                      <div className="space-y-1.5 pt-1">
                        <label
                          htmlFor="composer-end-date"
                          className="block text-xs font-medium text-[#57534E]"
                        >
                          {t.endDateLabel}
                        </label>
                        <input
                          id="composer-end-date"
                          type="date"
                          min={input.preferredDate || todayISO}
                          value={input.endDate}
                          onChange={(event) => {
                            const val = event.target.value;
                            onChangeInput((prev) => ({ ...prev, endDate: val }));
                            setValidation(null);
                          }}
                          aria-invalid={validation?.fieldErrors.endDate ? 'true' : 'false'}
                          className="min-h-[46px] w-full rounded-lg border border-[#D6D0C4] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#18181B] [color-scheme:light] focus:border-[#8A6B3F] focus:bg-white focus:outline-none"
                        />
                        {validation?.fieldErrors.endDate && (
                          <p role="alert" className="text-xs font-medium text-[#9A3412]">
                            {validation.fieldErrors.endDate}
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  {/* 3. Number of guests */}
                  <div className="space-y-3 lg:col-span-3">
                    <label
                      htmlFor="composer-guests"
                      className="block font-serif text-lg font-medium text-[#18181B]"
                    >
                      {t.step3Title}
                    </label>

                    <div className="flex items-stretch overflow-hidden rounded-lg border border-[#D6D0C4] bg-[#FAF8F4]">
                      <button
                        type="button"
                        onClick={() => handleGuestStep(-1)}
                        aria-label={t.decreaseGuestsLabel}
                        className="flex min-h-[46px] w-12 items-center justify-center border-r border-[#E6E1D8] text-[#57534E] transition-colors hover:bg-white hover:text-[#18181B] cursor-pointer"
                      >
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      </button>

                      <input
                        id="composer-guests"
                        type="number"
                        min={1}
                        max={30}
                        inputMode="numeric"
                        value={input.guestsRaw}
                        onChange={(event) => {
                          const val = event.target.value;
                          onChangeInput((prev) => ({ ...prev, guestsRaw: val }));
                          setValidation(null);
                        }}
                        aria-invalid={validation?.fieldErrors.guests ? 'true' : 'false'}
                        className="min-h-[46px] w-full bg-transparent px-3 text-center text-sm font-medium tabular-nums text-[#18181B] focus:outline-none"
                      />

                      <button
                        type="button"
                        onClick={() => handleGuestStep(1)}
                        aria-label={t.increaseGuestsLabel}
                        className="flex min-h-[46px] w-12 items-center justify-center border-l border-[#E6E1D8] text-[#57534E] transition-colors hover:bg-white hover:text-[#18181B] cursor-pointer"
                      >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    {validation?.fieldErrors.guests ? (
                      <p role="alert" className="text-xs font-medium text-[#9A3412]">
                        {validation.fieldErrors.guests}
                      </p>
                    ) : (
                      <p className="text-xs text-[#78716C]">
                        {activeCategory
                          ? `${t.recommendedCapacityPrefix} ${activeCategory.maxRecommendedGuests} ${t.recommendedCapacitySuffix}`
                          : t.guestsRangeHint}
                      </p>
                    )}
                  </div>

                  {/* 4. Duration */}
                  <div className="space-y-3 lg:col-span-5">
                    <span className="block font-serif text-lg font-medium text-[#18181B]">
                      {t.step4Title}
                    </span>

                    {activeCategory ? (
                      <div
                        role="group"
                        aria-label={t.step4Title}
                        className="grid grid-cols-1 gap-2 sm:grid-cols-2"
                      >
                        {activeCategory.durations.map((duration) => {
                          const selected = input.durationId === duration.id;
                          return (
                            <button
                              key={duration.id}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => {
                                onChangeInput((prev) => ({ ...prev, durationId: duration.id }));
                                setValidation(null);
                              }}
                              className={`min-h-[46px] rounded-lg border px-3.5 py-2 text-left text-xs font-medium transition-colors duration-150 cursor-pointer ${
                                selected
                                  ? 'border-[#18181B] bg-[#18181B] text-[#FAF8F4]'
                                  : 'border-[#D6D0C4] bg-[#FAF8F4] text-[#18181B] hover:border-[#8A6B3F] hover:bg-white'
                              }`}
                            >
                              {duration.label[language]}
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="flex min-h-[96px] items-center rounded-lg border border-dashed border-[#D6D0C4] bg-[#FAF8F4] px-4 py-3 text-xs leading-relaxed text-[#78716C]">
                        {t.durationPlaceholder}
                      </div>
                    )}

                    {validation?.fieldErrors.duration && (
                      <p role="alert" className="text-xs font-medium text-[#9A3412]">
                        {validation.fieldErrors.duration}
                      </p>
                    )}
                  </div>
                </div>

                {/* Step 5: Optional Preferences */}
                <div className="space-y-3 border-t border-[#ECE7DF] pt-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <label
                      htmlFor="composer-preferences"
                      className="font-serif text-lg font-medium text-[#18181B]"
                    >
                      {t.step5Title}
                    </label>
                    <span className="text-xs text-[#78716C]">{t.optionalLabel}</span>
                  </div>

                  <textarea
                    id="composer-preferences"
                    rows={2}
                    value={input.preferences}
                    onChange={(event) => {
                      const val = event.target.value;
                      onChangeInput((prev) => ({ ...prev, preferences: val }));
                    }}
                    placeholder={t.preferencesPlaceholder}
                    className="w-full resize-y rounded-lg border border-[#D6D0C4] bg-[#FAF8F4] px-4 py-3 text-sm leading-relaxed text-[#18181B] placeholder:text-[#78716C] focus:border-[#8A6B3F] focus:bg-white focus:outline-none"
                  />
                </div>

                {/* Validation Alert */}
                {validation && !validation.valid && (
                  <div
                    role="alert"
                    aria-live="assertive"
                    className="flex items-start gap-3.5 rounded-xl border border-[#D9B99B] bg-[#FDF8F2] p-5"
                  >
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#9A3412]" aria-hidden="true" />
                    <div className="space-y-1.5">
                      <p className="font-serif text-base font-medium text-[#18181B]">
                        {t.validationHeading}
                      </p>
                      <ul className="list-disc space-y-1 pl-5 text-sm text-[#57534E]">
                        {validation.summaryMessages.map((msg) => (
                          <li key={msg}>{msg}</li>
                        ))}
                      </ul>
                      {validation.fieldErrors.compatibility && (
                        <p className="pt-1 text-sm font-medium text-[#9A3412]">
                          {validation.fieldErrors.compatibility}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {/* Submit Bar */}
                <div className="flex flex-col items-start justify-between gap-4 border-t border-[#ECE7DF] pt-6 sm:flex-row sm:items-center">
                  <p className="text-xs text-[#78716C]">{t.composerFootnote}</p>

                  <button
                    type="button"
                    onClick={handleCompose}
                    className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-md bg-[#18181B] px-7 py-3 text-sm font-medium text-[#FAF8F4] transition-colors duration-200 hover:bg-[#8A6B3F] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{t.submitButton}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </motion.div>
            ) : (
              /* Clean Sunlit Itinerary Proposal Sheet */
              <motion.div
                key={proposal.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl border border-[#E4DFD5] bg-white p-6 shadow-xs sm:p-10 lg:p-12"
              >
                <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
                  {/* Left Visual & Request Recap */}
                  <div className="flex flex-col justify-between space-y-6 lg:col-span-5">
                    <div className="space-y-5">
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#E6E1D8] bg-[#EFECE6]">
                        {!failedImages[proposal.category.id] ? (
                          <img
                            src={proposal.category.image}
                            alt={proposal.category.imageAlt[language]}
                            referrerPolicy="no-referrer"
                            onError={() => markImageFailed(proposal.category.id)}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center bg-[#EFECE6]">
                            <span className="font-serif text-lg font-medium text-[#57534E]">
                              {proposal.categoryName}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="space-y-3 rounded-xl border border-[#E6E1D8] bg-[#FAF8F4] p-5">
                        <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#8A6B3F]">
                          {t.requestSummaryTitle}
                        </p>

                        <dl className="space-y-2.5 text-sm">
                          <div className="flex items-baseline justify-between gap-4 border-b border-[#E6E1D8] pb-2">
                            <dt className="text-[#78716C]">{t.summaryCategory}</dt>
                            <dd className="text-right font-medium text-[#18181B]">
                              {proposal.categoryName}
                            </dd>
                          </div>
                          <div className="flex items-baseline justify-between gap-4 border-b border-[#E6E1D8] pb-2">
                            <dt className="flex items-center gap-1.5 text-[#78716C]">
                              <Calendar className="h-3.5 w-3.5 text-[#8A6B3F]" aria-hidden="true" />
                              <span>{t.summaryDate}</span>
                            </dt>
                            <dd className="text-right text-[#18181B]">{proposal.dateDisplay}</dd>
                          </div>
                          <div className="flex items-baseline justify-between gap-4 border-b border-[#E6E1D8] pb-2">
                            <dt className="flex items-center gap-1.5 text-[#78716C]">
                              <Users className="h-3.5 w-3.5 text-[#8A6B3F]" aria-hidden="true" />
                              <span>{t.summaryGuests}</span>
                            </dt>
                            <dd className="text-right tabular-nums text-[#18181B]">
                              {proposal.guests}{' '}
                              {proposal.guests === 1 ? t.guestSingular : t.guestPlural}
                            </dd>
                          </div>
                          <div className="flex items-baseline justify-between gap-4">
                            <dt className="text-[#78716C]">{t.summaryDuration}</dt>
                            <dd className="text-right text-[#18181B]">{proposal.durationLabel}</dd>
                          </div>
                          {proposal.selectedAddOns.length > 0 && (
                            <div className="border-t border-[#E6E1D8] pt-2.5">
                              <dt className="text-xs font-medium text-[#78716C]">
                                {t.summaryAddOns}
                              </dt>
                              <dd className="mt-1 space-y-1 text-xs font-medium text-[#18181B]">
                                {proposal.selectedAddOns.map((addon) => (
                                  <div key={addon.id}>· {addon.label[language]}</div>
                                ))}
                              </dd>
                            </div>
                          )}
                          {proposal.preferencesUsed && (
                            <div className="border-t border-[#E6E1D8] pt-2.5">
                              <dt className="text-xs font-medium text-[#78716C]">
                                {t.summaryPreferences}
                              </dt>
                              <dd className="mt-1 text-sm italic text-[#18181B]">
                                « {proposal.preferencesUsed} »
                              </dd>
                            </div>
                          )}
                        </dl>
                      </div>
                    </div>

                    {/* Indicative Budgetary Estimate */}
                    <div className="rounded-xl border border-[#E6E1D8] bg-[#FAF6EF] p-5">
                      <span className="block text-xs font-semibold tracking-[0.08em] uppercase text-[#8A6B3F]">
                        {t.budgetTitle}
                      </span>
                      <p className="mt-1 font-serif text-3xl font-medium tabular-nums text-[#18181B]">
                        {proposal.budgetEstimate}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[#57534E]">
                        {proposal.budgetRationale} {t.budgetDemoSuffix}
                      </p>
                    </div>
                  </div>

                  {/* Right Editorial Proposal & Program */}
                  <div className="flex flex-col justify-between space-y-8 lg:col-span-7">
                    <div className="space-y-8">
                      <div className="space-y-3 border-b border-[#ECE7DF] pb-6">
                        <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#8A6B3F]">
                          {t.proposalKicker} · {proposal.categoryName}
                        </p>

                        <h2
                          className="font-serif text-3xl font-medium leading-tight text-[#18181B]"
                          style={{ textWrap: 'balance' }}
                        >
                          {proposal.experienceName}
                        </h2>

                        <p className="text-base leading-[1.7] text-[#57534E]">
                          {proposal.editorialSummary}
                        </p>
                      </div>

                      {/* Curated Prestations */}
                      <div className="space-y-3">
                        <h3 className="text-xs font-semibold tracking-[0.1em] uppercase text-[#8A6B3F]">
                          {t.prestationsTitle}
                        </h3>
                        <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                          {proposal.prestations.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 rounded-lg border border-[#E6E1D8] bg-[#FAF8F4] px-4 py-3 text-sm leading-snug text-[#18181B]"
                            >
                              <Check
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#8A6B3F]"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Step-by-Step Program */}
                      <div className="space-y-3">
                        <h3 className="text-xs font-semibold tracking-[0.1em] uppercase text-[#8A6B3F]">
                          {t.programTitle}
                        </h3>
                        <ol className="divide-y divide-[#ECE7DF] border-y border-[#ECE7DF]">
                          {proposal.program.map((step) => (
                            <li
                              key={step.stepNumber}
                              className="grid grid-cols-1 gap-1.5 py-3.5 sm:grid-cols-12 sm:gap-5"
                            >
                              <div className="flex items-baseline gap-2.5 sm:col-span-4">
                                <span className="text-sm font-semibold tabular-nums text-[#8A6B3F]">
                                  {step.stepNumber}.
                                </span>
                                <span className="text-xs font-semibold tracking-wide uppercase tabular-nums text-[#57534E]">
                                  {step.timing}
                                </span>
                              </div>
                              <div className="space-y-1 sm:col-span-8">
                                <h4 className="font-serif text-base font-medium text-[#18181B]">
                                  {step.title}
                                </h4>
                                <p className="text-sm leading-relaxed text-[#57534E]">
                                  {step.detail}
                                </p>
                              </div>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#ECE7DF] pt-6">
                      <button
                        type="button"
                        onClick={handleModify}
                        className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-[#D6D0C4] bg-white px-5 py-2.5 text-sm font-medium text-[#18181B] transition-colors duration-200 hover:border-[#18181B] whitespace-nowrap cursor-pointer"
                      >
                        <PencilLine className="h-4 w-4" aria-hidden="true" />
                        <span>{t.modifyButton}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onContactWithProposal(proposal)}
                        className="group inline-flex min-h-[46px] items-center gap-2.5 rounded-md bg-[#18181B] px-6 py-2.5 text-sm font-medium text-[#FAF8F4] transition-colors duration-200 hover:bg-[#8A6B3F] whitespace-nowrap cursor-pointer"
                      >
                        <span>{t.contactButton}</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
