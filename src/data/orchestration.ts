export type ScenarioId = 'on-time' | 'delayed';

export type StepIconKey = 'plane' | 'car' | 'hotel' | 'dining' | 'clock';

export interface TimelineStep {
  stepNumber: string;
  time: string;
  title: string;
  description: string;
  icon: StepIconKey;
}

export interface OrchestrationScenario {
  id: ScenarioId;
  cardTitle: string;
  cardTime: string;
  cardDescription: string;
  cardIcon: 'plane' | 'clock';
  statusLabel: 'Programme initial' | 'Programme adapté';
  programTitle: string;
  situationSummary: string;
  adaptationNote: string;
  visualImage: string;
  visualAlt: string;
  visualCaption: string;
  steps: TimelineStep[];
}

export const MEDIA_ASSETS = {
  hero: {
    src: '/src/assets/images/hero_monaco_twilight_1796374924160.jpg',
    alt: 'Vue crépusculaire sur le Port Hercule et la baie de Monaco avec yachts illuminés',
  },
  contextJet: {
    src: '/src/assets/images/private_jet_arrival_1796375711545.jpg',
    alt: 'Avion privé stationné sur le tarmac de la Côte d’Azur au crépuscule avec passerelle éclairée',
    caption: 'Arrivée privée — Accueil dédié dès la passerelle de l’appareil.',
  },
  signatureNight: {
    src: '/src/assets/images/monaco_night_signature_1796375711832.jpg',
    alt: 'Panorama nocturne de Monaco et de Monte-Carlo illuminés face à la Méditerranée',
  },
};

export const SCENARIOS: Record<ScenarioId, OrchestrationScenario> = {
  'on-time': {
    id: 'on-time',
    cardTitle: 'Arrivée prévue',
    cardTime: '18 h 30',
    cardDescription: 'Votre voyage se déroule comme prévu.',
    cardIcon: 'plane',
    statusLabel: 'Programme initial',
    programTitle: 'Votre soirée à Monaco — Séquence fluide sans perturbation',
    situationSummary:
      'Votre avion privé atterrit à l’heure prévue à 18 h 30. Chaque maillon de votre accueil s’enchaîne avec précision jusqu’à votre dîner.',
    adaptationNote:
      'Enchaînement nominal : accueil sur piste, transfert direct vers Monte-Carlo, installation sereine et table dressée à 20 h 30.',
    visualImage: '/src/assets/images/chauffeur_monaco_evening_1796375712013.jpg',
    visualAlt: 'Berline privée avec chauffeur patientant devant un palace illuminé de Monte-Carlo',
    visualCaption: 'Fig. 01 — Transfert privé et arrivée en palace à Monte-Carlo.',
    steps: [
      {
        stepNumber: '01',
        time: '18 h 30',
        title: 'Accueil personnalisé à l’aéroport',
        description:
          'Réception confidentielle au pied de l’appareil et prise en charge immédiate des formalités et bagages.',
        icon: 'plane',
      },
      {
        stepNumber: '02',
        time: '19 h 00',
        title: 'Transfert en véhicule privé',
        description:
          'Trajet fluide le long du littoral méditerranéen à bord d’une berline avec chauffeur dédié.',
        icon: 'car',
      },
      {
        stepNumber: '03',
        time: '19 h 30',
        title: 'Installation à l’hôtel',
        description:
          'Arrivée sans attente en réception et accès direct à votre suite préparée selon vos préférences.',
        icon: 'hotel',
      },
      {
        stepNumber: '04',
        time: '20 h 30',
        title: 'Dîner gastronomique',
        description:
          'Table réservée sur terrasse confidentielle face à la mer pour clôturer votre arrivée en Principauté.',
        icon: 'dining',
      },
    ],
  },
  delayed: {
    id: 'delayed',
    cardTitle: 'Vol retardé',
    cardTime: '20 h 00',
    cardDescription: 'Un imprévu modifie votre arrivée.',
    cardIcon: 'clock',
    statusLabel: 'Programme adapté',
    programTitle: 'Votre soirée à Monaco — Orchestration entièrement réajustée',
    situationSummary:
      'Le vol subit un retard et l’atterrissage est décalé à 20 h 00. Chaque horaire et chaque interlocuteur sont réalignés sans intervention de votre part.',
    adaptationNote:
      'Réorganisation complète : créneau tarmac recalibré, chauffeur repositionné, accueil hôtelier accéléré et service gastronomique préservé à 21 h 30.',
    visualImage: '/src/assets/images/universe_art_de_vivre_dining_1796374926468.jpg',
    visualAlt: 'Table gastronomique privée éclairée à la bougie sur une terrasse de la Côte d’Azur de nuit',
    visualCaption: 'Fig. 02 — Table gastronomique maintenue et décalée à 21 h 30.',
    steps: [
      {
        stepNumber: '01',
        time: '20 h 00',
        title: 'Nouvelle prise en charge à l’aéroport',
        description:
          'Équipe d’accueil repositionnée sur le nouveau créneau d’atterrissage avec passage prioritaire sans délai.',
        icon: 'plane',
      },
      {
        stepNumber: '02',
        time: '20 h 30',
        title: 'Horaire du chauffeur adapté',
        description:
          'Véhicule maintenu en attente et itinéraire ajusté à la circulation nocturne vers Monaco.',
        icon: 'clock',
      },
      {
        stepNumber: '03',
        time: '21 h 00',
        title: 'Arrivée à l’hôtel et accueil réorganisé',
        description:
          'Accueil direct au seuil de l’établissement et acheminement express vers votre suite pour un rafraîchissement serein.',
        icon: 'hotel',
      },
      {
        stepNumber: '04',
        time: '21 h 30',
        title: 'Dîner décalé selon les nouvelles contraintes',
        description:
          'Table maintenue à l’heure convenue avec la brigade avertie afin de préserver intégralement votre soirée.',
        icon: 'dining',
      },
    ],
  },
};

export const SCENARIO_ORDER: ScenarioId[] = ['on-time', 'delayed'];
