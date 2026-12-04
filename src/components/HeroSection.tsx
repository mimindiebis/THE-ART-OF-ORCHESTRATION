import { SITE_MEDIA } from '../data/conciergeData';
import { Language, TRANSLATIONS } from '../i18n/translations';
import { MonacoSkylineHero } from './ui/monaco-skyline-hero';

interface HeroSectionProps {
  language: Language;
  onDiscoverClick: () => void;
  onExploreStaysClick: () => void;
}

export function HeroSection({
  language,
  onDiscoverClick,
  onExploreStaysClick,
}: HeroSectionProps) {
  const t = TRANSLATIONS[language].hero;

  return (
    <section id="home">
      <MonacoSkylineHero
        videoSrc={SITE_MEDIA.heroVideo}
        posterSrc={SITE_MEDIA.hero.src}
        imageAlt={SITE_MEDIA.hero.alt[language]}
        kicker={t.kickerRight}
        headline={t.headline}
        intro={t.intro}
        primaryCtaLabel={t.primaryCta}
        secondaryCtaLabel={t.secondaryCta}
        scrollHintLabel={language === 'fr' ? 'Défiler' : 'Scroll'}
        pauseVideoLabel={t.pauseVideo}
        playVideoLabel={t.playVideo}
        onPrimaryCtaClick={onExploreStaysClick}
        onSecondaryCtaClick={onDiscoverClick}
      />
    </section>
  );
}
