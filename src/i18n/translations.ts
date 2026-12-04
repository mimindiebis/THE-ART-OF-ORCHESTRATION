export type Language = 'fr' | 'en';

export interface SiteTranslations {
  skipLink: string;
  nav: {
    home: string;
    services: string;
    compose: string;
    contact: string;
    cta: string;
  };
  hero: {
    kickerRight: string;
    headline: string;
    intro: string;
    primaryCta: string;
    secondaryCta: string;
    languageLabel: string;
    pauseVideo: string;
    playVideo: string;
  };
  composer: {
    backToHome: string;
    allUniverses: string;
    kickerLeft: string;
    kickerRight: string;
    title: string;
    intro: string;
    step1Title: string;
    step1Hint: string;
    selectedBadge: string;
    selectBadge: string;
    teaserBadge: string;
    teaserPause: string;
    teaserPlay: string;
    addOnsTitle: string;
    addOnsHint: string;
    addOnSelected: string;
    addOnSelect: string;
    step2Title: string;
    singleDateToggle: string;
    addEndDateToggle: string;
    endDateLabel: string;
    step3Title: string;
    decreaseGuestsLabel: string;
    increaseGuestsLabel: string;
    recommendedCapacityPrefix: string;
    recommendedCapacitySuffix: string;
    guestsRangeHint: string;
    step4Title: string;
    durationPlaceholder: string;
    step5Title: string;
    optionalLabel: string;
    preferencesPlaceholder: string;
    validationHeading: string;
    composerFootnote: string;
    submitButton: string;
    proposalKicker: string;
    requestSummaryTitle: string;
    summaryCategory: string;
    summaryDate: string;
    summaryGuests: string;
    guestSingular: string;
    guestPlural: string;
    summaryDuration: string;
    summaryAddOns: string;
    summaryPreferences: string;
    budgetTitle: string;
    budgetDemoSuffix: string;
    prestationsTitle: string;
    programTitle: string;
    modifyButton: string;
    contactButton: string;
    bookingEstimateLabel: string;
    bookingCheckInLabel: string;
    bookingCheckOutLabel: string;
    bookingAddEndDate: string;
    bookingGuestsLabel: string;
    bookingDurationLabel: string;
    bookingPreferencesLabel: string;
    bookingAddOnsBreakdown: string;
    bookingTotalLabel: string;
    bookingDisclaimer: string;
  };
  showcase: {
    kickerLeft: string;
    kickerRight: string;
    title: string;
    intro: string;
    cardCta: string;
  };
  agency: {
    backToHome: string;
    kickerLeft: string;
    kickerRight: string;
    title: string;
    leadParagraph: string;
    secondParagraph: string;
    composerCta: string;
    callbackCta: string;
    servicesLabel: string;
    services: {
      index: string;
      title: string;
      description: string;
    }[];
  };
  contact: {
    kickerLeft: string;
    kickerRight: string;
    title: string;
    intro: string;
    ctaButton: string;
    backdropNote: string;
    modalTitle: string;
    modalSubtitle: string;
    closeModalLabel: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    phoneLabel: string;
    phoneLabelRequired: string;
    phonePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    channelLabel: string;
    channels: {
      phone: string;
      whatsapp: string;
      email: string;
    };
    notesLabel: string;
    notesPlaceholder: string;
    demoNote: string;
    submitButton: string;
    confirmationTitle: string;
    confirmationBodyPrefix: string;
    confirmationBodySuffix: string;
    summaryChannel: string;
    summaryContact: string;
    summaryNotes: string;
    sendAnotherButton: string;
    closeButton: string;
    errors: {
      fullNameRequired: string;
      emailRequired: string;
      emailInvalid: string;
      phoneRequiredForPhone: string;
      phoneRequiredForWhatsapp: string;
      phoneInvalid: string;
    };
    inquiryPrefillBody: (params: {
      categoryName: string;
      experienceName: string;
      dateDisplay: string;
      guests: number;
      durationLabel: string;
      budgetEstimate: string;
      selectedAddOnLabels: string[];
      preferencesUsed: string | null;
    }) => string;
  };
  footer: {
    location: string;
    demoDesk: string;
    homeLink: string;
    servicesLink: string;
    composeLink: string;
    contactLink: string;
    legalNotice: string;
    languageLabel: string;
  };
}

