import { Language, TRANSLATIONS } from '../i18n/translations';

interface FooterProps {
  language: Language;
  onNavigateHome: (sectionId?: string) => void;
  onOpenAgency: () => void;
  onOpenComposer: () => void;
}

export function Footer({
  language,
  onNavigateHome,
  onOpenAgency,
  onOpenComposer,
}: FooterProps) {
  const t = TRANSLATIONS[language].footer;

  return (
    <footer className="bg-[#F4F1EB] py-10 text-xs text-[#57534E]">
      <div className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-10">
        <div className="space-y-1">
          <span className="font-serif text-sm font-medium tracking-[0.08em] uppercase text-[#18181B]">
            THE ART OF ORCHESTRATION
          </span>
          <p className="text-[#78716C]">{t.demoDesk}</p>
        </div>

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
            onClick={onOpenAgency}
            className="transition-colors hover:text-[#18181B] cursor-pointer"
          >
            {t.servicesLink}
          </button>
          <button
            type="button"
            onClick={onOpenComposer}
            className="transition-colors hover:text-[#18181B] cursor-pointer"
          >
            {t.composeLink}
          </button>
        </nav>
      </div>

      <div className="mx-auto mt-6 max-w-[1240px] border-t border-[#E6E1D8] px-4 pt-5 sm:px-6 lg:px-10">
        <p className="text-[11px] leading-relaxed text-[#78716C]">{t.legalNotice}</p>
      </div>
    </footer>
  );
}
