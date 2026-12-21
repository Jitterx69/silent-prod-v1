export const HOUSE_EMAIL = 'thesilentproductions@outlook.com';
export const HOUSE_NAME = 'Silent Productions';

export const ASSETS = {
  heroCinema: '/src/assets/images/hero_cinema_frame_1797805625538.jpg',
  ethosStage: '/src/assets/images/ethos_stage_light_1797805626657.jpg',
  callDirectors: '/src/assets/images/call_directors_1797805627063.jpg',
  callCinematography: '/src/assets/images/call_cinematography_1797805627164.jpg',
  callRoster: '/src/assets/images/call_theater_roster_1797805628495.jpg',
} as const;

export type TrackId =
  | 'director'
  | 'screenwriter'
  | 'cinematographer'
  | 'editor'
  | 'artist'
  | 'crew'
  | 'theater';

export interface OpenCall {
  id: string;
  index: string;
  title: string;
  shortRole: string;
  summary: string;
  contractType: string;
  imageUrl?: string;
  imageAlt?: string;
  defaultTrack: TrackId;
  description: string;
  deliverables: string[];
  whatWeOffer: string;
}

export const HOUSE_PILLARS = [
  {index: '01', label: 'Independent Cinema', detail: 'Features & shorts'},
  {index: '02', label: 'Experimental Theater', detail: 'Intimate black-box staging'},
  {index: '03', label: 'Open Submissions', detail: 'Pitch decks & treatments'},
  {index: '04', label: 'Direct Contracts', detail: 'Artists, editors & crew'},
] as const;

export const ETHOS_DISCIPLINES = [
  {
    index: '01',
    title: 'Experimental Narrative',
    description:
      'Films that trade formula for atmosphere, silence, duration, and unflinching point of view.',
  },
  {
    index: '02',
    title: 'Director-First Financing',
    description:
      'Transparent development agreements protecting creative cut and long-term festival stewardship.',
  },
  {
    index: '03',
    title: 'Stage & Moving Image',
    description:
      'Cross-disciplinary live theater, physical movement pieces, and filmed stage monographs.',
  },
  {
    index: '04',
    title: 'Craft Representation',
    description:
      'Long-term project contracts for cinematographers, editors, sound designers, and performers.',
  },
] as const;

