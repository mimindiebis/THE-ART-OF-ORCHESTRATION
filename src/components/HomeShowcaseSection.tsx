import { useState } from 'react';
import { motion } from 'motion/react';
import { Compass, Play } from 'lucide-react';
import { CategoryId, EXPERIENCE_CATEGORIES } from '../data/conciergeData';
import { Language, TRANSLATIONS } from '../i18n/translations';

interface HomeShowcaseSectionProps {
  language: Language;
  onSelectExperience: (categoryId: CategoryId) => void;
}

export function HomeShowcaseSection({
  language,
  onSelectExperience,
}: HomeShowcaseSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const t = TRANSLATIONS[language].showcase;

  const orderedIds: CategoryId[] = [
    'stays',
    'yachting',
    'gastronomy',
    'aviation',
    'events',
    'wellness',
  ];

  const orderedCategories = orderedIds
    .map((id) => EXPERIENCE_CATEGORIES.find((c) => c.id === id)!)
    .filter(Boolean);

  return (
    <section
      id="experiences"
      aria-labelledby="showcase-heading"
      className="border-b border-[#ECE7DF] bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-3 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#8A6B3F]">
              {t.kickerLeft} · {t.kickerRight}
            </p>

            <h2
              id="showcase-heading"
              className="font-serif text-3xl font-medium leading-tight text-[#18181B] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              {t.title}
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#57534E]">{t.intro}</p>
        </div>

        {/* Soft, Airbnb-inspired borderless photo grid with zero repetitive footers */}
        <div className="grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {orderedCategories.map((item, idx) => {
            const hasFailed = failedImages[item.id];
            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => onSelectExperience(item.id)}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.28, delay: idx * 0.03, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col text-left cursor-pointer"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#EFECE6] shadow-xs transition-shadow duration-250 group-hover:shadow-[0_14px_34px_rgba(24,24,27,0.1)]">
                  {!hasFailed ? (
                    <img
                      src={item.image}
                      alt={item.imageAlt[language]}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[#EFECE6]">
                      <Compass className="h-5 w-5 text-[#8A6B3F]" aria-hidden="true" />
                    </div>
                  )}

                  <span
                    aria-hidden="true"
                    className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#18181B] opacity-85 shadow-xs backdrop-blur-xs transition-all duration-200 group-hover:scale-105 group-hover:bg-white group-hover:opacity-100"
                  >
                    <Play className="ml-0.5 h-3.5 w-3.5 text-[#8A6B3F]" />
                  </span>
                </div>

                <div className="mt-3.5 space-y-1 px-0.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-serif text-xl font-medium text-[#18181B] transition-colors duration-150 group-hover:text-[#8A6B3F]">
                      {item.name[language]}
                    </h3>
                    <span className="text-xs font-medium text-[#78716C] opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                      {t.cardCta} →
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#57534E]">
                    {item.shortTagline[language]}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
