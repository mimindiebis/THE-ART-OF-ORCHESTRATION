import { Language, TRANSLATIONS } from '../i18n/translations';

interface FooterProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  onNavigateHome: (sectionId?: string) => void;
  onOpenComposer: () => void;
  onOpenContactModal: () => void;
}

export function Footer({
  language,
  onChangeLanguage,
  onNavigateHome,
  onOpenComposer,
  onOpenContactModal,
}: FooterProps) {
  const t = TRANSLATIONS[language].footer;

  return (
    <footer className="bg-[#F2EFE9] py-12 text-xs text-[#57534E]">
      <div className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-8 px-6 lg:flex-row lg:items-center lg:px-10">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2.5">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="text-[#8A6B3F]"
            >
              <rect x="3" y="3" width="18" height="18" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            <span className="font-serif text-sm font-medium tracking-[0.08em] uppercase text-[#18181B]">
              THE ART OF ORCHESTRATION
            </span>
          </div>
          <p className="font-medium text-[#18181B]">{t.location}</p>
          <p>{t.demoDesk}</p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <nav
            aria-label={language === 'fr' ? 'Navigation secondaire' : 'Footer navigation'}
            className="flex flex-wrap items-center gap-6 text-xs font-medium"
          >
            <button
              type="button"
              onClick={() => onNavigateHome()}
              className="transition-colors hover:text-[#18181B] cursor-pointer"
            >
              {t.homeLink}
            </button>
            <button
              type="button"
              onClick={() => onNavigateHome('expertise')}
              className="transition-colors hover:text-[#18181B] cursor-pointer"
            >
              {t.expertiseLink}
            </button>
            <button
              type="button"
              onClick={onOpenComposer}
              className="transition-colors hover:text-[#18181B] cursor-pointer"
            >
              {t.composeLink}
            </button>
            <button
              type="button"
              onClick={onOpenContactModal}
              className="transition-colors hover:text-[#18181B] cursor-pointer"
            >
              {t.contactLink}
            </button>
          </nav>

          <div
            role="group"
            aria-label={t.languageLabel}
            className="inline-flex items-center rounded-md border border-[#D6D0C4] bg-white p-0.5"
          >
            <button
              type="button"
              aria-pressed={language === 'fr'}
              onClick={() => onChangeLanguage('fr')}
              className={`min-h-[30px] rounded px-2.5 py-1 text-xs font-semibold uppercase transition-colors cursor-pointer ${
                language === 'fr'
                  ? 'bg-[#18181B] text-[#FAF8F4]'
                  : 'text-[#57534E] hover:text-[#18181B]'
              }`}
            >
              FR
            </button>
            <button
              type="button"
              aria-pressed={language === 'en'}
              onClick={() => onChangeLanguage('en')}
              className={`min-h-[30px] rounded px-2.5 py-1 text-xs font-semibold uppercase transition-colors cursor-pointer ${
                language === 'en'
                  ? 'bg-[#18181B] text-[#FAF8F4]'
                  : 'text-[#57534E] hover:text-[#18181B]'
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-[1240px] border-t border-[#E4DFD5] px-6 pt-6 lg:px-10">
        <p className="text-[11px] leading-relaxed text-[#78716C]">{t.legalNotice}</p>
      </div>
    </footer>
  );
}
