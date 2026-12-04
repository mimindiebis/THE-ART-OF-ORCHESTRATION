import { useEffect, useMemo, useRef, useState } from 'react';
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
  X,
} from 'lucide-react';
import { CategoryId, EXPERIENCE_CATEGORIES } from '../data/conciergeData';
import { Language, TRANSLATIONS } from '../i18n/translations';
import {
  ComposedProposal,
  ComposerInput,
  ValidationResult,
  computeLiveBudgetPreview,
  getTodayISO,
  validateComposerInput,
} from '../utils/proposalEngine';

interface ExperienceComposerSectionProps {
  language: Language;
  input: ComposerInput;
  proposal: ComposedProposal | null;
  onBackToHome: () => void;
  onChangeInput: (updater: (prev: ComposerInput) => ComposerInput) => void;
  onGenerateProposal: () => boolean;
  onModifyCriteria: () => void;
  onContactWithProposal: (proposal: ComposedProposal) => void;
}

const CATEGORY_ORDER: CategoryId[] = [
  'stays',
  'yachting',
  'gastronomy',
  'aviation',
  'events',
  'wellness',
];

export function ExperienceComposerSection({
  language,
  input,
  proposal,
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

  const orderedCategories = useMemo(
    () =>
      CATEGORY_ORDER.map((id) => EXPERIENCE_CATEGORIES.find((c) => c.id === id)!).filter(Boolean),
    []
  );

  const activeCategory =
    EXPERIENCE_CATEGORIES.find((category) => category.id === input.categoryId) ??
    orderedCategories[0];

  const liveBudget = useMemo(
    () =>
      computeLiveBudgetPreview(
        {
          ...input,
          categoryId: activeCategory.id,
        },
        language
      ),
    [input, activeCategory.id, language]
  );

  useEffect(() => {
    if (!input.categoryId) {
      onChangeInput((prev) => ({
        ...prev,
        categoryId: activeCategory.id,
        durationId: activeCategory.durations[0].id,
      }));
    }
  }, [input.categoryId, activeCategory.id, activeCategory.durations, onChangeInput]);

  useEffect(() => {
    if (validation && !validation.valid) {
      setValidation(validateComposerInput(input, language));
    }
  }, [language]);

  useEffect(() => {
    if (proposal) return;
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
  }, [activeCategory.id, proposal]);

  const markImageFailed = (key: string) => {
    setFailedImages((prev) => ({ ...prev, [key]: true }));
  };

  const formatAddOnIncrement = (amount: number) =>
    `+${new Intl.NumberFormat(language === 'fr' ? 'fr-FR' : 'en-US', {
      style: 'currency',
      currency: 'EUR',
      maximumFractionDigits: 0,
    }).format(amount)}`;

  const handleSelectCategory = (categoryId: CategoryId) => {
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
    const normalizedInput: ComposerInput = {
      ...input,
      categoryId: activeCategory.id,
      durationId: activeCategory.durations.some((d) => d.id === input.durationId)
        ? input.durationId
        : activeCategory.durations[0].id,
    };

    const result = validateComposerInput(normalizedInput, language);
    if (!result.valid) {
      setValidation(result);
      return;
    }

    const ok = onGenerateProposal();
    if (!ok) {
      setValidation(validateComposerInput(normalizedInput, language));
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
      className="min-h-[calc(100vh-64px)] border-b border-[#ECE7DF] bg-[#FAF8F4] pt-6 pb-20 lg:pt-8 lg:pb-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-10">
        {/* Quiet Back Link */}
        <div className="pb-4">
          <button
            type="button"
            onClick={onBackToHome}
            className="inline-flex min-h-[36px] items-center gap-2 text-xs font-medium text-[#57534E] transition-colors hover:text-[#18181B] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.backToHome}</span>
          </button>
        </div>

        {/* Clean Horizontal Category Tabs (zero duplicate photo grids) */}
        {!proposal && (
          <div
            role="tablist"
            aria-label={t.step1Title}
            className="mb-8 flex items-center gap-6 overflow-x-auto border-b border-[#E6E1D8]"
          >
            {orderedCategories.map((category) => {
              const isCurrent = category.id === activeCategory.id;
              return (
                <button
                  key={category.id}
                  role="tab"
                  type="button"
                  aria-selected={isCurrent}
                  onClick={() => handleSelectCategory(category.id)}
                  className={`relative pb-3.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isCurrent
                      ? 'text-[#18181B] after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[2px] after:bg-[#18181B]'
                      : 'text-[#78716C] hover:text-[#18181B]'
                  }`}
                >
                  {category.name[language]}
                </button>
              );
            })}
          </div>
        )}

        {/* Main Workspace */}
        <div id="composer-stage">
          <AnimatePresence mode="wait">
            {!proposal ? (
              <motion.div
                key={`airbnb-composer-${activeCategory.id}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12"
              >
                {/* Left Column (7 cols): Teaser Video + Editorial Overview + À-la-carte Services */}
                <div className="space-y-8 lg:col-span-7">
                  {/* Crisp 16:10 Auto-playing Video Teaser */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#EAE5DC] shadow-sm">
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

                    {!failedTeaserVideos[activeCategory.id] && (
                      <button
                        type="button"
                        onClick={handleToggleTeaserPlayback}
                        aria-label={isTeaserPlaying ? t.teaserPause : t.teaserPlay}
                        className="absolute right-3.5 bottom-3.5 inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-white/90 px-3 py-1.5 text-xs font-medium text-[#18181B] shadow-xs backdrop-blur-xs transition-colors hover:bg-white cursor-pointer"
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

                  {/* Clean Editorial Header directly beneath media */}
                  <div className="space-y-2.5 border-b border-[#E6E1D8] pb-7">
                    <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#8A6B3F]">
                      {activeCategory.name[language]} · Monaco
                    </p>
                    <h1
                      id="composer-heading"
                      className="font-serif text-3xl font-medium leading-tight text-[#18181B] sm:text-4xl"
                      style={{ textWrap: 'balance' }}
                    >
                      {activeCategory.teaserHeadline[language]}
                    </h1>
                    <p className="text-base leading-[1.7] text-[#57534E]">
                      {activeCategory.teaserDescription[language]}
                    </p>
                  </div>

                  {/* Soft Airbnb-style À-la-carte Attentions Checklist */}
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <h2 className="font-serif text-xl font-medium text-[#18181B]">
                        {t.addOnsTitle}
                      </h2>
                      <p className="text-sm text-[#57534E]">{t.addOnsHint}</p>
                    </div>

                    <div
                      role="group"
                      aria-label={t.addOnsTitle}
                      className="grid grid-cols-1 gap-3 sm:grid-cols-2"
                    >
                      {activeCategory.additionalServices.map((service) => {
                        const isAdded = input.selectedAddOnIds.includes(service.id);
                        return (
                          <button
                            key={service.id}
                            type="button"
                            aria-pressed={isAdded}
                            onClick={() => handleToggleAddOn(service.id)}
                            className={`flex items-start justify-between gap-3 rounded-xl border p-4 text-left transition-all duration-150 cursor-pointer ${
                              isAdded
                                ? 'border-[#18181B] bg-white shadow-xs ring-1 ring-[#18181B]'
                                : 'border-[#E6E1D8] bg-white/75 hover:border-[#8A6B3F] hover:bg-white'
                            }`}
                          >
                            <div className="space-y-1">
                              <p className="text-sm font-medium leading-snug text-[#18181B]">
                                {service.label[language]}
                              </p>
                              <p className="text-xs leading-relaxed text-[#57534E]">
                                {service.detail[language]}
                              </p>
                              <p className="pt-1 text-xs font-semibold tabular-nums text-[#8A6B3F]">
                                {formatAddOnIncrement(service.budgetIncrementEur)}
                              </p>
                            </div>

                            <span
                              aria-hidden="true"
                              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                                isAdded
                                  ? 'border-[#18181B] bg-[#18181B] text-white'
                                  : 'border-[#C8C1B6] bg-white text-transparent'
                              }`}
                            >
                              <Check className="h-3.5 w-3.5" />
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Right Column (5 cols): Sticky Airbnb-Inspired Reservation Module */}
                <aside className="lg:sticky lg:top-24 lg:col-span-5">
                  <div className="space-y-5 rounded-2xl border border-[#DFD9CE] bg-white p-6 shadow-[0_6px_30px_rgba(24,24,27,0.07)]">
                    {/* Live Estimate Header (Airbnb Price Header) */}
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <p className="font-serif text-2xl font-medium tabular-nums text-[#18181B]">
                          {liveBudget?.totalEstimate}
                        </p>
                        <p className="text-xs text-[#78716C]">
                          {t.bookingEstimateLabel} · {liveBudget?.durationShort}
                        </p>
                      </div>
                    </div>

                    {/* Signature Grouped Airbnb Hairline Matrix */}
                    <div className="overflow-hidden rounded-xl border border-[#C8C1B6] bg-white">
                      {/* Row 1: Dates Split */}
                      <div className="grid grid-cols-1 divide-y divide-[#DFD9CE] border-b border-[#DFD9CE] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                        <div className="p-3">
                          <label
                            htmlFor="composer-date"
                            className="block text-[10px] font-bold tracking-[0.08em] uppercase text-[#57534E]"
                          >
                            {t.bookingCheckInLabel}
                          </label>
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
                            className="mt-1 w-full bg-transparent text-sm font-medium text-[#18181B] [color-scheme:light] focus:outline-none"
                          />
                        </div>

                        <div className="p-3">
                          {input.useDateRange ? (
                            <>
                              <div className="flex items-center justify-between gap-1">
                                <label
                                  htmlFor="composer-end-date"
                                  className="block text-[10px] font-bold tracking-[0.08em] uppercase text-[#57534E]"
                                >
                                  {t.bookingCheckOutLabel}
                                </label>
                                <button
                                  type="button"
                                  onClick={() =>
                                    onChangeInput((prev) => ({
                                      ...prev,
                                      useDateRange: false,
                                      endDate: '',
                                    }))
                                  }
                                  aria-label={t.singleDateToggle}
                                  className="text-[#78716C] hover:text-[#18181B] cursor-pointer"
                                >
                                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                                </button>
                              </div>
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
                                className="mt-1 w-full bg-transparent text-sm font-medium text-[#18181B] [color-scheme:light] focus:outline-none"
                              />
                            </>
                          ) : (
                            <>
                              <span className="block text-[10px] font-bold tracking-[0.08em] uppercase text-[#57534E]">
                                {t.bookingCheckOutLabel}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  onChangeInput((prev) => ({
                                    ...prev,
                                    useDateRange: true,
                                  }))
                                }
                                className="mt-1.5 text-left text-sm font-medium text-[#8A6B3F] hover:underline cursor-pointer"
                              >
                                + {t.bookingAddEndDate}
                              </button>
                            </>
                          )}
                        </div>
                      </div>

                      {/* Row 2: Guests Stepper */}
                      <div className="flex items-center justify-between gap-3 border-b border-[#DFD9CE] p-3">
                        <div>
                          <label
                            htmlFor="composer-guests"
                            className="block text-[10px] font-bold tracking-[0.08em] uppercase text-[#57534E]"
                          >
                            {t.bookingGuestsLabel}
                          </label>
                          <p className="mt-0.5 text-xs text-[#78716C]">
                            {t.recommendedCapacityPrefix} {activeCategory.maxRecommendedGuests}{' '}
                            {t.recommendedCapacitySuffix}
                          </p>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleGuestStep(-1)}
                            aria-label={t.decreaseGuestsLabel}
                            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D6D0C4] bg-white text-[#18181B] transition-colors hover:border-[#18181B] cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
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
                            className="w-10 bg-transparent text-center text-sm font-semibold tabular-nums text-[#18181B] focus:outline-none"
                          />

                          <button
                            type="button"
                            onClick={() => handleGuestStep(1)}
                            aria-label={t.increaseGuestsLabel}
                            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D6D0C4] bg-white text-[#18181B] transition-colors hover:border-[#18181B] cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      {/* Row 3: Duration Selector */}
                      <div className="space-y-2 p-3">
                        <span className="block text-[10px] font-bold tracking-[0.08em] uppercase text-[#57534E]">
                          {t.bookingDurationLabel}
                        </span>
                        <div
                          role="group"
                          aria-label={t.bookingDurationLabel}
                          className="grid grid-cols-2 gap-1.5"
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
                                className={`min-h-[38px] rounded-lg px-2.5 py-1.5 text-left text-xs font-medium transition-colors cursor-pointer ${
                                  selected
                                    ? 'bg-[#18181B] text-[#FAF8F4]'
                                    : 'bg-[#FAF8F4] text-[#57534E] hover:bg-[#EFECE6] hover:text-[#18181B]'
                                }`}
                              >
                                {duration.shortLabel[language]}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Subtle Preferences Field */}
                    <div className="space-y-1.5">
                      <div className="flex items-baseline justify-between gap-2">
                        <label
                          htmlFor="composer-preferences"
                          className="text-xs font-medium text-[#18181B]"
                        >
                          {t.bookingPreferencesLabel}
                        </label>
                        <span className="text-[11px] text-[#78716C]">{t.optionalLabel}</span>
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
                        className="w-full resize-none rounded-xl border border-[#DFD9CE] bg-[#FAF8F4] px-3.5 py-2.5 text-sm leading-relaxed text-[#18181B] placeholder:text-[#78716C] transition-all focus:border-[#8A6B3F] focus:bg-white focus:outline-none"
                      />
                    </div>

                    {/* Validation Errors */}
                    {validation && !validation.valid && (
                      <div
                        role="alert"
                        aria-live="assertive"
                        className="flex items-start gap-2.5 rounded-xl border border-[#D9B99B] bg-[#FDF8F2] p-3.5 text-xs text-[#9A3412]"
                      >
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                        <div className="space-y-1">
                          {validation.summaryMessages.map((msg) => (
                            <p key={msg} className="font-medium leading-snug">
                              {msg}
                            </p>
                          ))}
                          {validation.fieldErrors.compatibility && (
                            <p className="font-medium leading-snug">
                              {validation.fieldErrors.compatibility}
                            </p>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Primary Reserve / Compose CTA */}
                    <button
                      type="button"
                      onClick={handleCompose}
                      className="group inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-[#18181B] px-6 py-3 text-sm font-semibold text-[#FAF8F4] transition-colors duration-200 hover:bg-[#8A6B3F] cursor-pointer"
                    >
                      <span>{t.submitButton}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>

                    {/* Airbnb-Style Fee / Estimate Breakdown */}
                    {liveBudget && (
                      <div className="space-y-2.5 pt-1 text-xs">
                        <p className="text-center text-[11px] text-[#78716C]">
                          {t.bookingDisclaimer}
                        </p>

                        <div className="flex items-baseline justify-between gap-4 pt-2 text-[#57534E]">
                          <span>
                            {activeCategory.name[language]} · {liveBudget.durationShort} (
                            {liveBudget.guests}{' '}
                            {liveBudget.guests === 1 ? t.guestSingular : t.guestPlural})
                          </span>
                          <span className="shrink-0 tabular-nums text-[#18181B]">
                            {liveBudget.baseEstimate}
                          </span>
                        </div>

                        {liveBudget.addOnsCount > 0 && (
                          <div className="flex items-baseline justify-between gap-4 text-[#57534E]">
                            <span>
                              {t.bookingAddOnsBreakdown} ({liveBudget.addOnsCount})
                            </span>
                            <span className="shrink-0 tabular-nums text-[#8A6B3F]">
                              {liveBudget.addOnsEstimate}
                            </span>
                          </div>
                        )}

                        <div className="flex items-baseline justify-between gap-4 border-t border-[#ECE7DF] pt-3 text-sm font-semibold text-[#18181B]">
                          <span>{t.bookingTotalLabel}</span>
                          <span className="tabular-nums">{liveBudget.totalEstimate}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </aside>
              </motion.div>
            ) : (
              /* Clean Bespoke Itinerary Proposal View */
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
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#EFECE6]">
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

                      <div className="space-y-3 rounded-xl border border-[#ECE7DF] bg-[#FAF8F4] p-5">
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
                              className="flex items-start gap-2.5 rounded-xl border border-[#ECE7DF] bg-[#FAF8F4] px-4 py-3 text-sm leading-snug text-[#18181B]"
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
                        className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[#D6D0C4] bg-white px-5 py-2.5 text-sm font-medium text-[#18181B] transition-colors duration-200 hover:border-[#18181B] whitespace-nowrap cursor-pointer"
                      >
                        <PencilLine className="h-4 w-4" aria-hidden="true" />
                        <span>{t.modifyButton}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onContactWithProposal(proposal)}
                        className="group inline-flex min-h-[46px] items-center gap-2.5 rounded-lg bg-[#18181B] px-6 py-2.5 text-sm font-medium text-[#FAF8F4] transition-colors duration-200 hover:bg-[#8A6B3F] whitespace-nowrap cursor-pointer"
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
