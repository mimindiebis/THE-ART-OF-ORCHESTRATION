import { Language } from '../i18n/translations';

export type CategoryId =
  | 'yachting'
  | 'gastronomy'
  | 'aviation'
  | 'stays'
  | 'events'
  | 'wellness';

export interface LocalizedText {
  fr: string;
  en: string;
}

export interface DurationOption {
  id: string;
  label: LocalizedText;
  shortLabel: LocalizedText;
  multiplier: number;
}

export interface AdditionalService {
  id: string;
  label: LocalizedText;
  detail: LocalizedText;
  budgetIncrementEur: number;
}

export interface ExperienceCategory {
  id: CategoryId;
  index: string;
  name: LocalizedText;
  shortTagline: LocalizedText;
  expertiseDescription: LocalizedText;
  teaserHeadline: LocalizedText;
  teaserDescription: LocalizedText;
  videoUrl: string;
  image: string;
  imageAlt: LocalizedText;
  maxRecommendedGuests: number;
  durations: DurationOption[];
  baseBudgetEur: number;
  additionalServices: AdditionalService[];
}

export const SITE_MEDIA = {
  heroVideo: '/videos/hero-monaco.mp4',
  hero: {
    src: '/src/assets/images/hero_monaco_twilight_1796374924160.jpg',
    alt: {
      fr: 'Vue crépusculaire sur le Port Hercule de Monaco avec yachts au mouillage et falaises illuminées de Monte-Carlo',
      en: 'Twilight view over Monaco Port Hercule with moored yachts and illuminated Monte-Carlo cliffs',
    } as Record<Language, string>,
  },
  house: {
    src: '/src/assets/images/chauffeur_monaco_evening_1796375712013.jpg',
    alt: {
      fr: 'Berline privée patientant discrètement devant l’entrée d’un palace illuminé à Monte-Carlo',
      en: 'Discreet private limousine waiting before an illuminated Belle Époque palace entrance in Monte-Carlo',
    } as Record<Language, string>,
  },
  nightBackdrop: {
    src: '/src/assets/images/monaco_night_signature_1796375711832.jpg',
    alt: {
      fr: 'Panorama nocturne illuminé de Monaco et de son port face à la Méditerranée',
      en: 'Illuminated Monaco skyline and harbor overlooking the Mediterranean Sea at night',
    } as Record<Language, string>,
  },
};

