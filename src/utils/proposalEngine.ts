import {
  AdditionalService,
  CategoryId,
  DurationOption,
  EXPERIENCE_CATEGORIES,
  ExperienceCategory,
} from '../data/conciergeData';
import { Language } from '../i18n/translations';

export interface ComposerInput {
  categoryId: CategoryId | null;
  preferredDate: string;
  endDate: string;
  useDateRange: boolean;
  guestsRaw: string;
  durationId: string;
  selectedAddOnIds: string[];
  preferences: string;
}

export interface ProposalStep {
  stepNumber: string;
  timing: string;
  title: string;
  detail: string;
}

export interface ComposedProposal {
  id: string;
  language: Language;
  category: ExperienceCategory;
  categoryName: string;
  duration: DurationOption;
  durationLabel: string;
  guests: number;
  dateDisplay: string;
  selectedAddOns: AdditionalService[];
  preferencesUsed: string | null;
  experienceName: string;
  editorialSummary: string;
  prestations: string[];
  program: ProposalStep[];
  budgetEstimate: string;
  budgetRationale: string;
}

export interface ValidationResult {
  valid: boolean;
  fieldErrors: Partial<
    Record<
      'category' | 'preferredDate' | 'endDate' | 'guests' | 'duration' | 'compatibility',
      string
    >
  >;
  summaryMessages: string[];
  parsedGuests?: number;
}