export const TRANSLATIONS: Record<Language, SiteTranslations> = {
  fr: {
    skipLink: 'Aller directement aux services de l’agence',
    nav: {
      home: 'Accueil',
      services: 'L’Agence',
      compose: 'Composer',
      contact: 'Contact',
      cta: 'Parler à un concierge',
    },
    hero: {
      kickerRight: 'Conciergerie Privée — Monaco',
      headline: 'L’art de rendre chaque instant sans effort.',
      intro:
        'Une approche lumineuse et confidentielle de l’art de vivre. De Monaco au reste du monde, chaque détail s’efface au profit de votre sérénité.',
      primaryCta: 'Explorer nos univers',
      secondaryCta: 'Découvrir l’agence',
      languageLabel: 'Langue du site',
      pauseVideo: 'Mettre la vidéo en pause',
      playVideo: 'Lire la vidéo',
    },
    composer: {
      backToHome: 'Retour à l’accueil',
      allUniverses: 'Tous les univers',
      kickerLeft: 'Composer votre expérience',
      kickerRight: 'Orchestration sur mesure',
      title: 'Vos envies. Notre orchestration.',
      intro:
        'Choisissez un univers pour lancer son aperçu vidéo, ajoutez vos attentions à la carte puis précisez vos dates et convives.',
      step1Title: '1. Choisissez votre expérience',
      step1Hint: 'Cliquez pour lancer le teaser d’ambiance',
      selectedBadge: 'Sélectionné',
      selectBadge: 'Découvrir',
      teaserBadge: 'Teaser d’ambiance',
      teaserPause: 'Pause',
      teaserPlay: 'Lecture',
      addOnsTitle: 'Services additionnels à la carte',
      addOnsHint: 'Sélectionnez les attentions à inclure dans votre proposition :',
      addOnSelected: 'Ajouté',
      addOnSelect: 'Ajouter',
      step2Title: '2. Votre date souhaitée',
      singleDateToggle: 'Date unique',
      addEndDateToggle: 'Ajouter une date de fin',
      endDateLabel: 'Fin du séjour / de la période',
      step3Title: '3. Nombre de participants',
      decreaseGuestsLabel: 'Diminuer le nombre de participants',
      increaseGuestsLabel: 'Augmenter le nombre de participants',
      recommendedCapacityPrefix: 'Capacité privée recommandée : jusqu’à',
      recommendedCapacitySuffix: 'participants.',
      guestsRangeHint: 'Indiquez entre 1 et 30 participants.',
      step4Title: '4. Durée',
      durationPlaceholder:
        'Sélectionnez d’abord une catégorie ci-dessus pour afficher les durées adaptées.',
      step5Title: '5. Vos préférences',
      optionalLabel: 'Facultatif',
      preferencesPlaceholder:
        'Précisez une ambiance, un goût culinaire, une occasion particulière (ex. anniversaire au coucher du soleil, cuisine méditerranéenne).',
      validationHeading:
        'Veuillez compléter ou ajuster ces éléments avant de composer votre expérience',
      composerFootnote:
        'Orchestration locale instantanée · Exemples illustratifs sans engagement de disponibilité réelle.',
      submitButton: 'Composer mon expérience',
      proposalKicker: 'Proposition sur mesure',
      requestSummaryTitle: 'Récapitulatif de votre demande',
      summaryCategory: 'Catégorie',
      summaryDate: 'Date',
      summaryGuests: 'Participants',
      guestSingular: 'participant',
      guestPlural: 'participants',
      summaryDuration: 'Durée',
      summaryAddOns: 'Services additionnels',
      summaryPreferences: 'Préférences',
      budgetTitle: 'Estimation budgétaire indicative',
      budgetDemoSuffix:
        'Estimation de démonstration uniquement — aucune disponibilité en temps réel ni devis contractuel.',
      prestationsTitle: 'Prestations et attentions retenues',
      programTitle: 'Programme orchestré',
      modifyButton: 'Modifier les critères',
      contactButton: 'Être recontacté par un concierge',
      bookingEstimateLabel: 'Estimation indicative',
      bookingCheckInLabel: 'Date',
      bookingCheckOutLabel: 'Fin (facultatif)',
      bookingAddEndDate: 'Ajouter une fin',
      bookingGuestsLabel: 'Convives',
      bookingDurationLabel: 'Durée',
      bookingPreferencesLabel: 'Vos envies particulières',
      bookingAddOnsBreakdown: 'Options à la carte',
      bookingTotalLabel: 'Estimation totale',
      bookingDisclaimer: 'Proposition instantanée à titre indicatif, sans engagement.',
    },
    showcase: {
      kickerLeft: 'Monaco & Côte d’Azur',
      kickerRight: 'Collection privée',
      title: 'Séjours & expériences d’exception.',
      intro:
        'Cliquez sur un univers pour lancer son aperçu vidéo et personnaliser votre séjour.',
      cardCta: 'Découvrir',
    },
    agency: {
      backToHome: 'Retour à l’accueil',
      kickerLeft: 'L’Agence · Monaco',
      kickerRight: 'Nos Services',
      title: 'Une conciergerie privée pensée pour vous simplifier la vie.',
      leadParagraph:
        'Implantée à Monaco, THE ART OF ORCHESTRATION accompagne une clientèle internationale dans l’organisation complète de ses déplacements, séjours et moments privilégiés, avec une discrétion absolue.',
      secondParagraph:
        'Plutôt que de multiplier les interlocuteurs, vous disposez d’un concierge attitré qui coordonne chaque détail, anticipe vos préférences et adapte votre programme en temps réel au moindre imprévu.',
      composerCta: 'Composer une expérience',
      callbackCta: 'Parler à un concierge',
      servicesLabel: 'Ce que notre agence orchestre pour vous',
      services: [
        {
          index: '01',
          title: 'Mobilité & Arrivées fluides',
          description:
            'Coordination d’aviation privée, liaisons en hélicoptère, berlines avec chauffeur et prise en charge des bagages de porte à porte sans attente.',
        },
        {
          index: '02',
          title: 'Séjours, Yachting & Intendance',
          description:
            'Sélection de villas confidentielles, suites de prestige et yachts privés, avec préparation sur mesure et personnel discret avant votre arrivée.',
        },
        {
          index: '03',
          title: 'Tables, Culture & Accès privés',
          description:
            'Tables gastronomiques réservées à la dernière minute, chefs à demeure, loges panoramiques et soirées privées façonnées à votre image.',
        },
        {
          index: '04',
          title: 'Accompagnement & Réactivité 24/7',
          description:
            'Un interlocuteur unique disponible à chaque instant pour ajuster vos horaires, répondre à une envie spontanée et veiller à votre tranquillité.',
        },
      ],
    },
    contact: {
      kickerLeft: '02 · Contact privé',
      kickerRight: 'Concierge attitré',
      title: 'Parlez directement à votre concierge attitré.',
      intro:
        'Inutile de remplir un long dossier. Laissez simplement vos coordonnées et l’un de nos concierges privés à Monaco vous recontacte rapidement et en toute confidentialité.',
      ctaButton: 'Être recontacté par un concierge',
      backdropNote:
        'Monaco · Côte d’Azur — Démonstration statique : aucune donnée n’est transmise à l’extérieur de votre navigateur.',
      modalTitle: 'Être recontacté par un concierge attitré',
      modalSubtitle:
        'Indiquez vos coordonnées et le canal souhaité. Un interlocuteur unique prendra le relais avec discrétion.',
      closeModalLabel: 'Fermer la fenêtre de rappel',
      fullNameLabel: 'Nom complet',
      fullNamePlaceholder: 'Alexandre de Valois',
      phoneLabel: 'Téléphone (facultatif)',
      phoneLabelRequired: 'Numéro de téléphone',
      phonePlaceholder: '+377 99 00 00 00',
      emailLabel: 'Adresse e-mail',
      emailPlaceholder: 'nom@domaine.com',
      channelLabel: 'Canal de rappel souhaité',
      channels: {
        phone: 'Téléphone',
        whatsapp: 'WhatsApp',
        email: 'E-mail',
      },
      notesLabel: 'Précision ou expérience souhaitée (facultatif)',
      notesPlaceholder: 'Précisez votre disponibilité horaire ou votre envie du moment...',
      demoNote: 'Fenêtre de démonstration locale · Aucun appel ni e-mail réel déclenché.',
      submitButton: 'Demander à être recontacté',
      confirmationTitle: 'Demande de rappel enregistrée (Simulation)',
      confirmationBodyPrefix: 'Merci,',
      confirmationBodySuffix:
        'Votre demande a été enregistrée localement dans cette démonstration pour être confiée à un concierge attitré fictif (aucune transmission externe réelle).',
      summaryChannel: 'Canal choisi',
      summaryContact: 'Coordonnées',
      summaryNotes: 'Précisions jointes',
      sendAnotherButton: 'Nouvelle demande simulée',
      closeButton: 'Fermer',
      errors: {
        fullNameRequired: 'Veuillez saisir votre nom complet.',
        emailRequired: 'Veuillez indiquer votre adresse e-mail.',
        emailInvalid: 'Veuillez saisir une adresse e-mail valide.',
        phoneRequiredForPhone:
          'Veuillez saisir votre numéro de téléphone pour être recontacté par téléphone.',
        phoneRequiredForWhatsapp:
          'Veuillez saisir votre numéro de téléphone pour être contacté sur WhatsApp.',
        phoneInvalid: 'Veuillez saisir un numéro de téléphone valide.',
      },
      inquiryPrefillBody: ({
        categoryName,
        experienceName,
        dateDisplay,
        guests,
        durationLabel,
        budgetEstimate,
        selectedAddOnLabels,
        preferencesUsed,
      }) => {
        const addOnsLine =
          selectedAddOnLabels.length > 0
            ? `\n- Services additionnels : ${selectedAddOnLabels.join(', ')}`
            : '';
        const prefLine = preferencesUsed ? `\n- Préférences : ${preferencesUsed}` : '';
        return `Expérience composée : ${experienceName}\n- Catégorie : ${categoryName}\n- Date : ${dateDisplay}\n- Participants : ${guests}\n- Durée : ${durationLabel}${addOnsLine}\n- Estimation indicative : ${budgetEstimate}${prefLine}`;
      },
    },
    footer: {
      location: 'Monaco · Côte d’Azur',
      demoDesk:
        'Bureau de démonstration : concierge@artoforchestration.example · +377 99 00 00 00 (Fictif)',
      homeLink: 'Accueil',
      servicesLink: 'L’Agence',
      composeLink: 'Composer',
      contactLink: 'Contact',
      legalNotice:
        'Mentions légales fictives — THE ART OF ORCHESTRATION est un site vitrine de démonstration. L’ensemble des itinéraires, estimations budgétaires, coordonnées et références sont fictifs et ne constituent ni des disponibilités réelles ni des partenariats commerciaux.',
      languageLabel: 'Langue',
    },
  },
  en: {
    skipLink: 'Skip to agency services',
    nav: {
      home: 'Home',
      services: 'The Agency',
      compose: 'Compose',
      contact: 'Contact',
      cta: 'Speak with a Concierge',
    },
    hero: {
      kickerRight: 'Private Concierge — Monaco',
      headline: 'The art of making everything effortless.',
      intro:
        'A luminous, private approach to exceptional living. From Monaco to the world, every logistical nuance dissolves into calm simplicity.',
      primaryCta: 'Explore Our Worlds',
      secondaryCta: 'Discover the Agency',
      languageLabel: 'Site language',
      pauseVideo: 'Pause background video',
      playVideo: 'Play background video',
    },
    composer: {
      backToHome: 'Back to Home',
      allUniverses: 'All Universes',
      kickerLeft: 'Compose Your Experience',
      kickerRight: 'Bespoke Orchestration',
      title: 'Your Desires. Our Orchestration.',
      intro:
        'Select any universe to launch its motion teaser, add bespoke touches, and set your dates and party size.',
      step1Title: '1. Choose your experience',
      step1Hint: 'Click to preview atmosphere teaser',
      selectedBadge: 'Selected',
      selectBadge: 'Preview',
      teaserBadge: 'Atmosphere Teaser',
      teaserPause: 'Pause',
      teaserPlay: 'Play',
      addOnsTitle: 'Bespoke Additional Services',
      addOnsHint: 'Select extra touches to weave into your composition:',
      addOnSelected: 'Added',
      addOnSelect: 'Add',
      step2Title: '2. Your preferred date',
      singleDateToggle: 'Single date',
      addEndDateToggle: 'Add end date',
      endDateLabel: 'End of stay / period',
      step3Title: '3. Number of guests',
      decreaseGuestsLabel: 'Decrease number of guests',
      increaseGuestsLabel: 'Increase number of guests',
      recommendedCapacityPrefix: 'Recommended private capacity: up to',
      recommendedCapacitySuffix: 'guests.',
      guestsRangeHint: 'Specify between 1 and 30 guests.',
      step4Title: '4. Duration',
      durationPlaceholder:
        'Select an experience category above to display tailored durations.',
      step5Title: '5. Your preferences',
      optionalLabel: 'Optional',
      preferencesPlaceholder:
        'Share a desired mood, culinary preference, or special occasion (e.g., sunset anniversary toast, Mediterranean seafood).',
      validationHeading: 'Please refine a few details before composing your experience',
      composerFootnote:
        'Instant local orchestration · Illustrative catalogue without live reservation commitments.',
      submitButton: 'Compose My Experience',
      proposalKicker: 'Bespoke Proposal',
      requestSummaryTitle: 'Your Request Summary',
      summaryCategory: 'Category',
      summaryDate: 'Date',
      summaryGuests: 'Guests',
      guestSingular: 'guest',
      guestPlural: 'guests',
      summaryDuration: 'Duration',
      summaryAddOns: 'Additional Services',
      summaryPreferences: 'Preferences',
      budgetTitle: 'Indicative Budget Estimate',
      budgetDemoSuffix:
        'Demonstration estimate only — no live availability or binding quotation.',
      prestationsTitle: 'Selected Prestations & Touches',
      programTitle: 'Orchestrated Program',
      modifyButton: 'Modify Criteria',
      contactButton: 'Request a Concierge Callback',
      bookingEstimateLabel: 'Indicative estimate',
      bookingCheckInLabel: 'Date',
      bookingCheckOutLabel: 'End (optional)',
      bookingAddEndDate: 'Add end date',
      bookingGuestsLabel: 'Guests',
      bookingDurationLabel: 'Duration',
      bookingPreferencesLabel: 'Special requests',
      bookingAddOnsBreakdown: 'Bespoke add-ons',
      bookingTotalLabel: 'Estimated total',
      bookingDisclaimer: 'Instant illustrative orchestration — no live reservation charged.',
    },
    showcase: {
      kickerLeft: 'Monaco & French Riviera',
      kickerRight: 'Private Collection',
      title: 'Signature stays & curated experiences.',
      intro:
        'Select any stay to preview its atmosphere in motion and tailor your itinerary.',
      cardCta: 'Explore',
    },
    agency: {
      backToHome: 'Back to Home',
      kickerLeft: 'The Agency · Monaco',
      kickerRight: 'Our Services',
      title: 'A private concierge house built to make life effortless.',
      leadParagraph:
        'Rooted in the Principality of Monaco, THE ART OF ORCHESTRATION assists an international clientele with the complete coordination of travels, private stays, and bespoke moments in total confidentiality.',
      secondParagraph:
        'Rather than managing multiple contacts, you rely on a single dedicated concierge who anticipates your preferences, handles every logistical nuance, and adapts your schedule in real time whenever plans shift.',
      composerCta: 'Compose an Experience',
      callbackCta: 'Speak with a Concierge',
      servicesLabel: 'What our agency orchestrates for you',
      services: [
        {
          index: '01',
          title: 'Seamless Travel & Arrivals',
          description:
            'Private aviation coordination, coastal helicopter links, chauffeured vehicles, and door-to-door luggage care with zero waiting.',
        },
        {
          index: '02',
          title: 'Private Stays, Yachting & Care',
          description:
            'Curated cliffside villas, palace suites, and private motor yachts prepared ahead of arrival with discreet household support.',
        },
        {
          index: '03',
          title: 'Dining, Culture & VIP Access',
          description:
            'Sought-after Michelin tables, private residence chefs, privileged event hospitality, and cultural evenings shaped to your taste.',
        },
        {
          index: '04',
          title: 'Dedicated 24/7 Liaison',
          description:
            'A single attentive point of contact available around the clock to adjust timings, arrange spontaneous requests, and protect your peace of mind.',
        },
      ],
    },
    contact: {
      kickerLeft: '02 · Private Contact',
      kickerRight: 'Dedicated Concierge',
      title: 'Speak directly with your dedicated concierge.',
      intro:
        'No lengthy forms required. Leave your details in one click and one of our dedicated Monaco concierges will reach out discreetly.',
      ctaButton: 'Request a Callback',
      backdropNote:
        'Monaco · French Riviera — Static demonstration: no information leaves your browser.',
      modalTitle: 'Request a Dedicated Concierge Callback',
      modalSubtitle:
        'Leave your contact details and preferred channel. A dedicated Monaco concierge will follow up discreetly.',
      closeModalLabel: 'Close callback window',
      fullNameLabel: 'Full Name',
      fullNamePlaceholder: 'Alexander Sterling',
      phoneLabel: 'Phone (optional)',
      phoneLabelRequired: 'Phone Number',
      phonePlaceholder: '+377 99 00 00 00',
      emailLabel: 'Email Address',
      emailPlaceholder: 'name@domain.com',
      channelLabel: 'Preferred callback channel',
      channels: {
        phone: 'Phone',
        whatsapp: 'WhatsApp',
        email: 'Email',
      },
      notesLabel: 'Notes or desired experience (optional)',
      notesPlaceholder: 'Share your preferred time window or a brief note...',
      demoNote: 'Client-side demonstration window · No real call or email dispatched.',
      submitButton: 'Request Callback',
      confirmationTitle: 'Callback request registered (Simulation)',
      confirmationBodyPrefix: 'Thank you,',
      confirmationBodySuffix:
        'Your callback request has been recorded locally in this demonstration for a fictional dedicated concierge (no external transmission occurred).',
      summaryChannel: 'Preferred channel',
      summaryContact: 'Contact details',
      summaryNotes: 'Included notes',
      sendAnotherButton: 'New Simulated Request',
      closeButton: 'Close',
      errors: {
        fullNameRequired: 'Please enter your full name.',
        emailRequired: 'Please provide your email address.',
        emailInvalid: 'Please enter a valid email address.',
        phoneRequiredForPhone:
          'Please enter your phone number for a telephone callback.',
        phoneRequiredForWhatsapp:
          'Please enter your phone number to be reached on WhatsApp.',
        phoneInvalid: 'Please enter a valid phone number.',
      },
      inquiryPrefillBody: ({
        categoryName,
        experienceName,
        dateDisplay,
        guests,
        durationLabel,
        budgetEstimate,
        selectedAddOnLabels,
        preferencesUsed,
      }) => {
        const addOnsLine =
          selectedAddOnLabels.length > 0
            ? `\n- Additional Services: ${selectedAddOnLabels.join(', ')}`
            : '';
        const prefLine = preferencesUsed ? `\n- Preferences: ${preferencesUsed}` : '';
        return `Composed Experience: ${experienceName}\n- Category: ${categoryName}\n- Date: ${dateDisplay}\n- Guests: ${guests}\n- Duration: ${durationLabel}${addOnsLine}\n- Indicative Estimate: ${budgetEstimate}${prefLine}`;
      },
    },
    footer: {
      location: 'Monaco · French Riviera',
      demoDesk:
        'Demonstration Desk: concierge@artoforchestration.example · +377 99 00 00 00 (Fictitious)',
      homeLink: 'Home',
      servicesLink: 'The Agency',
      composeLink: 'Compose',
      contactLink: 'Contact',
      legalNotice:
        'Fictitious Legal Notice — THE ART OF ORCHESTRATION is an editorial demonstration showcase. All itineraries, budget estimates, contact details, and corporate references are fictional and represent neither live availability nor commercial partnerships.',
      languageLabel: 'Language',
    },
  },
};
