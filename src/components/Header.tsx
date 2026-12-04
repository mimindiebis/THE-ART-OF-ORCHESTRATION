import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = TRANSLATIONS[language].nav;

  const handleMobileAction = (action: () => void) => {
    setMobileMenuOpen(false);
    action();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6E1D8] bg-[#FAF8F4]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        {/* Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleMobileAction(() => onNavigateHome())}
          className="inline-flex min-w-0 items-center gap-2 font-serif text-xs font-medium tracking-[0.08em] uppercase text-[#18181B] transition-colors duration-200 hover:text-[#8A6B3F] sm:text-sm lg:text-base cursor-pointer"
        >
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0 text-[#8A6B3F]"
          >
            <rect x="3" y="3" width="18" height="18" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          <span className="truncate">THE ART OF ORCHESTRATION</span>
        </button>

        {/* Desktop Navigation (lg+) */}
        <nav
          aria-label={language === 'fr' ? 'Navigation principale' : 'Primary navigation'}
          className="hidden items-center gap-6 lg:flex xl:gap-8"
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

        {/* Desktop Primary CTA & Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenComposer}
            className="hidden min-h-[40px] rounded-md bg-[#18181B] px-4 py-2 text-xs font-medium tracking-[0.02em] text-[#FAF8F4] transition-colors duration-200 hover:bg-[#8A6B3F] whitespace-nowrap sm:inline-flex sm:items-center cursor-pointer"
          >
            {t.cta}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={language === 'fr' ? 'Ouvrir le menu' : 'Toggle menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E4DFD5] bg-white text-[#18181B] transition-colors hover:border-[#8A6B3F] lg:hidden cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile/Tablet Dropdown Drawer (< lg) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-[#E6E1D8] bg-[#FAF8F4] lg:hidden"
          >
            <nav
              aria-label={language === 'fr' ? 'Menu mobile' : 'Mobile navigation'}
              className="mx-auto flex max-w-[1240px] flex-col gap-1 px-4 py-4 sm:px-6"
            >
              <button
                type="button"
                onClick={() => handleMobileAction(() => onNavigateHome())}
                className={`min-h-[44px] rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors cursor-pointer ${
                  activeView === 'home'
                    ? 'bg-white text-[#18181B]'
                    : 'text-[#57534E] hover:bg-white hover:text-[#18181B]'
                }`}
              >
                {t.home}
              </button>

              <button
                type="button"
                onClick={() => handleMobileAction(() => onNavigateHome('expertise'))}
                className="min-h-[44px] rounded-lg px-3 py-2 text-left text-sm font-medium text-[#57534E] transition-colors hover:bg-white hover:text-[#18181B] cursor-pointer"
              >
                {t.expertise}
              </button>

              <button
                type="button"
                onClick={() => handleMobileAction(onOpenComposer)}
                className={`min-h-[44px] rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors cursor-pointer ${
                  activeView === 'composer'
                    ? 'bg-white text-[#8A6B3F]'
                    : 'text-[#57534E] hover:bg-white hover:text-[#18181B]'
                }`}
              >
                {t.compose}
              </button>

              <button
                type="button"
                onClick={() => handleMobileAction(onOpenContactModal)}
                className="min-h-[44px] rounded-lg px-3 py-2 text-left text-sm font-medium text-[#57534E] transition-colors hover:bg-white hover:text-[#18181B] cursor-pointer"
              >
                {t.contact}
              </button>

              <div className="pt-2 sm:hidden">
                <button
                  type="button"
                  onClick={() => handleMobileAction(onOpenComposer)}
                  className="min-h-[46px] w-full rounded-md bg-[#18181B] px-4 py-2.5 text-center text-xs font-medium tracking-[0.02em] text-[#FAF8F4] transition-colors hover:bg-[#8A6B3F] cursor-pointer"
                >
                  {t.cta}
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
