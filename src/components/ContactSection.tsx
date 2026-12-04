import { ArrowRight, PhoneCall } from 'lucide-react';
import { Language, TRANSLATIONS } from '../i18n/translations';

interface ContactSectionProps {
  language: Language;
  onOpenCallbackModal: () => void;
}

export function ContactSection({ language, onOpenCallbackModal }: ContactSectionProps) {
  const t = TRANSLATIONS[language].contact;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-b border-[#ECE7DF] bg-[#FAF8F4] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#8A6B3F]">
              {t.kickerRight}
            </p>

            <h2
              id="contact-heading"
              className="font-serif text-3xl font-medium leading-tight text-[#18181B] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              {t.title}
            </h2>

            <p className="text-base leading-[1.7] text-[#57534E]">{t.intro}</p>
          </div>

          <div className="shrink-0 space-y-2.5">
            <button
              type="button"
              onClick={onOpenCallbackModal}
              className="group inline-flex min-h-[50px] items-center gap-2.5 rounded-xl bg-[#18181B] px-7 py-3 text-sm font-medium text-[#FAF8F4] transition-colors duration-200 hover:bg-[#8A6B3F] whitespace-nowrap cursor-pointer"
            >
              <PhoneCall className="h-4 w-4 text-[#C8B58B]" aria-hidden="true" />
              <span>{t.ctaButton}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
