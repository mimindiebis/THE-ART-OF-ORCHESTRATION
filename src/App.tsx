import { useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { CategoryId, EXPERIENCE_CATEGORIES } from './data/conciergeData';
import { Language, TRANSLATIONS } from './i18n/translations';
import {
  ComposedProposal,
  ComposerInput,
  composeExperienceProposal,
} from './utils/proposalEngine';
import { ActiveView, Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HomeShowcaseSection } from './components/HomeShowcaseSection';
import { ExperienceComposerSection } from './components/ExperienceComposerSection';
import { AgencyServicesSection } from './components/AgencyServicesSection';
import { ContactSection } from './components/ContactSection';
import { ConciergeCallbackModal } from './components/ConciergeCallbackModal';
import { Footer } from './components/Footer';

export default function App() {
  const [language, setLanguage] = useState<Language>('fr');
  const [activeView, setActiveView] = useState<ActiveView>('home');

  const defaultCategory =
    EXPERIENCE_CATEGORIES.find((c) => c.id === 'stays') ?? EXPERIENCE_CATEGORIES[0];

  const [composerInput, setComposerInput] = useState<ComposerInput>({
    categoryId: defaultCategory.id,
    preferredDate: '',
    endDate: '',
    useDateRange: false,
    guestsRaw: '2',
    durationId: defaultCategory.durations[0].id,
    selectedAddOnIds: [],
    preferences: '',
  });
  const [isProposalActive, setIsProposalActive] = useState(false);

  const [isCallbackModalOpen, setIsCallbackModalOpen] = useState(false);
  const [callbackPrefill, setCallbackPrefill] = useState<{
    notes: string;
    version: number;
  }>({
    notes: '',
    version: 0,
  });

  useEffect(() => {
    document.documentElement.lang = language;
    document.title =
      language === 'fr'
        ? 'THE ART OF ORCHESTRATION · Conciergerie Privée — Monaco'
        : 'THE ART OF ORCHESTRATION · Private Concierge — Monaco';
  }, [language]);

  const composedProposal = useMemo<ComposedProposal | null>(() => {
    if (!isProposalActive) return null;
    return composeExperienceProposal(composerInput, language);
  }, [isProposalActive, composerInput, language]);

  const scrollToSection = (id: string) => {
    window.requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const handleNavigateHome = (sectionId?: string) => {
    setActiveView('home');
    if (sectionId) {
      window.setTimeout(() => scrollToSection(sectionId), 40);
    } else {
      window.scrollTo(0, 0);
    }
  };

  const handleOpenAgency = () => {
    setActiveView('agency');
    window.scrollTo(0, 0);
  };

  const handleOpenComposer = () => {
    setActiveView('composer');
    window.scrollTo(0, 0);
  };

  const handleSelectHomeExperience = (categoryId: CategoryId) => {
    const category = EXPERIENCE_CATEGORIES.find((c) => c.id === categoryId);
    if (!category) return;

    setIsProposalActive(false);
    setComposerInput((prev) => ({
      ...prev,
      categoryId,
      selectedAddOnIds: prev.categoryId === categoryId ? prev.selectedAddOnIds : [],
      durationId: category.durations.some((d) => d.id === prev.durationId)
        ? prev.durationId
        : category.durations[0].id,
    }));

    setActiveView('composer');
    window.scrollTo(0, 0);
  };

  const handleGenerateProposal = (): boolean => {
    const generated = composeExperienceProposal(composerInput, language);
    if (!generated) {
      setIsProposalActive(false);
      return false;
    }
    setIsProposalActive(true);
    return true;
  };

  const handleOpenDirectCallback = () => {
    setIsCallbackModalOpen(true);
  };

  const handleContactWithProposal = (proposal: ComposedProposal) => {
    const tContact = TRANSLATIONS[language].contact;

    setCallbackPrefill((prev) => ({
      notes: tContact.inquiryPrefillBody({
        categoryName: proposal.categoryName,
        experienceName: proposal.experienceName,
        dateDisplay: proposal.dateDisplay,
        guests: proposal.guests,
        durationLabel: proposal.durationLabel,
        budgetEstimate: proposal.budgetEstimate,
        selectedAddOnLabels: proposal.selectedAddOns.map((addon) => addon.label[language]),
        preferencesUsed: proposal.preferencesUsed,
      }),
      version: prev.version + 1,
    }));

    setIsCallbackModalOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF8F4] text-[#18181B]">
        <a
          href={
            activeView === 'home'
              ? '#experiences'
              : activeView === 'agency'
                ? '#agency-page'
                : '#composer-stage'
          }
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-[#18181B] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#FAF8F4]"
        >
          {TRANSLATIONS[language].skipLink}
        </a>

        <Header
          language={language}
          activeView={activeView}
          onChangeLanguage={setLanguage}
          onNavigateHome={handleNavigateHome}
          onOpenAgency={handleOpenAgency}
          onOpenComposer={handleOpenComposer}
          onOpenContactModal={handleOpenDirectCallback}
        />

        <main>
          {activeView === 'home' && (
            <>
              <HeroSection
                language={language}
                onDiscoverClick={handleOpenAgency}
                onExploreStaysClick={() => scrollToSection('experiences')}
              />

              <HomeShowcaseSection
                language={language}
                onSelectExperience={handleSelectHomeExperience}
              />

              <ContactSection
                language={language}
                onOpenCallbackModal={handleOpenDirectCallback}
              />
            </>
          )}

          {activeView === 'agency' && (
            <AgencyServicesSection
              language={language}
              onBackToHome={() => handleNavigateHome()}
              onOpenComposer={handleOpenComposer}
              onOpenCallbackModal={handleOpenDirectCallback}
            />
          )}

          {activeView === 'composer' && (
            <ExperienceComposerSection
              language={language}
              input={composerInput}
              proposal={composedProposal}
              onBackToHome={() => handleNavigateHome()}
              onChangeInput={setComposerInput}
              onGenerateProposal={handleGenerateProposal}
              onModifyCriteria={() => setIsProposalActive(false)}
              onContactWithProposal={handleContactWithProposal}
            />
          )}
        </main>

        <Footer
          language={language}
          onNavigateHome={handleNavigateHome}
          onOpenAgency={handleOpenAgency}
          onOpenComposer={handleOpenComposer}
        />

        <ConciergeCallbackModal
          isOpen={isCallbackModalOpen}
          language={language}
          prefillNotes={callbackPrefill.notes}
          prefillVersion={callbackPrefill.version}
          onClose={() => setIsCallbackModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