export const OPEN_CALLS: OpenCall[] = [
  {
    id: 'directors-pitch-decks',
    index: '01',
    title: 'Directors & Pitch Decks',
    shortRole: 'Directing · Treatments',
    summary:
      'Narrative features, experimental shorts, visual essays, and early-stage director treatments.',
    contractType: 'Development & Co-Production',
    imageUrl: ASSETS.callDirectors,
    imageAlt:
      'A linen-bound screenplay book, vintage optical director viewfinder, and dark pen resting on slate in soft tungsten light.',
    defaultTrack: 'director',
    description:
      'We are actively reading original screenplays, visual lookbooks, and director statements from emerging voices building bold, restrained cinema. We favor specificity over scale and welcome works in early development as well as proof-of-concept stages.',
    deliverables: [
      'Pitch deck or visual lookbook (PDF link, Vimeo, or private drive)',
      'Short synopsis and artistic intention (1–2 concise paragraphs)',
      'Director bio and link to one previous work or visual study',
    ],
    whatWeOffer:
      'Packaging support, production infrastructure, transparent rights-respecting agreements, and international festival strategy.',
  },
  {
    id: 'cinematographers-editors',
    index: '02',
    title: 'Cinematographers & Editors',
    shortRole: 'Camera · Post-Production',
    summary:
      'Directors of photography, colorists, and assembly editors shaping rhythm, grain, and silence.',
    contractType: 'Project & Retainer Contracts',
    imageUrl: ASSETS.callCinematography,
    imageAlt:
      'Close-up photograph of a vintage matte-black anamorphic cinema lens resting on dark fabric under delicate warm rim light.',
    defaultTrack: 'cinematographer',
    description:
      'Our slate depends on image-makers and editors who treat light, negative space, and pacing as primary storytelling tools. We sign direct per-project and seasonal roster contracts across narrative, documentary, and hybrid stage films.',
    deliverables: [
      'Selected reel or 2–3 complete scenes demonstrating pacing and light',
      'Brief note on format preferences (35mm, 16mm, digital, anamorphic)',
      'General availability window and current base city',
    ],
    whatWeOffer:
      'Paid production contracts, early creative involvement from pre-visualization onward, and credited festival screenings.',
  },
  {
    id: 'artists-crew-roster',
    index: '03',
    title: 'Artists, Performers & Crew',
    shortRole: 'Cast · Sound · Production',
    summary:
      'Actors, composers, production designers, gaffers, sound recordists, and first ADs.',
    contractType: 'Talent & Crew Agreements',
    imageUrl: ASSETS.callRoster,
    imageAlt:
      'A quiet shadowed production corridor looking into a warm tungsten-lit room lined with stacked film canisters.',
    defaultTrack: 'crew',
    description:
      'We keep a close, respected working roster of collaborators across every department. Performers, composers, and department heads—whether independent or represented by management—are invited to introduce their craft for upcoming slate casting and staffing.',
    deliverables: [
      'Portfolio, acting reel, sound archive, or selected credit list',
      'Primary department or performance discipline',
      'Direct contact or agent/manager representation details (if applicable)',
    ],
    whatWeOffer:
      'Clear schedules, humane set culture, fair written contracts, and direct communication with our producers.',
  },
  {
    id: 'experimental-theater',
    index: '04',
    title: 'Theater & Live Staging',
    shortRole: 'Stage · Residencies',
    summary:
      'Playwrights, directors, movement artists, and scenographers crafting intimate black-box works.',
    contractType: 'Commission & Staging Agreement',
    defaultTrack: 'theater',
    description:
      'Alongside film, Silent Productions commissions intimate theatrical works rooted in minimalism, live sound, and spatial lighting. We welcome scripts, workshop proposals, and filmed rehearsal excerpts suited for limited black-box runs.',
    deliverables: [
      'Treatment, excerpted script pages, or staging sketch link',
      'Ensemble footprint and minimal technical staging notes',
      'Link to prior live performance recordings or stills',
    ],
    whatWeOffer:
      'Rehearsal space partnership, lighting and sound production support, and archival multi-camera cinema capture.',
  },
];

export const TRACK_OPTIONS: {value: TrackId; label: string}[] = [
  {value: 'director', label: 'Director / Pitch Deck'},
  {value: 'screenwriter', label: 'Screenwriter'},
  {value: 'cinematographer', label: 'Cinematographer / Colorist'},
  {value: 'editor', label: 'Editor / Post-Production'},
  {value: 'artist', label: 'Actor / Performer / Composer'},
  {value: 'crew', label: 'Crew / Department Head'},
  {value: 'theater', label: 'Theater Maker / Playwright'},
];

export const SENDER_ROLE_OPTIONS = [
  'Artist / Performer',
  'Manager / Talent Agent',
  'Producer / Collaborator',
  'Press / Festival Programmer',
] as const;

export const ROSTER_DISCIPLINES = [
  {role: 'Directors', focus: 'Narrative features, shorts, visual essays'},
  {role: 'Cinematographers', focus: 'Celluloid, digital cinema, low-light craft'},
  {role: 'Editors & Colorists', focus: 'Rhythm cuts, sound-led pacing, DI grading'},
  {role: 'Sound & Score', focus: 'Field recording, electroacoustic scoring, foley'},
  {role: 'Cast & Performers', focus: 'Screen and experimental black-box ensembles'},
  {role: 'Production Crew', focus: 'Gaffers, 1st ADs, art direction, script supervisors'},
] as const;
