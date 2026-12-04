import { Language, TRANSLATIONS } from '../i18n/translations';

export type ActiveView = 'home' | 'composer';

interface HeaderProps {
  language: Language;
  activeView: ActiveView;
  onNavigateHome: (sectionId?: string) => void;
  onOpenComposer: () => void;
  onOpenContactModal: () => void;
}

export function Header({
  language,
  activeView,
  onNavigateHome,
  onOpenComposer,
  onOpenContactModal,
}: HeaderProps) {
  const t = TRANSLATIONS[language].nav;

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6E1D8] bg-[#FAF8F4]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-8 px-6 lg:px-10">
        <button
          type="button"
          onClick={() => onNavigateHome()}
          className="inline-flex items-center gap-2.5 font-serif text-sm font-medium tracking-[0.08em] uppercase text-[#18181B] transition-colors duration-200 hover:text-[#8A6B3F] whitespace-nowrap shrink-0 sm:text-base cursor-pointer"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0 text-[#8A6B3F]"
          >
            <rect x="3" y="3" width="18" height="18" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          <span>THE ART OF ORCHESTRATION</span>
        </button>

        <nav
          aria-label={language === 'fr' ? 'Navigation principale' : 'Primary navigation'}
          className="hidden items-center gap-7 md:flex"
        >
          <button
            type="button"
            onClick={() => onNavigateHome()}
            className={`text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
              activeView === 'home' ? 'text-[#18181B]' : 'text-[#57534E] hover:text-[#18181B]'
            }`}
          >
            {t.home}
          </button>

          <button
            type="button"
            onClick={() => onNavigateHome('expertise')}
            className="text-sm font-medium text-[#57534E] transition-colors duration-200 hover:text-[#18181B] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.expertise}
          </button>

          <button
            type="button"
            onClick={onOpenComposer}
            className={`text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
              activeView === 'composer' ? 'text-[#8A6B3F]' : 'text-[#57534E] hover:text-[#18181B]'
            }`}
          >
            {t.compose}
          </button>

          <button
            type="button"
            onClick={onOpenContactModal}
            className="text-sm font-medium text-[#57534E] transition-colors duration-200 hover:text-[#18181B] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.contact}
          </button>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenComposer}
            className="min-h-[40px] rounded-md bg-[#18181B] px-4 py-2 text-xs font-medium tracking-[0.02em] text-[#FAF8F4] transition-colors duration-200 hover:bg-[#8A6B3F] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.cta}
          </button>
        </div>
      </div>
    </header>
  );
}