export const EXPERIENCE_CATEGORIES: ExperienceCategory[] = [
  {
    id: 'yachting',
    index: '01',
    name: {
      fr: 'Yachting & Maritime',
      en: 'Yachting & Maritime',
    },
    shortTagline: {
      fr: 'Croisières privées, criques préservées et navigation azuréenne',
      en: 'Private charters, secluded coves & Riviera navigation',
    },
    expertiseDescription: {
      fr: 'Location de yachts privés, sorties à la journée vers le Cap-Ferrat et hospitalité en mer au départ de Port Hercule.',
      en: 'Private motor yachts, day charters along Cap-Ferrat, and seamless maritime hospitality from Port Hercule.',
    },
    teaserHeadline: {
      fr: 'Cap sur la Méditerranée confidentielle',
      en: 'Setting Sail Along the Riviera',
    },
    teaserDescription: {
      fr: 'Découvrez la douceur d’une journée en mer entre criques turquoise, pont en teck ensoleillé et déjeuner préparé à bord.',
      en: 'Immerse yourself in calm turquoise coves, teak decks bathed in golden light, and attentive service on open water.',
    },
    videoUrl: '/videos/teaser-yachting.mp4',
    image: '/src/assets/images/universe_evasion_yacht_1796374924873.jpg',
    imageAlt: {
      fr: 'Yacht privé blanc au mouillage dans une crique turquoise de la Côte d’Azur au coucher du soleil',
      en: 'Private white motor yacht anchored in a secluded turquoise Mediterranean cove at golden hour',
    },
    maxRecommendedGuests: 16,
    baseBudgetEur: 6800,
    durations: [
      {
        id: 'sunset-2h',
        label: { fr: 'Deux heures (Croisière crépusculaire)', en: 'Two Hours (Sunset Cruise)' },
        shortLabel: { fr: 'Deux heures', en: 'Two hours' },
        multiplier: 0.65,
      },
      {
        id: 'half-day',
        label: { fr: 'Demi-journée', en: 'Half-Day' },
        shortLabel: { fr: 'Demi-journée', en: 'Half-day' },
        multiplier: 1.0,
      },
      {
        id: 'full-day',
        label: { fr: 'Journée complète', en: 'Full Day' },
        shortLabel: { fr: 'Journée complète', en: 'Full day' },
        multiplier: 1.75,
      },
      {
        id: 'multi-night',
        label: { fr: 'Plusieurs nuits (Croisière)', en: 'Several Nights (Charter)' },
        shortLabel: { fr: 'Plusieurs nuits', en: 'Several nights' },
        multiplier: 4.5,
      },
    ],
    additionalServices: [
      {
        id: 'yacht-chef',
        label: { fr: 'Chef privé & menu dégustation à bord', en: 'Private onboard chef tasting menu' },
        detail: {
          fr: 'Menu méditerranéen préparé minute sur le yacht.',
          en: 'Freshly prepared Mediterranean tasting menu served on deck.',
        },
        budgetIncrementEur: 1400,
      },
      {
        id: 'yacht-sommelier',
        label: { fr: 'Sommelier & sélection de cuvées rares', en: 'Sommelier & rare vintage curation' },
        detail: {
          fr: 'Accords champagnes et rosés de domaine servis frais.',
          en: 'Chilled vintage champagnes and estate Provence pairings.',
        },
        budgetIncrementEur: 950,
      },
      {
        id: 'yacht-toys',
        label: { fr: 'Seabob, paddle & loisirs nautiques', en: 'Seabob, paddleboards & water toys' },
        detail: {
          fr: 'Équipement prêt à l’eau lors des escales en crique.',
          en: 'Ready-to-launch water toys during secluded cove stops.',
        },
        budgetIncrementEur: 850,
      },
      {
        id: 'yacht-transfer',
        label: { fr: 'Transfert berline jusqu’à l’embarquement', en: 'Chauffeured dockside transfer' },
        detail: {
          fr: 'Prise en charge porte-à-quai à Port Hercule.',
          en: 'Door-to-pier chauffeured arrival at Port Hercule.',
        },
        budgetIncrementEur: 450,
      },
    ],
  },
  {
    id: 'gastronomy',
    index: '02',
    name: {
      fr: 'Gastronomie & Art de vivre',
      en: 'Gastronomy & Lifestyle',
    },
    shortTagline: {
      fr: 'Dîners privés, grandes tables et sélection de grands crus',
      en: 'Private dining, Michelin tables & rare cellar curation',
    },
    expertiseDescription: {
      fr: 'Tables confidentielles face à la mer, expériences de chef privé et accords mets-vins façonnés selon vos goûts.',
      en: 'Confidential cliffside tables, private chef experiences, and rare vintage pairings curated to your palate.',
    },
    teaserHeadline: {
      fr: 'L’intimité d’une haute table face à la mer',
      en: 'Intimate Gastronomy Overlooking the Sea',
    },
    teaserDescription: {
      fr: 'Lumières tamisées, terrasses privées dominant la Méditerranée et accueil sans attente du premier verre au dernier instant.',
      en: 'Candlelit stone terraces above the Mediterranean with unhurried personal service from aperitif to final pour.',
    },
    videoUrl: '/videos/teaser-gastronomy.mp4',
    image: '/src/assets/images/universe_art_de_vivre_dining_1796374926468.jpg',
    imageAlt: {
      fr: 'Table gastronomique dressée à la bougie sur une terrasse face à la Méditerranée au crépuscule',
      en: 'Intimate candlelit fine dining table on a stone terrace overlooking the Mediterranean Sea at dusk',
    },
    maxRecommendedGuests: 14,
    baseBudgetEur: 1400,
    durations: [
      {
        id: 'two-hours',
        label: { fr: 'Deux heures (Dégustation privée)', en: 'Two Hours (Private Tasting)' },
        shortLabel: { fr: 'Deux heures', en: 'Two hours' },
        multiplier: 0.85,
      },
      {
        id: 'evening',
        label: { fr: 'Soirée', en: 'Evening' },
        shortLabel: { fr: 'Soirée', en: 'Evening' },
        multiplier: 1.25,
      },
      {
        id: 'half-day',
        label: { fr: 'Demi-journée (Marché & table du chef)', en: 'Half-Day (Market & Chef Table)' },
        shortLabel: { fr: 'Demi-journée', en: 'Half-day' },
        multiplier: 1.65,
      },
      {
        id: 'full-day',
        label: { fr: 'Journée complète (Itinéraire culinaire)', en: 'Full Day (Riviera Culinary Route)' },
        shortLabel: { fr: 'Journée complète', en: 'Full day' },
        multiplier: 2.6,
      },
    ],
    additionalServices: [
      {
        id: 'gastro-cellar',
        label: { fr: 'Accords mets & grands crus de garde', en: 'Rare cellar vintage pairing' },
        detail: {
          fr: 'Sélection de flacons commentée par un sommelier dédié.',
          en: 'Curated vintage selection guided by a dedicated sommelier.',
        },
        budgetIncrementEur: 750,
      },
      {
        id: 'gastro-floral',
        label: { fr: 'Scénographie florale & table d’apparat', en: 'Bespoke floral table styling' },
        detail: {
          fr: 'Compositions florales fraîches et menus calligraphiés.',
          en: 'Fresh bespoke floral styling and custom printed menus.',
        },
        budgetIncrementEur: 480,
      },
      {
        id: 'gastro-chauffeur',
        label: { fr: 'Chauffeur en attente toute la soirée', en: 'Standby private chauffeur all evening' },
        detail: {
          fr: 'Véhicule dédié disponible à votre rythme jusqu’au retour.',
          en: 'Dedicated luxury sedan waiting at your convenience.',
        },
        budgetIncrementEur: 550,
      },
      {
        id: 'gastro-music',
        label: { fr: 'Duo acoustique discret en terrasse', en: 'Discreet acoustic terrace musician' },
        detail: {
          fr: 'Ambiance musicale feutrée pour un dîner en tête-à-tête.',
          en: 'Soft acoustic accompaniment for private celebration evenings.',
        },
        budgetIncrementEur: 900,
      },
    ],
  },
  {
    id: 'aviation',
    index: '03',
    name: {
      fr: 'Aviation privée & Transport',
      en: 'Private Aviation & Transport',
    },
    shortTagline: {
      fr: 'Jets privés, transferts en hélicoptère et chauffeurs dédiés',
      en: 'Private jets, helicopter links & chauffeured fleets',
    },
    expertiseDescription: {
      fr: 'Coordination d’aviation privée, liaisons côtières en hélicoptère et berlines avec chauffeur à travers l’Europe.',
      en: 'Executive aviation coordination, coastal helicopter transfers, and dedicated chauffeured vehicles across Europe.',
    },
    teaserHeadline: {
      fr: 'Du tarmac au palace, sans aucune attente',
      en: 'Tarmac to Monte-Carlo in Total Fluidity',
    },
    teaserDescription: {
      fr: 'Chaque correspondance aérienne et terrestre est synchronisée à la minute près pour préserver votre temps et votre tranquillité.',
      en: 'Private terminals, coastal rotorcraft transfers, and waiting chauffeurs synchronized to the minute.',
    },
    videoUrl: '/videos/teaser-aviation.mp4',
    image: '/src/assets/images/private_jet_arrival_1796375711545.jpg',
    imageAlt: {
      fr: 'Jet privé stationné sur le tarmac de la Côte d’Azur au crépuscule avec passerelle éclairée',
      en: 'Sleek private jet parked on a French Riviera tarmac at twilight with illuminated boarding stairs',
    },
    maxRecommendedGuests: 12,
    baseBudgetEur: 5200,
    durations: [
      {
        id: 'two-hours',
        label: { fr: 'Deux heures (Transfert point à point)', en: 'Two Hours (Point-to-Point Transfer)' },
        shortLabel: { fr: 'Deux heures', en: 'Two hours' },
        multiplier: 0.75,
      },
      {
        id: 'half-day',
        label: { fr: 'Demi-journée (Mise à disposition)', en: 'Half-Day (Standby Fleet)' },
        shortLabel: { fr: 'Demi-journée', en: 'Half-day' },
        multiplier: 1.35,
      },
      {
        id: 'full-day',
        label: { fr: 'Journée complète (Aviation & berline)', en: 'Full Day (Regional Aviation & Car)' },
        shortLabel: { fr: 'Journée complète', en: 'Full day' },
        multiplier: 2.4,
      },
      {
        id: 'multi-night',
        label: { fr: 'Plusieurs nuits (Itinéraire multi-étapes)', en: 'Several Nights (Multi-Leg Itinerary)' },
        shortLabel: { fr: 'Plusieurs nuits', en: 'Several nights' },
        multiplier: 4.8,
      },
    ],
    additionalServices: [
      {
        id: 'avi-heli',
        label: { fr: 'Liaison hélicoptère Nice ↔ Monaco', en: 'Nice ↔ Monaco helicopter link' },
        detail: {
          fr: 'Vol panoramique de 7 minutes directement vers l’héliport.',
          en: '7-minute coastal flight directly into Monaco heliport.',
        },
        budgetIncrementEur: 1200,
      },
      {
        id: 'avi-fbo',
        label: { fr: 'Salon VIP FBO & passage accéléré', en: 'Private FBO lounge & fast-track' },
        detail: {
          fr: 'Formalités privées hors des terminaux commerciaux.',
          en: 'Discreet customs and tarmac boarding away from public terminals.',
        },
        budgetIncrementEur: 700,
      },
      {
        id: 'avi-catering',
        label: { fr: 'Gastronomie sur mesure en cabine', en: 'Bespoke in-flight fine catering' },
        detail: {
          fr: 'Plateaux chauds et sélection de boissons préparés selon vos goûts.',
          en: 'Custom inflight dining and vintage refreshments curated prior to takeoff.',
        },
        budgetIncrementEur: 650,
      },
      {
        id: 'avi-luggage',
        label: { fr: 'Fourgon bagages & accueil hôtel direct', en: 'Dedicated luggage van & room placement' },
        detail: {
          fr: 'Acheminement séparé de vos malles directement en suite.',
          en: 'Separate luggage vehicle ensuring bags await inside your suite.',
        },
        budgetIncrementEur: 480,
      },
    ],
  },
  {
    id: 'stays',
    index: '04',
    name: {
      fr: 'Séjours privés',
      en: 'Private Stays',
    },
    shortTagline: {
      fr: 'Villas d’architecte, résidences et suites de prestige',
      en: 'Villas, private residences & palace suites',
    },
    expertiseDescription: {
      fr: 'Villas dominant la mer, domaines confidentiels et intendance complète façonnée autour de votre séjour.',
      en: 'Architectural cliffside villas, discreet coastal estates, and full household orchestration tailored to your stay.',
    },
    teaserHeadline: {
      fr: 'Votre demeure privée face à l’horizon azuréen',
      en: 'Your Private Riviera Sanctuary',
    },
    teaserDescription: {
      fr: 'Architecture contemporaine en pierre claire, piscines à débordement et personnel attentionné pour vous sentir chez vous dès la première minute.',
      en: 'Cliffside limestone architecture, infinity pools, and effortless household care prepared prior to arrival.',
    },
    videoUrl: '/videos/teaser-stays.mp4',
    image: '/src/assets/images/private_stays_villa_1796376505538.jpg',
    imageAlt: {
      fr: 'Terrasse de villa privée face à la mer avec piscine à débordement au crépuscule près de Monaco',
      en: 'Ultra-luxury cliffside private villa terrace with infinity pool overlooking Monaco coast at dusk',
    },
    maxRecommendedGuests: 16,
    baseBudgetEur: 9500,
    durations: [
      {
        id: 'two-nights',
        label: { fr: '2 nuits (Escapade)', en: '2 Nights (Weekend Escape)' },
        shortLabel: { fr: '2 nuits', en: '2 nights' },
        multiplier: 1.8,
      },
      {
        id: 'four-nights',
        label: { fr: '3 à 5 nuits (Séjour prolongé)', en: '3–5 Nights (Extended Stay)' },
        shortLabel: { fr: '3 à 5 nuits', en: '3–5 nights' },
        multiplier: 3.4,
      },
      {
        id: 'seven-nights',
        label: { fr: 'Une semaine (7 nuits)', en: 'One Week (7 Nights)' },
        shortLabel: { fr: '7 nuits', en: '7 nights' },
        multiplier: 5.8,
      },
      {
        id: 'fourteen-nights',
        label: { fr: 'Plusieurs semaines (14+ nuits)', en: 'Several Weeks (14+ Nights)' },
        shortLabel: { fr: '14+ nuits', en: '14+ nights' },
        multiplier: 10.5,
      },
    ],
    additionalServices: [
      {
        id: 'stay-butler',
        label: { fr: 'Majordome & intendance dédiée', en: 'Dedicated butler & household care' },
        detail: {
          fr: 'Service quotidien discret et coordination de toute la maison.',
          en: 'Seamless daily household management and personal care.',
        },
        budgetIncrementEur: 1800,
      },
      {
        id: 'stay-chef',
        label: { fr: 'Chef à demeure (petits-déjeuners & dîners)', en: 'Private residence chef' },
        detail: {
          fr: 'Cuisine sur mesure servie sur la terrasse face à la mer.',
          en: 'Daily seasonal menus served privately on your sea-view terrace.',
        },
        budgetIncrementEur: 2200,
      },
      {
        id: 'stay-provisioning',
        label: { fr: 'Approvisionnement cave & épicerie fine', en: 'Pre-arrival pantry & cellar stocking' },
        detail: {
          fr: 'Vos produits, fleurs et vins favoris prêts avant votre arrivée.',
          en: 'Favorite vintages, fresh blooms, and provisions arranged ahead of arrival.',
        },
        budgetIncrementEur: 800,
      },
      {
        id: 'stay-wellness',
        label: { fr: 'Coach ou soins bien-être à la villa', en: 'In-villa wellness & yoga practitioner' },
        detail: {
          fr: 'Séances matinales ou massages privés au bord de la piscine.',
          en: 'Morning movement sessions or therapeutic treatments poolside.',
        },
        budgetIncrementEur: 950,
      },
    ],
  },
  {
    id: 'events',
    index: '05',
    name: {
      fr: 'Événements & Accès VIP',
      en: 'Events & VIP Access',
    },
    shortTagline: {
      fr: 'Soirées privées, premières et loges privilégiées',
      en: 'Private galas, premieres & privileged access',
    },
    expertiseDescription: {
      fr: 'Terrasses panoramiques d’hospitalité, soirées culturelles privées et accueil privilégié au cœur de Monte-Carlo.',
      en: 'Privileged hospitality terraces, private cultural evenings, and bespoke event hosting in Monte-Carlo.',
    },
    teaserHeadline: {
      fr: 'Aux premières loges des soirées monégasques',
      en: 'Front-Row Privilege in Monte-Carlo',
    },
    teaserDescription: {
      fr: 'Accès confidentiels, terrasses dominant Port Hercule illuminé et hospitalité pensée pour savourer chaque instant sans foule.',
      en: 'Private vantage terraces overlooking illuminated Port Hercule with effortless hosting from arrival to close.',
    },
    videoUrl: '/videos/teaser-events.mp4',
    image: '/src/assets/images/events_vip_access_1796376506610.jpg',
    imageAlt: {
      fr: 'Terrasse de réception privée VIP dominant les lumières du port de Monte-Carlo de nuit',
      en: 'Private VIP evening terrace overlooking illuminated Monte-Carlo harbor with champagne and candlelight',
    },
    maxRecommendedGuests: 20,
    baseBudgetEur: 4200,
    durations: [
      {
        id: 'two-hours',
        label: { fr: 'Deux heures (Accès privé)', en: 'Two Hours (Private Viewing)' },
        shortLabel: { fr: 'Deux heures', en: 'Two hours' },
        multiplier: 0.8,
      },
      {
        id: 'evening',
        label: { fr: 'Soirée de gala & hospitalité', en: 'Evening Gala & Hospitality' },
        shortLabel: { fr: 'Soirée', en: 'Evening' },
        multiplier: 1.4,
      },
      {
        id: 'full-day',
        label: { fr: 'Journée complète d’événement', en: 'Full Event Day' },
        shortLabel: { fr: 'Journée complète', en: 'Full day' },
        multiplier: 2.2,
      },
      {
        id: 'multi-night',
        label: { fr: 'Plusieurs nuits (Programme complet)', en: 'Several Nights (Full Program)' },
        shortLabel: { fr: 'Plusieurs nuits', en: 'Several nights' },
        multiplier: 4.9,
      },
    ],
    additionalServices: [
      {
        id: 'evt-terrace',
        label: { fr: 'Terrasse ou loge privative dédiée', en: 'Private panoramic hospitality terrace' },
        detail: {
          fr: 'Espace réservé avec vue dégagée et service continu.',
          en: 'Reserved overlooking salon with dedicated service.',
        },
        budgetIncrementEur: 1900,
      },
      {
        id: 'evt-host',
        label: { fr: 'Hôte de conciergerie dédié sur place', en: 'Dedicated on-site concierge host' },
        detail: {
          fr: 'Accueil dès le véhicule et fluidité des déplacements internes.',
          en: 'Curbside reception and seamless navigation throughout the venue.',
        },
        budgetIncrementEur: 650,
      },
      {
        id: 'evt-styling',
        label: { fr: 'Mise en beauté & préparation en suite', en: 'In-suite styling & evening preparation' },
        detail: {
          fr: 'Coiffure, maquillage ou retouche sur mesure avant votre départ.',
          en: 'Private hair, grooming, or wardrobe steaming prior to departure.',
        },
        budgetIncrementEur: 750,
      },
      {
        id: 'evt-after',
        label: { fr: 'Prolongation souper privé nocturne', en: 'Late-evening private supper continuation' },
        detail: {
          fr: 'Table calme réservée après la fin de l’événement.',
          en: 'Quiet late supper table held exclusively for your party afterward.',
        },
        budgetIncrementEur: 900,
      },
    ],
  },
  {
    id: 'wellness',
    index: '06',
    name: {
      fr: 'Bien-être & Services privés',
      en: 'Wellness & Personal Services',
    },
    shortTagline: {
      fr: 'Sanctuaires thermaux privés, soins sur mesure et sérénité',
      en: 'Private spa sanctuaries, bespoke care & stillness',
    },
    expertiseDescription: {
      fr: 'Suites thermales privatisées, protocoles de soins sur mesure et retraites dédiées au ressourcement.',
      en: 'Privatized thermal suites, bespoke restorative treatments, and unhurried personal well-being retreats.',
    },
    teaserHeadline: {
      fr: 'Parenthèse de silence et de régénération',
      en: 'Unhurried Stillness & Restoration',
    },
    teaserDescription: {
      fr: 'Bassins thermaux minéraux face à la mer, lumière apaisée et soins pensés pour restaurer pleinement votre énergie.',
      en: 'Warm mineral vitality pools overlooking the sea, soft dawn light, and bespoke therapies restoring complete balance.',
    },
    videoUrl: '/videos/teaser-wellness.mp4',
    image: '/src/assets/images/universe_bien_etre_spa_1796374927047.jpg',
    imageAlt: {
      fr: 'Sanctuaire spa privé en pierre sombre avec bassin à débordement face à la mer à l’aube',
      en: 'Minimalist dark stone private spa sanctuary with warm infinity pool overlooking the sea at dawn',
    },
    maxRecommendedGuests: 8,
    baseBudgetEur: 1800,
    durations: [
      {
        id: 'two-hours',
        label: { fr: 'Deux heures (Rituel ciblé)', en: 'Two Hours (Targeted Ritual)' },
        shortLabel: { fr: 'Deux heures', en: 'Two hours' },
        multiplier: 0.75,
      },
      {
        id: 'half-day',
        label: { fr: 'Demi-journée (Sanctuaire privé)', en: 'Half-Day Sanctuary' },
        shortLabel: { fr: 'Demi-journée', en: 'Half-day' },
        multiplier: 1.25,
      },
      {
        id: 'full-day',
        label: { fr: 'Journée complète (Ressourcement)', en: 'Full-Day Restoration' },
        shortLabel: { fr: 'Journée complète', en: 'Full day' },
        multiplier: 2.1,
      },
      {
        id: 'multi-night',
        label: { fr: 'Plusieurs nuits (Retraite privée)', en: 'Several Nights (Private Retreat)' },
        shortLabel: { fr: 'Plusieurs nuits', en: 'Several nights' },
        multiplier: 4.2,
      },
    ],
    additionalServices: [
      {
        id: 'well-duo',
        label: { fr: 'Soin synchronisé à quatre mains', en: 'Four-hand synchronized therapy' },
        detail: {
          fr: 'Deux praticiens experts pour une récupération profonde.',
          en: 'Two master therapists working in harmony for deep recovery.',
        },
        budgetIncrementEur: 600,
      },
      {
        id: 'well-sound',
        label: { fr: 'Bain sonore & relaxation guidée privée', en: 'Private sound bath & guided stillness' },
        detail: {
          fr: 'Séance acoustique apaisante en suite thermale privatisée.',
          en: 'Restorative acoustic meditation inside a privatized stone suite.',
        },
        budgetIncrementEur: 450,
      },
      {
        id: 'well-botanical',
        label: { fr: 'Table botanique & jus pressés sur mesure', en: 'Botanical menu & cold-pressed infusions' },
        detail: {
          fr: 'Collation légère préparée selon votre profil bien-être.',
          en: 'Light seasonal refreshments tailored to your wellness goals.',
        },
        budgetIncrementEur: 320,
      },
      {
        id: 'well-transfer',
        label: { fr: 'Transfert silencieux porte-à-porte', en: 'Silent door-to-door electric sedan' },
        detail: {
          fr: 'Trajet apaisé afin de prolonger le calme après le soin.',
          en: 'Whisper-quiet transfer preserving post-treatment calm.',
        },
        budgetIncrementEur: 380,
      },
    ],
  },
];
