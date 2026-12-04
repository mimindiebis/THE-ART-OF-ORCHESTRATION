import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Compass } from 'lucide-react';
import { CategoryId, EXPERIENCE_CATEGORIES } from '../data/conciergeData';
import { Language, TRANSLATIONS } from '../i18n/translations';

interface ExpertiseSectionProps {
  language: Language;
  onExploreCategory: (categoryId: CategoryId) => void;
}

export function ExpertiseSection({ language, onExploreCategory }: ExpertiseSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const t = TRANSLATIONS[language].expertise;

  const orderedIds: CategoryId[] = [
    'aviation',
    'yachting',
    'stays',
    'gastronomy',
    'events',
    'wellness',
  ];

  const orderedCategories = orderedIds
    .map((id) => EXPERIENCE_CATEGORIES.find((c) => c.id === id)!)
    .filter(Boolean);

  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="border-b border-[#E6E1D8] bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 border-b border-[#ECE7DF] pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#8A6B3F]">
              {t.kickerLeft} · {t.kickerRight}
            </p>

            <h2
              id="expertise-heading"
              className="font-serif text-3xl font-medium leading-tight text-[#18181B] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              {t.title}
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[#57534E]">{t.intro}</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {orderedCategories.map((domain, idx) => {
            const hasFailed = failedImages[domain.id];
            const displayIndex = String(idx + 1).padStart(2, '0');

            return (
              <motion.button
                key={domain.id}
                type="button"
                onClick={() => onExploreCategory(domain.id)}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.3, delay: idx * 0.03, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col justify-between overflow-hidden rounded-xl border border-[#E6E1D8] bg-[#FAF8F4] text-left transition-all duration-200 hover:border-[#8A6B3F] hover:bg-white hover:shadow-sm cursor-pointer"
              >
                <div className="w-full">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAE5DC]">
                    {!hasFailed ? (
                      <img
                        src={domain.image}
                        alt={domain.imageAlt[language]}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [domain.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-[#EAE5DC]">
                        <Compass className="h-5 w-5 text-[#8A6B3F]" aria-hidden="true" />
                      </div>
                    )}
                  </div>

                  <div className="space-y-2 p-6">
                    <span className="block text-xs font-semibold tabular-nums text-[#8A6B3F]">
                      {displayIndex}
                    </span>
                    <h3 className="font-serif text-xl font-medium text-[#18181B]">
                      {domain.name[language]}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#57534E]">
                      {domain.expertiseDescription[language]}
                    </p>
                  </div>
                </div>

                <div className="w-full border-t border-[#E6E1D8] px-6 py-4">
                  <span className="inline-flex min-h-[24px] items-center gap-2 text-xs font-semibold text-[#18181B] transition-colors duration-150 group-hover:text-[#8A6B3F]">
                    <span>{t.cardCta}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
