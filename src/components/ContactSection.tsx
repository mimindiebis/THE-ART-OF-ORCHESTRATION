import { useState } from 'react';
import { ArrowRight, PhoneCall } from 'lucide-react';
import { SITE_MEDIA } from '../data/conciergeData';
import { Language, TRANSLATIONS } from '../i18n/translations';

interface ContactSectionProps {
  language: Language;
  onOpenCallbackModal: () => void;
}

export function ContactSection({ language, onOpenCallbackModal }: ContactSectionProps) {
  const [imageError, setImageError] = useState(false);
  const t = TRANSLATIONS[language].contact;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-b border-[#E6E1D8] bg-[#FAF8F4] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 rounded-2xl border border-[#E4DFD5] bg-white p-6 shadow-xs sm:p-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-5 lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#8A6B3F]">
              {t.kickerLeft} · {t.kickerRight}
            </p>

            <h2
              id="contact-heading"
              className="font-serif text-3xl font-medium leading-tight text-[#18181B] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              {t.title}
            </h2>

            <p className="max-w-xl text-base leading-[1.7] text-[#57534E]">{t.intro}</p>

            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenCallbackModal}
                className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-md bg-[#18181B] px-6 py-3 text-sm font-medium text-[#FAF8F4] transition-colors duration-200 hover:bg-[#8A6B3F] whitespace-nowrap cursor-pointer"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                <span>{t.ctaButton}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>

            <p className="text-xs text-[#78716C]">{t.backdropNote}</p>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#E6E1D8] bg-[#EAE5DC]">
              {!imageError ? (
                <img
                  src={SITE_MEDIA.nightBackdrop.src}
                  alt={SITE_MEDIA.nightBackdrop.alt[language]}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="h-full w-full bg-[#EAE5DC]" />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