export function getTodayISO(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatReadableDate(isoDate: string, language: Language): string {
  if (!isoDate) return '';
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return isoDate;
  const dateObj = new Date(parts[0], parts[1] - 1, parts[2]);
  return dateObj.toLocaleDateString(language === 'fr' ? 'fr-FR' : 'en-US', {
    weekday: 'short',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function validateComposerInput(
  input: ComposerInput,
  language: Language
): ValidationResult {
  const fieldErrors: ValidationResult['fieldErrors'] = {};
  const summaryMessages: string[] = [];
  const today = getTodayISO();
  const isFr = language === 'fr';

  const category = EXPERIENCE_CATEGORIES.find((c) => c.id === input.categoryId) ?? null;

  if (!category) {
    fieldErrors.category = isFr
      ? 'Veuillez sélectionner une catégorie d’expérience pour commencer.'
      : 'Please select an experience category to begin.';
    summaryMessages.push(
      isFr
        ? 'Sélectionnez l’une des six catégories d’expérience.'
        : 'Select one of the six experience categories.'
    );
  }

  if (!input.preferredDate.trim()) {
    fieldErrors.preferredDate = isFr
      ? 'Veuillez choisir une date souhaitée.'
      : 'Please choose your preferred date.';
    summaryMessages.push(
      isFr ? 'Indiquez une date souhaitée.' : 'Provide a preferred date.'
    );
  } else if (input.preferredDate < today) {
    fieldErrors.preferredDate = isFr
      ? 'Les dates passées ne peuvent être orchestrées. Veuillez choisir aujourd’hui ou une date future.'
      : 'Past dates cannot be orchestrated. Please select today or a future date.';
    summaryMessages.push(
      isFr
        ? 'Choisissez une date future (les dates passées sont refusées).'
        : 'Choose a future date (past dates are declined).'
    );
  }

  if (input.useDateRange && input.preferredDate && input.preferredDate >= today) {
    if (!input.endDate.trim()) {
      fieldErrors.endDate = isFr
        ? 'Veuillez sélectionner une date de fin pour votre période.'
        : 'Please select a departure / end date for your period.';
      summaryMessages.push(
        isFr
          ? 'Précisez une date de fin pour la période choisie.'
          : 'Specify an end date for the selected period.'
      );
    } else if (input.endDate <= input.preferredDate) {
      fieldErrors.endDate = isFr
        ? 'La date de fin doit être postérieure à la date d’arrivée.'
        : 'The end date must follow your arrival date.';
      summaryMessages.push(
        isFr
          ? 'Ajustez la date de fin afin qu’elle suive la date de départ.'
          : 'Adjust the end date so it falls after the start date.'
      );
    }
  }

  const trimmedGuests = input.guestsRaw.trim();
  const parsedGuests = Number(trimmedGuests);

  if (!trimmedGuests || Number.isNaN(parsedGuests) || !Number.isInteger(parsedGuests)) {
    fieldErrors.guests = isFr
      ? 'Veuillez saisir un nombre entier de participants valide.'
      : 'Please enter a valid whole number of guests.';
    summaryMessages.push(
      isFr ? 'Saisissez un nombre de participants valide.' : 'Enter a valid number of guests.'
    );
  } else if (parsedGuests < 1) {
    fieldErrors.guests = isFr
      ? 'Au moins 1 participant est requis pour composer une expérience.'
      : 'At least 1 guest is required to compose an experience.';
    summaryMessages.push(
      isFr ? 'Indiquez au moins 1 participant.' : 'Specify at least 1 guest.'
    );
  } else if (parsedGuests > 30) {
    fieldErrors.guests = isFr
      ? 'Au-delà de 30 participants, merci de solliciter directement le bureau de la Maison.'
      : 'For gatherings above 30 guests, please contact the House directly.';
    summaryMessages.push(
      isFr
        ? 'Réduisez le nombre de participants (30 maximum dans le compositeur).'
        : 'Reduce the guest count (maximum 30 guests in the online composer).'
    );
  }

  if (category && !category.durations.some((d) => d.id === input.durationId)) {
    fieldErrors.duration = isFr
      ? 'Veuillez choisir une durée compatible avec cette expérience.'
      : 'Please choose a duration for this experience.';
    summaryMessages.push(
      isFr
        ? 'Sélectionnez une durée correspondant à la catégorie choisie.'
        : 'Select a duration matching your chosen category.'
    );
  }

  if (category && !fieldErrors.guests && parsedGuests > category.maxRecommendedGuests) {
    const catName = category.name[language];
    fieldErrors.compatibility = isFr
      ? `Aucune composition privée « ${catName} » ne correspond à ${parsedGuests} participants (capacité privée jusqu’à ${category.maxRecommendedGuests} personnes). Ajustez le nombre de participants ou optez pour Événements & Accès VIP.`
      : `No private ${catName.toLowerCase()} composition matches ${parsedGuests} guests (private capacity up to ${category.maxRecommendedGuests} guests). Please adjust the guest count or select Events & VIP Access.`;
    summaryMessages.push(
      isFr
        ? `Ajustez le nombre de participants pour ${catName} (jusqu’à ${category.maxRecommendedGuests} personnes).`
        : `Adjust guest count for ${catName} (recommended up to ${category.maxRecommendedGuests} guests).`
    );
  }

  return {
    valid: summaryMessages.length === 0,
    fieldErrors,
    summaryMessages,
    parsedGuests: Number.isInteger(parsedGuests) ? parsedGuests : undefined,
  };
}

export interface LiveBudgetPreview {
  baseEstimate: string;
  addOnsEstimate: string;
  totalEstimate: string;
  addOnsCount: number;
  durationShort: string;
  guests: number;
}

export function formatEur(amount: number, language: Language): string {
  return new Intl.NumberFormat(language === 'fr' ? 'fr-FR' : 'en-US', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount / 100) * 100);
}

export function computeLiveBudgetPreview(
  input: ComposerInput,
  language: Language
): LiveBudgetPreview | null {
  const category = EXPERIENCE_CATEGORIES.find((c) => c.id === input.categoryId);
  if (!category) return null;

  const duration =
    category.durations.find((d) => d.id === input.durationId) ?? category.durations[0];
  const parsed = Number(input.guestsRaw.trim());
  const guests =
    !Number.isNaN(parsed) && Number.isInteger(parsed) && parsed >= 1 && parsed <= 30 ? parsed : 2;

  const selectedAddOns = category.additionalServices.filter((service) =>
    input.selectedAddOnIds.includes(service.id)
  );
  const addOnsTotal = selectedAddOns.reduce((sum, s) => sum + s.budgetIncrementEur, 0);

  const guestScale = guests <= 2 ? 1.0 : guests <= 6 ? 1.25 : guests <= 12 ? 1.65 : 2.15;
  const baseMin = category.baseBudgetEur * duration.multiplier * guestScale;
  const baseMax = baseMin * 1.28;
  const totalMin = baseMin + addOnsTotal;
  const totalMax = baseMax + addOnsTotal * 1.15;

  return {
    baseEstimate: `${formatEur(baseMin, language)} — ${formatEur(baseMax, language)}`,
    addOnsEstimate: `+${formatEur(addOnsTotal, language)}`,
    totalEstimate: `${formatEur(totalMin, language)} — ${formatEur(totalMax, language)}`,
    addOnsCount: selectedAddOns.length,
    durationShort: duration.shortLabel[language],
    guests,
  };
}

export function composeExperienceProposal(
  input: ComposerInput,
  language: Language
): ComposedProposal | null {
  const validation = validateComposerInput(input, language);
  if (!validation.valid || !validation.parsedGuests || !input.categoryId) {
    return null;
  }

  const isFr = language === 'fr';
  const category = EXPERIENCE_CATEGORIES.find((c) => c.id === input.categoryId)!;
  const duration = category.durations.find((d) => d.id === input.durationId)!;
  const categoryName = category.name[language];
  const durationLabel = duration.label[language];
  const durationShort = duration.shortLabel[language];
  const guests = validation.parsedGuests;
  const prefs = input.preferences.trim();
  const hasPrefs = prefs.length > 0;

  const dateDisplay =
    input.useDateRange && input.endDate
      ? `${formatReadableDate(input.preferredDate, language)} — ${formatReadableDate(input.endDate, language)}`
      : formatReadableDate(input.preferredDate, language);

  const selectedAddOns = category.additionalServices.filter((service) =>
    input.selectedAddOnIds.includes(service.id)
  );
  const addOnsBudgetTotal = selectedAddOns.reduce(
    (sum, service) => sum + service.budgetIncrementEur,
    0
  );
  const addOnPrestations = selectedAddOns.map((service) => service.label[language]);
  const proposalKey = `${category.id}-${duration.id}-${guests}-${input.preferredDate}-${selectedAddOns.map((s) => s.id).join(',')}-${language}`;

  const guestScale =
    guests <= 2 ? 1.0 : guests <= 6 ? 1.25 : guests <= 12 ? 1.65 : 2.15;

  const minBudget = category.baseBudgetEur * duration.multiplier * guestScale + addOnsBudgetTotal;
  const maxBudget =
    category.baseBudgetEur * duration.multiplier * guestScale * 1.28 + addOnsBudgetTotal * 1.15;
  const budgetEstimate = `${formatEur(minBudget, language)} — ${formatEur(maxBudget, language)}`;

  const guestLabel = isFr
    ? guests === 1
      ? '1 participant'
      : `${guests} participants`
    : guests === 1
      ? '1 guest'
      : `${guests} guests`;

  const isCoupleOrIntimate = guests <= 2;
  const isGroup = guests >= 7;

  const prefSentence = hasPrefs
    ? isFr
      ? ` Vos préférences (« ${prefs} ») orientent directement le rythme, l’atmosphère et les attentions retenues.`
      : ` Your stated preferences (“${prefs}”) are woven directly into the pacing, atmosphere, and curatorial touches.`
    : '';

  if (category.id === 'yachting') {
    const vesselType = isFr
      ? isGroup
        ? 'superyacht (38 m+ avec pont supérieur et équipage complet)'
        : guests <= 4
          ? 'yacht privé (22 m–28 m) avec capitaine et hôtesse dédiés'
          : 'yacht à moteur (32 m) adapté aux croisières côtières spacieuses'
      : isGroup
        ? 'Superyacht (38m+ with extended sundeck and full crew)'
        : guests <= 4
          ? 'Private motor yacht (22m–28m) with dedicated captain and stewardess'
          : 'Tri-deck motor yacht (32m) tailored for spacious coastal cruising';

    const experienceName = isFr
      ? duration.id === 'sunset-2h'
        ? `Sillage Doré · ${guestLabel}`
        : duration.id === 'multi-night'
          ? `Odyssée Azuréenne · ${guestLabel}`
          : `Sillage Riviera · ${durationShort} pour ${guestLabel}`
      : duration.id === 'sunset-2h'
        ? `Golden Hour Sillage · ${guestLabel}`
        : duration.id === 'multi-night'
          ? `Riviera Sea Odyssey · ${guestLabel}`
          : `Riviera Horizon Charter · ${durationShort} for ${guestLabel}`;

    const prestations = isFr
      ? [
          `Mise à disposition d’un ${vesselType}.`,
          'Navigation le long du littoral de Monaco, du Cap-Ferrat et de Beaulieu.',
          duration.id === 'sunset-2h'
            ? 'Mouillage au crépuscule avec service de cuvées fraîches sur le pont arrière.'
            : 'Pause baignade dans une crique calme et préservée.',
          duration.id === 'sunset-2h'
            ? 'Mises en bouche méditerranéennes servies à bord avant le retour à Port Hercule.'
            : 'Déjeuner de saison préparé et servi à bord.',
          ...(isGroup ? ['Annexe dédiée et coordination nautique pour groupes élargis.'] : []),
          ...(hasPrefs ? [`Attentions à bord inspirées par : ${prefs}.`] : []),
        ]
      : [
          `Private charter of a ${vesselType}.`,
          'Scenic navigation along the Monaco, Cap-Ferrat, and Beaulieu coastline.',
          duration.id === 'sunset-2h'
            ? 'Secluded anchorage at twilight with chilled vintage service on the aft deck.'
            : 'Uninterrupted swimming stop in a calm, sheltered Mediterranean cove.',
          duration.id === 'sunset-2h'
            ? 'Artisanal Riviera canapés served on board before returning to Port Hercule.'
            : 'Curated seasonal lunch prepared and served fresh on board.',
          ...(isGroup ? ['Tender shuttle and dedicated sea-toys coordinator for larger groups.'] : []),
          ...(hasPrefs ? [`Bespoke onboard detailing reflecting: ${prefs}.`] : []),
        ];

    const program: ProposalStep[] =
      duration.id === 'sunset-2h'
        ? isFr
          ? [
              {
                stepNumber: '01',
                timing: '18 h 00',
                title: 'Embarquement discret à Port Hercule',
                detail: `Accueil à bord pour ${guestLabel} avec rafraîchissements servis sur le pont en teck.`,
              },
              {
                stepNumber: '02',
                timing: '18 h 45',
                title: 'Mouillage doré face au Cap-Ferrat',
                detail: 'Parenthèse paisible face aux falaises calcaires à la tombée du jour.',
              },
              {
                stepNumber: '03',
                timing: '20 h 00',
                title: 'Retour illuminé vers Monaco',
                detail: 'Débarquement fluide avec véhicule avec chauffeur à quai sur demande.',
              },
            ]
          : [
              {
                stepNumber: '01',
                timing: '18:00',
                title: 'Discreet embarkation at Port Hercule',
                detail: `Welcome aboard for ${guestLabel} with chilled refreshments on the teak deck.`,
              },
              {
                stepNumber: '02',
                timing: '18:45',
                title: 'Golden hour anchorage off Cap-Ferrat',
                detail: 'Calm evening pause overlooking the Riviera cliffs as dusk settles.',
              },
              {
                stepNumber: '03',
                timing: '20:00',
                title: 'Illuminated return to Monaco',
                detail: 'Smooth disembarkation with optional chauffeured onward transfer.',
              },
            ]
        : duration.id === 'multi-night'
          ? isFr
            ? [
                {
                  stepNumber: '01',
                  timing: 'Jour 1 · 11 h 00',
                  title: 'Embarquement & cap sur la Côte d’Azur',
                  detail: `Départ avitaillé depuis Monaco pour ${guestLabel}, déjeuner au mouillage près de Saint-Jean-Cap-Ferrat.`,
                },
                {
                  stepNumber: '02',
                  timing: 'Jour 2 · Matin',
                  title: 'Îles de Lérins & baies confidentielles',
                  detail: 'Baignade matinale en eaux limpides suivie d’un déjeuner préparé par le chef de bord.',
                },
                {
                  stepNumber: '03',
                  timing: 'Jour 2 · Soir',
                  title: 'Mouillage nocturne & dîner sous les étoiles',
                  detail: 'Dîner dressé à la bougie sur le pont supérieur dans une intimité totale.',
                },
                {
                  stepNumber: '04',
                  timing: 'Dernier après-midi',
                  title: 'Retour à Monaco',
                  detail: 'Navigation douce vers la Principauté avec prise en charge coordonnée des bagages à quai.',
                },
              ]
            : [
                {
                  stepNumber: '01',
                  timing: 'Day 1 · 11:00',
                  title: 'Embarkation & Côte d’Azur crossing',
                  detail: `Provisioned departure from Monaco for ${guestLabel}, lunch at anchor near Saint-Jean-Cap-Ferrat.`,
                },
                {
                  stepNumber: '02',
                  timing: 'Day 2 · Morning',
                  title: 'Îles de Lérins & secluded bays',
                  detail: 'Unhurried morning swim in crystal waters followed by chef-prepared coastal dining.',
                },
                {
                  stepNumber: '03',
                  timing: 'Day 2 · Evening',
                  title: 'Sunset anchorage & stargazing dinner',
                  detail: 'Candlelit dinner served on the upper deck under complete privacy.',
                },
                {
                  stepNumber: '04',
                  timing: 'Final Afternoon',
                  title: 'Return to Monaco',
                  detail: 'Gentle cruise back toward the Principality with coordinated dockside luggage care.',
                },
              ]
          : isFr
            ? [
                {
                  stepNumber: '01',
                  timing: duration.id === 'half-day' ? '09 h 30' : '10 h 00',
                  title: 'Accueil privé au port de Monaco',
                  detail: `Le capitaine et l’équipage accueillent ${guestLabel} à bord du yacht réservé.`,
                },
                {
                  stepNumber: '02',
                  timing: duration.id === 'half-day' ? '10 h 15' : '11 h 00',
                  title: 'Navigation le long de la Riviera',
                  detail: 'Croisière apaisée au large d’Èze-sur-Mer et de la rade de Villefranche.',
                },
                {
                  stepNumber: '03',
                  timing: duration.id === 'half-day' ? '11 h 15' : '12 h 15',
                  title: 'Pause baignade dans une crique préservée',
                  detail: 'Mouillage confidentiel avec accès direct à la mer et service de serviettes.',
                },
                {
                  stepNumber: '04',
                  timing: duration.id === 'half-day' ? '12 h 15' : '13 h 30',
                  title: 'Déjeuner à bord',
                  detail: 'Service méditerranéen préparé selon vos goûts à l’ombre du pont arrière.',
                },
                {
                  stepNumber: '05',
                  timing: duration.id === 'half-day' ? '13 h 30' : '18 h 30',
                  title: 'Retour à Monaco',
                  detail: 'Arrivée paisible en fin de parcours dans le Port Hercule.',
                },
              ]
            : [
                {
                  stepNumber: '01',
                  timing: duration.id === 'half-day' ? '09:30' : '10:00',
                  title: 'Private boarding in Monaco',
                  detail: `Captain and crew welcome ${guestLabel} aboard your reserved motor yacht.`,
                },
                {
                  stepNumber: '02',
                  timing: duration.id === 'half-day' ? '10:15' : '11:00',
                  title: 'Navigation along the Riviera',
                  detail: 'Cruising past Èze-sur-Mer and Villefranche bay at an unhurried pace.',
                },
                {
                  stepNumber: '03',
                  timing: duration.id === 'half-day' ? '11:15' : '12:15',
                  title: 'Swimming stop in a preserved cove',
                  detail: 'Private anchorage with full water-level deck access and plush towels.',
                },
                {
                  stepNumber: '04',
                  timing: duration.id === 'half-day' ? '12:15' : '13:30',
                  title: 'Lunch on board',
                  detail: 'Mediterranean culinary service prepared to your tastes on the shaded aft table.',
                },
                {
                  stepNumber: '05',
                  timing: duration.id === 'half-day' ? '13:30' : '18:30',
                  title: 'Return to Monaco',
                  detail: 'Scenic late-afternoon arrival back into Port Hercule.',
                },
              ];

    return {
      id: proposalKey,
      language,
      category,
      categoryName,
      duration,
      durationLabel,
      guests,
      dateDisplay,
      selectedAddOns,
      preferencesUsed: hasPrefs ? prefs : null,
      experienceName,
      editorialSummary: isFr
        ? `Orchestré pour ${guestLabel} le ${dateDisplay}, cet itinéraire maritime de ${durationShort.toLowerCase()} allie navigation côtière sans contrainte et service attentif à bord.${prefSentence}`
        : `Orchestrated for ${guestLabel} on ${dateDisplay}, this ${durationShort.toLowerCase()} maritime itinerary pairs effortless coastal cruising with attentive onboard service.${prefSentence}`,
      prestations: [...prestations, ...addOnPrestations],
      program,
      budgetEstimate,
      budgetRationale: isFr
        ? `Estimation indicative calibrée pour ${guestLabel} (${durationShort.toLowerCase()}) incluant équipage, avitaillement et service à bord.`
        : `Indicative charter tier calibrated for ${guestLabel} (${durationShort.toLowerCase()}) including crew, fuel allowance, and onboard dining.`,
    };
  }

  if (category.id === 'gastronomy') {
    const experienceName = isFr
      ? isCoupleOrIntimate
        ? `Nocturne Table Privée · ${durationShort}`
        : `Salon Épicurien · ${durationShort} pour ${guestLabel}`
      : isCoupleOrIntimate
        ? `Nocturne Table Privée · ${durationShort}`
        : `Epicurean Salon · ${durationShort} for ${guestLabel}`;

    const prestations = isFr
      ? [
          'Accueil personnalisé et installation immédiate sans attente.',
          `Sélection fictive d’une catégorie de table gastronomique adaptée à ${guestLabel}.`,
          'Organisation du transport privé aller-retour avec chauffeur dédié.',
          isCoupleOrIntimate
            ? 'Table intime en terrasse et attention particulière pour l’occasion.'
            : 'Salon privatif avec service sommelier dédié.',
          ...(hasPrefs ? [`Accords et ambiance guidés par : ${prefs}.`] : []),
        ]
      : [
          'Personal welcome and direct escort without lobby or entrance waiting.',
          `Illustrative table curation within an exceptional Riviera dining category suited to ${guestLabel}.`,
          'Dedicated chauffeured private round-trip transport.',
          isCoupleOrIntimate
            ? 'Intimate terrace seating and subtle celebration detailing.'
            : 'Private dining salon arrangement with dedicated sommelier service.',
          ...(hasPrefs ? [`Menu & ambiance curation guided by: ${prefs}.`] : []),
        ];

    const program: ProposalStep[] =
      duration.id === 'two-hours'
        ? isFr
          ? [
              {
                stepNumber: '01',
                timing: '19 h 00',
                title: 'Arrivée avec chauffeur & accueil dédié',
                detail: 'Dépose discrète et accompagnement immédiat vers un salon de dégustation privé.',
              },
              {
                stepNumber: '02',
                timing: '19 h 20',
                title: 'Dégustation sur mesure & accords de cave',
                detail: `Sélection de millésimes régionaux et créations salées pensées pour ${guestLabel}.`,
              },
              {
                stepNumber: '03',
                timing: '21 h 00',
                title: 'Départ paisible',
                detail: 'Véhicule privé prêt au seuil dès la fin de votre dégustation.',
              },
            ]
          : [
              {
                stepNumber: '01',
                timing: '19:00',
                title: 'Chauffeured arrival & personal welcome',
                detail: 'Discreet drop-off and direct reception into a private tasting salon.',
              },
              {
                stepNumber: '02',
                timing: '19:20',
                title: 'Curated tasting & cellar pairing',
                detail: `Guided flight of regional vintages and signature bites tailored for ${guestLabel}.`,
              },
              {
                stepNumber: '03',
                timing: '21:00',
                title: 'Unhurried departure',
                detail: 'Private vehicle waiting at the threshold upon your signal.',
              },
            ]
        : duration.id === 'full-day'
          ? isFr
            ? [
                {
                  stepNumber: '01',
                  timing: '11 h 00',
                  title: 'Départ avec chauffeur vers l’arrière-pays',
                  detail: 'Visite privée de domaine avec dégustation d’huiles d’olive et de crus locaux.',
                },
                {
                  stepNumber: '02',
                  timing: '13 h 30',
                  title: 'Déjeuner du chef au cœur des vignes',
                  detail: `Menu de saison dressé dans une cour ombragée pour ${guestLabel}.`,
                },
                {
                  stepNumber: '03',
                  timing: '19 h 30',
                  title: 'Dîner gastronomique à Monte-Carlo',
                  detail: 'Table en terrasse face à la Méditerranée avec attention sucrée personnalisée.',
                },
                {
                  stepNumber: '04',
                  timing: '22 h 30',
                  title: 'Retour en véhicule privé',
                  detail: 'Trajet nocturne silencieux vers votre résidence ou hôtel.',
                },
              ]
            : [
                {
                  stepNumber: '01',
                  timing: '11:00',
                  title: 'Chauffeured departure into the Provençal hills',
                  detail: 'Private estate visit with artisanal olive oil and cellar tasting.',
                },
                {
                  stepNumber: '02',
                  timing: '13:30',
                  title: 'Chef’s vineyard lunch',
                  detail: `Seasonal menu served in a shaded estate courtyard for ${guestLabel}.`,
                },
                {
                  stepNumber: '03',
                  timing: '19:30',
                  title: 'Evening fine-dining reservation in Monte-Carlo',
                  detail: 'Terrace table overlooking the Mediterranean with bespoke dessert attention.',
                },
                {
                  stepNumber: '04',
                  timing: '22:30',
                  title: 'Private return transfer',
                  detail: 'Silent evening return to your residence or hotel.',
                },
              ]
          : isFr
            ? [
                {
                  stepNumber: '01',
                  timing: '19 h 30',
                  title: 'Prise en charge privée & accueil sur place',
                  detail: 'Arrivée en berline et installation directe à votre table vue mer.',
                },
                {
                  stepNumber: '02',
                  timing: '20 h 00',
                  title: 'Apéritif & ouverture du menu personnalisé',
                  detail: `Mise en bouche et progression gastronomique imaginées pour ${guestLabel}.`,
                },
                {
                  stepNumber: '03',
                  timing: '21 h 15',
                  title: 'Cuisine d’auteur & attention particulière',
                  detail: 'Plats signatures accordés aux vins choisis avec une délicate touche finale.',
                },
                {
                  stepNumber: '04',
                  timing: '23 h 15',
                  title: 'Retour fluide avec chauffeur',
                  detail: 'Votre chauffeur dédié vous attend à la sortie pour un retour en toute quiétude.',
                },
              ]
            : [
                {
                  stepNumber: '01',
                  timing: '19:30',
                  title: 'Chauffeured collection & personal arrival',
                  detail: 'Private sedan pickup and immediate escort to your reserved sea-view table.',
                },
                {
                  stepNumber: '02',
                  timing: '20:00',
                  title: 'Aperitif & personalized menu opening',
                  detail: `Welcome pour and tasting progression tailored for ${guestLabel}.`,
                },
                {
                  stepNumber: '03',
                  timing: '21:15',
                  title: 'Signature gastronomy & special attention',
                  detail: 'Main courses paired with curated vintages and discreet celebratory finishing touch.',
                },
                {
                  stepNumber: '04',
                  timing: '23:15',
                  title: 'Seamless return transport',
                  detail: 'Your dedicated chauffeur awaits outside for a quiet return.',
                },
              ];

    return {
      id: proposalKey,
      language,
      category,
      categoryName,
      duration,
      durationLabel,
      guests,
      dateDisplay,
      selectedAddOns,
      preferencesUsed: hasPrefs ? prefs : null,
      experienceName,
      editorialSummary: isFr
        ? `Conçue pour ${guestLabel} le ${dateDisplay}, cette expérience gastronomique associe placement privilégié, transport privé fluide et hospitalité attentive.${prefSentence}`
        : `Designed for ${guestLabel} on ${dateDisplay}, this culinary experience unites privileged table placement, seamless private transport, and thoughtful hospitality.${prefSentence}`,
      prestations: [...prestations, ...addOnPrestations],
      program,
      budgetEstimate,
      budgetRationale: isFr
        ? `Estimation gastronomique et transport privé pour ${guestLabel} (${durationShort.toLowerCase()}), hors grands flacons de collection.`
        : `Indicative culinary & private chauffeur estimate for ${guestLabel} (${durationShort.toLowerCase()}), excluding rare cellar acquisitions.`,
    };
  }

  if (category.id === 'aviation') {
    const aircraftLabel = isFr
      ? isGroup
        ? 'jet super-midsize ou duo d’hélicoptères bimoteurs VIP'
        : 'jet léger exécutif ou hélicoptère bimoteur VIP'
      : isGroup
        ? 'Super-midsize jet or dual executive twin-engine helicopters'
        : 'Light executive jet or twin-engine VIP helicopter';

    const experienceName = isFr
      ? `Corridor Aérien & Terrestre · ${durationShort}`
      : `Sovereign Air & Ground Corridor · ${durationShort}`;

    const prestations = isFr
      ? [
          `Coordination d’un ${aircraftLabel} pour ${guestLabel}.`,
          'Accès aux terminaux d’aviation d’affaires avec prise en charge accélérée des bagages.',
          'Flotte de berlines avec chauffeur dès le pied de l’appareil.',
          'Veille horaire continue synchronisée avec votre programme à Monaco.',
          ...(hasPrefs ? [`Configuration cabine et transfert adaptés à : ${prefs}.`] : []),
        ]
      : [
          `Dedicated ${aircraftLabel} coordinated for ${guestLabel}.`,
          'Private executive terminal access with expedited luggage care.',
          'Tarmac-to-door Mercedes-Maybach or equivalent chauffeured fleet.',
          'Real-time flight-watch and schedule synchronization with your Monaco itinerary.',
          ...(hasPrefs ? [`Cabin & transfer customization noting: ${prefs}.`] : []),
        ];

    const program: ProposalStep[] = isFr
      ? [
          {
            stepNumber: '01',
            timing: 'T - 20 min',
            title: 'Réception en salon FBO privé',
            detail: `Accueil confidentiel pour ${guestLabel} avec accès piste direct sans file d’attente.`,
          },
          {
            stepNumber: '02',
            timing: 'Décollage',
            title: 'Vol privé ou liaison côtière en hélicoptère',
            detail: 'Cabine apaisée avec rafraîchissements préparés selon vos habitudes avant le départ.',
          },
          {
            stepNumber: '03',
            timing: 'Arrivée',
            title: 'Relais sur tarmac avec chauffeur dédié',
            detail: 'Transition immédiate de la passerelle à votre berline de prestige.',
          },
          ...(duration.id !== 'two-hours'
            ? [
                {
                  stepNumber: '04',
                  timing: 'En continu',
                  title: 'Disponibilité permanente de la flotte',
                  detail: 'Équipage et véhicules maintenus en alerte souple selon l’évolution de votre emploi du temps.',
                },
              ]
            : []),
        ]
      : [
          {
            stepNumber: '01',
            timing: 'T - 20 min',
            title: 'Private FBO lounge reception',
            detail: `Discreet arrival for ${guestLabel} with direct tarmac escort and zero terminal queues.`,
          },
          {
            stepNumber: '02',
            timing: 'Departure',
            title: 'Private flight or coastal rotorcraft leg',
            detail: 'Quiet cabin atmosphere with bespoke light refreshments arranged prior to takeoff.',
          },
          {
            stepNumber: '03',
            timing: 'Arrival',
            title: 'Tarmac handover to dedicated chauffeur',
            detail: 'Immediate transition from aircraft steps to your waiting prestige vehicle.',
          },
          ...(duration.id !== 'two-hours'
            ? [
                {
                  stepNumber: '04',
                  timing: 'Throughout',
                  title: 'Continuous standby coordination',
                  detail: 'Fleet and flight window held flexible in real time as your schedule evolves.',
                },
              ]
            : []),
        ];

    return {
      id: proposalKey,
      language,
      category,
      categoryName,
      duration,
      durationLabel,
      guests,
      dateDisplay,
      selectedAddOns,
      preferencesUsed: hasPrefs ? prefs : null,
      experienceName,
      editorialSummary: isFr
        ? `Façonnée pour ${guestLabel} le ${dateDisplay}, cette orchestration aérienne et terrestre supprime toute attente entre votre départ et votre arrivée en Principauté.${prefSentence}`
        : `Tailored for ${guestLabel} on ${dateDisplay}, this aviation and ground-fleet orchestration ensures every kilometer between departure and Monaco passes without friction.${prefSentence}`,
      prestations: [...prestations, ...addOnPrestations],
      program,
      budgetEstimate,
      budgetRationale: isFr
        ? `Fourchette indicative aviation et flotte au sol pour ${guestLabel} (${durationShort.toLowerCase()}), variable selon le trajet final.`
        : `Indicative aviation & ground standby range for ${guestLabel} (${durationShort.toLowerCase()}), varying by final routing.`,
    };
  }

  if (category.id === 'stays') {
    const propertyScale = isFr
      ? isGroup
        ? 'grand domaine côtier de 6 à 8 chambres avec personnel de maison complet'
        : guests <= 4
          ? 'villa d’architecte de 2 à 3 chambres ou suite penthouse de palace'
          : 'résidence méditerranéenne de 4 à 5 chambres face à la mer'
      : isGroup
        ? 'Grand 6-to-8-bedroom coastal estate with full private staff'
        : guests <= 4
          ? 'Architectural 2-to-3-bedroom cliffside villa or palace penthouse suite'
          : '4-to-5-bedroom Riviera residence overlooking the sea';

    const experienceName = isFr
      ? `Sanctuaire en Principauté · ${durationShort} pour ${guestLabel}`
      : `Principality Sanctuary · ${durationShort} for ${guestLabel}`;

    const prestations = isFr
      ? [
          `Sélection d’une ${propertyScale} près de Monaco ou du Cap-Ferrat.`,
          'Préparation et approvisionnement sur mesure avant votre arrivée.',
          'Accueil privé à l’aéroport et transfert avec chauffeur jusqu’à la résidence.',
          'Interlocuteur dédié tout au long du séjour pour vos tables et sorties.',
          ...(hasPrefs ? [`Atmosphère et intendance adaptées à : ${prefs}.`] : []),
        ]
      : [
          `Curation of a ${propertyScale} near Monaco or Cap-Ferrat.`,
          'Pre-arrival provisioning according to household and dietary preferences.',
          'Private airport arrival greeting and chauffeured transfer to the residence.',
          'Dedicated house liaison throughout your stay for daily dining and leisure.',
          ...(hasPrefs ? [`Residence atmosphere & lifestyle details adapted to: ${prefs}.`] : []),
        ];

    const program: ProposalStep[] = isFr
      ? [
          {
            stepNumber: '01',
            timing: 'Jour 1 · Arrivée',
            title: 'Accueil aéroport & installation à la résidence',
            detail: `Transfert direct pour ${guestLabel} jusqu’à votre demeure préparée, avec bagages disposés en suite.`,
          },
          {
            stepNumber: '02',
            timing: 'Jour 1 · Soir',
            title: 'Premier dîner privé à la villa',
            detail: 'Apéritif paisible au bord du bassin suivi d’un dîner préparé sur place.',
          },
          {
            stepNumber: '03',
            timing: 'Au fil du séjour',
            title: 'Rythme azuréen sur mesure',
            detail: 'Coordination quotidienne mêlant sorties en mer, bien-être et réservations confidentielles.',
          },
          {
            stepNumber: '04',
            timing: 'Départ',
            title: 'Clôture sereine & transfert retour',
            detail: 'Aide aux bagages sur demande et liaison synchronisée vers l’héliport ou l’aéroport.',
          },
        ]
      : [
          {
            stepNumber: '01',
            timing: 'Day 1 · Arrival',
            title: 'Seamless airport reception & estate welcome',
            detail: `Direct chauffeur transfer to your prepared residence for ${guestLabel} with luggage placed in-suite.`,
          },
          {
            stepNumber: '02',
            timing: 'Day 1 · Evening',
            title: 'First-night private dinner at the villa',
            detail: 'Quiet sunset aperitif by the pool followed by an unhurried private chef dinner.',
          },
          {
            stepNumber: '03',
            timing: 'Mid-Stay',
            title: 'Bespoke Riviera rhythm',
            detail: 'Daily concierge curation balancing sea excursions, wellness, and private reservations.',
          },
          {
            stepNumber: '04',
            timing: 'Departure',
            title: 'Effortless check-out & onward flight',
            detail: 'Private packing assistance if desired and synchronized transfer to the heliport or airport.',
          },
        ];

    return {
      id: proposalKey,
      language,
      category,
      categoryName,
      duration,
      durationLabel,
      guests,
      dateDisplay,
      selectedAddOns,
      preferencesUsed: hasPrefs ? prefs : null,
      experienceName,
      editorialSummary: isFr
        ? `Pensé pour ${guestLabel} sur la période du ${dateDisplay}, ce séjour privé vous place dans une sérénité absolue avec une intendance orchestrée en toute discrétion.${prefSentence}`
        : `Conceived for ${guestLabel} across ${dateDisplay}, this private stay places you in complete Mediterranean serenity with household details handled invisibly.${prefSentence}`,
      prestations: [...prestations, ...addOnPrestations],
      program,
      budgetEstimate,
      budgetRationale: isFr
        ? `Estimation indicative de résidence et d’orchestration pour ${guestLabel} (${durationShort.toLowerCase()}).`
        : `Indicative residence & concierge orchestration estimate for ${guestLabel} (${durationShort.toLowerCase()}).`,
    };
  }

  if (category.id === 'events') {
    const experienceName = isFr
      ? `Privilège Monte-Carlo · ${durationShort} pour ${guestLabel}`
      : `Monte-Carlo Privilege · ${durationShort} for ${guestLabel}`;

    const prestations = isFr
      ? [
          `Accès privilégié et espace d’hospitalité réservé pour ${guestLabel}.`,
          'Arrivée en véhicule avec chauffeur au plus près des accès dédiés.',
          'Hospitalité champagne et gastronomie sur terrasse panoramique.',
          'Hôte de conciergerie présent pour fluidifier chaque déplacement sur place.',
          ...(hasPrefs ? [`Accueil et placement ajustés selon : ${prefs}.`] : []),
        ]
      : [
          `Privileged VIP access and reserved hospitality enclosure for ${guestLabel}.`,
          'Private chauffeured arrival directly to dedicated VIP drop-off zones.',
          'Champagne and gourmet hospitality curated on an overlooking terrace.',
          'Dedicated on-site concierge host ensuring seamless movement throughout the venue.',
          ...(hasPrefs ? [`Access & hosting nuances tailored for: ${prefs}.`] : []),
        ];

    const program: ProposalStep[] = isFr
      ? [
          {
            stepNumber: '01',
            timing: 'Arrivée',
            title: 'Transfert privé & accès dédié',
            detail: `Accueil prioritaire pour ${guestLabel} à l’écart des flux publics jusqu’à votre salon réservé.`,
          },
          {
            stepNumber: '02',
            timing: 'Ouverture',
            title: 'Réception en terrasse & hospitalité',
            detail: 'Verre d’accueil et point de vue dégagé sur Monte-Carlo.',
          },
          {
            stepNumber: '03',
            timing: 'Temps fort',
            title: 'Immersion privilégiée au cœur de l’événement',
            detail: 'Accompagnement discret continu avec pause gastronomique ou salon privé.',
          },
          {
            stepNumber: '04',
            timing: 'Clôture',
            title: 'Départ prioritaire & suite de soirée',
            detail: 'Sortie fluide vers votre véhicule stationné ou prolongation vers un dîner privé.',
          },
        ]
      : [
          {
            stepNumber: '01',
            timing: 'Arrival',
            title: 'Chauffeured transfer & credentialed entry',
            detail: `Private escort bypassing public queues for ${guestLabel} directly to your reserved salon.`,
          },
          {
            stepNumber: '02',
            timing: 'Opening',
            title: 'Terrace reception & hospitality',
            detail: 'Welcome vintage pour and unobstructed vantage point over Monte-Carlo.',
          },
          {
            stepNumber: '03',
            timing: 'Main Moment',
            title: 'Privileged program immersion',
            detail: 'Continuous discreet hosting with private dining or intermission lounge access.',
          },
          {
            stepNumber: '04',
            timing: 'Close',
            title: 'Priority departure & evening continuation',
            detail: 'Seamless exit with vehicle staged curbside or onward private supper.',
          },
        ];

    return {
      id: proposalKey,
      language,
      category,
      categoryName,
      duration,
      durationLabel,
      guests,
      dateDisplay,
      selectedAddOns,
      preferencesUsed: hasPrefs ? prefs : null,
      experienceName,
      editorialSummary: isFr
        ? `Orchestré pour ${guestLabel} le ${dateDisplay}, cet accès privilégié conjugue emplacements d’exception à Monte-Carlo et hospitalité mesurée.${prefSentence}`
        : `Orchestrated for ${guestLabel} on ${dateDisplay}, this VIP access itinerary combines prime Monte-Carlo vantage points with unhurried, discreet hosting.${prefSentence}`,
      prestations: [...prestations, ...addOnPrestations],
      program,
      budgetEstimate,
      budgetRationale: isFr
        ? `Estimation indicative d’hospitalité VIP et transport privé pour ${guestLabel} (${durationShort.toLowerCase()}).`
        : `Indicative VIP hospitality & private transport estimate for ${guestLabel} (${durationShort.toLowerCase()}).`,
    };
  }

  // Wellness & Personal Services
  const experienceName = isFr
    ? duration.id === 'two-hours'
      ? `Rituel Minéral · ${guestLabel}`
      : `Retraite Sanctuaire Méditerranéen · ${durationShort}`
    : duration.id === 'two-hours'
      ? `Mineral Stillness Ritual · ${guestLabel}`
      : `Mediterranean Sanctuary Retreat · ${durationShort}`;

  const prestations = isFr
    ? [
        `Accès privatif à un sanctuaire thermal haut de gamme pour ${guestLabel}.`,
        'Soins réparateurs personnalisés selon vos besoins d’énergie et de récupération.',
        'Temps de relaxation calme face à l’horizon méditerranéen.',
        'Transfert aller-retour avec chauffeur privé sur simple demande.',
        ...(hasPrefs ? [`Ambiance et protocoles adaptés à : ${prefs}.`] : []),
      ]
    : [
        `Private access to a serene thermal spa sanctuary reserved for ${guestLabel}.`,
        'Bespoke restorative treatments tailored to individual energy and recovery goals.',
        'Unhurried quiet relaxation period overlooking the Mediterranean horizon.',
        'Discreet private round-trip chauffeur transfer on request.',
        ...(hasPrefs ? [`Ritual ambiance & therapeutic notes tailored to: ${prefs}.`] : []),
      ];

  const program: ProposalStep[] =
    duration.id === 'two-hours'
      ? isFr
        ? [
            {
              stepNumber: '01',
              timing: '10 h 00',
              title: 'Accueil discret au sanctuaire',
              detail: `Installation en suite privée pour ${guestLabel} avec infusion botanique et échange rapide.`,
            },
            {
              stepNumber: '02',
              timing: '10 h 20',
              title: 'Soin réparateur personnalisé',
              detail: 'Protocole profond de 60 minutes calibré pour relâcher tensions et fatigue de voyage.',
            },
            {
              stepNumber: '03',
              timing: '11 h 25',
              title: 'Quiétude thermale privée',
              detail: 'Moment de repos face à la mer avant de poursuivre votre journée à votre rythme.',
            },
          ]
        : [
            {
              stepNumber: '01',
              timing: '10:00',
              title: 'Discreet sanctuary arrival',
              detail: `Private suite welcome for ${guestLabel} with botanical infusion and brief consultation.`,
            },
            {
              stepNumber: '02',
              timing: '10:20',
              title: 'Personalized restorative treatment',
              detail: '60-minute deep-recovery protocol tailored to tension and jet-lag relief.',
            },
            {
              stepNumber: '03',
              timing: '11:25',
              title: 'Private thermal stillness',
              detail: 'Quiet sea-view relaxation and unhurried preparation for the day ahead.',
            },
          ]
      : isFr
        ? [
            {
              stepNumber: '01',
              timing: duration.id === 'half-day' ? '14 h 00' : '09 h 30',
              title: 'Transfert privé & accueil apaisé',
              detail: `Arrivée accompagnée pour ${guestLabel} directement en suite de pierre privatisée.`,
            },
            {
              stepNumber: '02',
              timing: duration.id === 'half-day' ? '14 h 30' : '10 h 15',
              title: 'Rituels corporels sur mesure',
              detail: 'Soins experts mêlant hydrothérapie minérale et techniques manuelles profondes.',
            },
            {
              stepNumber: '03',
              timing: duration.id === 'half-day' ? '16 h 15' : '13 h 00',
              title: 'Collation saine & repos face à la mer',
              detail: 'Cuisine légère de saison et accès exclusif au bassin chauffé.',
            },
            {
              stepNumber: '04',
              timing: duration.id === 'half-day' ? '18 h 00' : '17 h 30',
              title: 'Retour en douceur',
              detail: 'Trajet retour avec chauffeur vers votre résidence ou hôtel dans le calme.',
            },
          ]
        : [
            {
              stepNumber: '01',
              timing: duration.id === 'half-day' ? '14:00' : '09:30',
              title: 'Private transfer & tranquil check-in',
              detail: `Escorted arrival for ${guestLabel} directly into a privatized stone wellness suite.`,
            },
            {
              stepNumber: '02',
              timing: duration.id === 'half-day' ? '14:30' : '10:15',
              title: 'Bespoke body & cellular rituals',
              detail: 'Tailored practitioner care combining mineral hydrotherapy and deep manual therapy.',
            },
            {
              stepNumber: '03',
              timing: duration.id === 'half-day' ? '16:15' : '13:00',
              title: 'Nourishing pause & sea-facing rest',
              detail: 'Light seasonal wellness cuisine and private vitality pool access.',
            },
            {
              stepNumber: '04',
              timing: duration.id === 'half-day' ? '18:00' : '17:30',
              title: 'Gentle re-entry & return transfer',
              detail: 'Chauffeured return to your residence or hotel in total calm.',
            },
          ];

  return {
    id: proposalKey,
    language,
    category,
    categoryName,
    duration,
    durationLabel,
    guests,
    dateDisplay,
    selectedAddOns,
    preferencesUsed: hasPrefs ? prefs : null,
    experienceName,
    editorialSummary: isFr
      ? `Imaginée pour ${guestLabel} le ${dateDisplay}, cette parenthèse de ressourcement protège votre temps dans un calme architectural absolu, avec soins dédiés et logistique fluide.${prefSentence}`
      : `Curated for ${guestLabel} on ${dateDisplay}, this restorative experience shields your time in quiet architectural calm, bespoke care, and effortless door-to-door logistics.${prefSentence}`,
    prestations: [...prestations, ...addOnPrestations],
    program,
    budgetEstimate,
    budgetRationale: isFr
      ? `Estimation indicative sanctuaire privé et soins pour ${guestLabel} (${durationShort.toLowerCase()}).`
      : `Indicative private sanctuary & treatment estimate for ${guestLabel} (${durationShort.toLowerCase()}).`,
  };
}
