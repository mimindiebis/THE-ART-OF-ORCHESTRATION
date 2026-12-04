import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Clock, Compass, Plane, ShieldCheck } from 'lucide-react';
import { Language, TRANSLATIONS } from '../i18n/translations';

interface AgencyServicesSectionProps {
  language: Language;
  onBackToHome: () => void;
  onOpenComposer: () => void;
  onOpenCallbackModal: () => void;
}

export function AgencyServicesSection({
  language,
  onBackToHome,
  onOpenComposer,
  onOpenCallbackModal,
}: AgencyServicesSectionProps) {
  const t = TRANSLATIONS[language].agency;
  const icons = [Plane, Compass, ShieldCheck, Clock];

  return (
    <section
      id="agency-page"
      aria-labelledby="agency-heading"
      className="min-h-[calc(100vh-64px)] border-b border-[#ECE7DF] bg-[#FAF8F4] pt-8 pb-20 lg:pt-10 lg:pb-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-10">
        {/* Quiet back navigation (language toggle lives in Header) */}
        <div className="pb-6">
          <button
            type="button"
            onClick={onBackToHome}
            className="inline-flex min-h-[36px] items-center gap-2 text-xs font-medium text-[#57534E] transition-colors hover:text-[#18181B] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.backToHome}</span>
          </button>
        </div>

        <div className="rounded-2xl border border-[#E6E1D8] bg-white p-6 shadow-xs sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left: Agency Explanation */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6 lg:col-span-5"
            >
              <div className="space-y-3">
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#8A6B3F]">
                  {t.kickerLeft} · {t.kickerRight}
                </p>

                <h1
                  id="agency-heading"
                  className="font-serif text-3xl font-medium leading-tight text-[#18181B] sm:text-4xl lg:text-[2.65rem]"
                  style={{ textWrap: 'balance' }}
                >
                  {t.title}
                </h1>
              </div>

              <div className="space-y-4 text-sm leading-[1.75] text-[#57534E] sm:text-base">
                <p>{t.leadParagraph}</p>
                <p>{t.secondParagraph}</p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={onOpenComposer}
                  className="group inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#18181B] px-5 py-2.5 text-xs font-medium text-[#FAF8F4] transition-colors duration-200 hover:bg-[#8A6B3F] whitespace-nowrap sm:text-sm cursor-pointer"
                >
                  <span>{t.composerCta}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>

                <button
                  type="button"
                  onClick={onOpenCallbackModal}
                  className="min-h-[46px] rounded-lg border border-[#D6D0C4] bg-[#FAF8F4] px-4 py-2.5 text-xs font-medium text-[#18181B] transition-colors duration-200 hover:border-[#18181B] hover:bg-white whitespace-nowrap sm:text-sm cursor-pointer"
                >
                  {t.callbackCta}
                </button>
              </div>
            </motion.div>

            {/* Right: 4 Core Services Offered by the Agency */}
            <div className="space-y-5 lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#78716C]">
                {t.servicesLabel}
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {t.services.map((service, idx) => {
                  const Icon = icons[idx] ?? Compass;
                  return (
                    <motion.div
                      key={service.index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                      className="rounded-xl border border-[#ECE7DF] bg-[#FAF8F4]/70 p-6"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold tabular-nums text-[#8A6B3F]">
                            {service.index}
                          </span>
                          <Icon className="h-4 w-4 text-[#8A6B3F]" aria-hidden="true" />
                        </div>

                        <h2 className="font-serif text-xl font-medium leading-snug text-[#18181B]">
                          {service.title}
                        </h2>

                        <p className="text-sm leading-relaxed text-[#57534E]">
                          {service.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
