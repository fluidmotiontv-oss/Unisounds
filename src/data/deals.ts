export type DealCategory = 'plugin' | 'midi-sample' | 'course' | 'complete';

export type ProductionGoalId =
  | 'all'
  | 'synth-bass'
  | 'chords-melody'
  | 'drums-rhythm'
  | 'mixing-fx'
  | 'all-in-one';

export type SuiteStageId = 'rhythm' | 'harmony' | 'bass' | 'synth' | 'fx-education';

export interface SuiteStage {
  id: SuiteStageId;
  label: string;
  description: string;
  recommendedDealId: string;
}

export const SUITE_STAGES: SuiteStage[] = [
  {
    id: 'rhythm',
    label: '01. Drums & Grooves',
    description: 'Genre-accurate drum loops and drag-and-drop rhythmic patterns.',
    recommendedDealId: 'drum-monkey',
  },
  {
    id: 'harmony',
    label: '02. Chords & Melodies',
    description: 'Harmonic progressions, top-line melodies, and MIDI archives.',
    recommendedDealId: 'midi-wizard',
  },
  {
    id: 'bass',
    label: '03. Bass & Low End',
    description: 'Hard-hitting dancefloor basslines across 30 genres.',
    recommendedDealId: 'bass-dragon',
  },
  {
    id: 'synth',
    label: '04. Synth & Audio Vault',
    description: 'Generative synth patches and 32GB+ of studio sample packs.',
    recommendedDealId: 'unisynth',
  },
  {
    id: 'fx-education',
    label: '05. FX Chains & Mastery',
    description: 'Generative multi-FX chains and 37+ hours of hit songwriting courses.',
    recommendedDealId: 'sound-doctor',
  },
];

export interface ProductionGoal {
  id: ProductionGoalId;
  label: string;
  summary: string;
}

export interface UnisonDeal {
  id: string;
  order: number;
  name: string;
  category: DealCategory;
  categoryLabel: string;
  suiteStages: SuiteStageId[];
  suiteRole: string;
  discountPercent: number;
  discountNote: string;
  headlineMetric: string;
  description: string;
  bestFor: string;
  highlights: string[];
  goals: ProductionGoalId[];
  imagePath?: string;
  sleeveVariant?: 'midi-drum' | 'ultimate-midi' | 'sample-bundle' | 'course-bundle' | 'complete-bundle';
  sleeveIndex?: string;
  sleeveSpec?: string;
  includesIds?: string[];
}

export const PRODUCTION_GOALS: ProductionGoal[] = [
  {
    id: 'all',
    label: 'All Deals',
    summary: 'View all 10 exclusive Cyber Monday offers curated for your studio.',
  },
  {
    id: 'synth-bass',
    label: 'Synth & Bass Design',
    summary: 'Generate fresh patches and hard-hitting sub & dancefloor basslines instantly.',
  },
  {
    id: 'chords-melody',
    label: 'Chords & Melodies',
    summary: 'Unlock instant harmonic progressions, top-line melodies, and genre MIDI libraries.',
  },
  {
    id: 'drums-rhythm',
    label: 'Drums & Rhythms',
    summary: 'Build tight, genre-accurate drum loops and drag-and-drop rhythmic grooves.',
  },
  {
    id: 'mixing-fx',
    label: 'FX Chains & Mixing',
    summary: 'Transform average stems into radio-ready sounds with generative FX chains.',
  },
  {
    id: 'all-in-one',
    label: 'Complete Studio & Education',
    summary: 'Get every Unison plugin, pack, and preset bank or level up with 37+ hours of training.',
  },
];

export const UNISON_DEALS: UnisonDeal[] = [
  {
    id: 'unisynth',
    order: 1,
    name: 'Unison Unisynth Plugin',
    category: 'plugin',
    categoryLabel: 'AI Synthesizer Plugin',
    suiteStages: ['synth'],
    suiteRole: 'Lead, Pad & Generative Synth Engine',
    discountPercent: 77,
    discountNote: '77% Off Cyber Monday',
    headlineMetric: '98% hit-ready rate',
    description:
      'Instantly create infinite unique sounds for your next hit song with the power of AI. Get the world’s first (and only) generative synth that sounds good 98% of the time.',
    bestFor: 'Producers seeking original leads, pads, plucks, and keys without endless preset browsing.',
    highlights: [
      'AI-powered generative synthesis engine',
      'Infinite unique, mix-ready patches',
      'Engineered to sound good 98% of the time',
      '60-day 100% money-back guarantee',
    ],
    goals: ['synth-bass', 'all-in-one'],
    imagePath: '/src/assets/images/product_unisynth_plugin_1796047916196.jpg',
  },
  {
    id: 'midi-wizard',
    order: 2,
    name: 'Unison MIDI Wizard 2.0 Plugin',
    category: 'plugin',
    categoryLabel: 'AI Chord & Melody Plugin',
    suiteStages: ['harmony'],
    suiteRole: 'Harmonic Progression & Top-Line Generator',
    discountPercent: 87,
    discountNote: '87% Off Cyber Monday',
    headlineMetric: '32 genres · 98% hit rate',
    description:
      'The magic way to produce hit songs in 32 genres of music. Get the world’s first (and only) chord progression & melody generator that sounds good 98% of the time and unlock infinite inspiration.',
    bestFor: 'Breaking beat block and generating pro-level chord progressions and melodies in seconds.',
    highlights: [
      'Generates chords and melodies across 32 genres',
      'Tuned to sound good 98% of the time',
      'Instant drag-and-drop MIDI export to your DAW',
      '60-day 100% money-back guarantee',
    ],
    goals: ['chords-melody'],
    imagePath: '/src/assets/images/product_midi_wizard_1796047916663.jpg',
  },
  {
    id: 'bass-dragon',
    order: 3,
    name: 'Unison Bass Dragon Plugin',
    category: 'plugin',
    categoryLabel: 'AI Bassline Plugin',
    suiteStages: ['bass'],
    suiteRole: 'Sub & Dancefloor Bassline Engine',
    discountPercent: 77,
    discountNote: '77% Off Cyber Monday',
    headlineMetric: '30 genres · AI bass engine',
    description:
      'This new AI dragon helps you make fire basslines in 30 genres & get infinite inspiration. Make hard-hitting tracks that destroy the dancefloor with the power of new AI tech.',
    bestFor: 'Club, EDM, hip-hop, and pop producers needing punchy, locked-in low end fast.',
    highlights: [
      'Genre-calibrated AI bassline generation in 30 styles',
      'Built for hard-hitting dancefloor low end',
      'Infinite rhythmic & harmonic bass variations',
      '60-day 100% money-back guarantee',
    ],
    goals: ['synth-bass'],
    imagePath: '/src/assets/images/product_bass_dragon_1796047916285.jpg',
  },
  {
    id: 'drum-monkey',
    order: 4,
    name: 'Unison Drum Monkey Plugin',
    category: 'plugin',
    categoryLabel: 'AI Drum Loop Plugin',
    suiteStages: ['rhythm'],
    suiteRole: 'Genre-Specific Drum Loop & Kit Engine',
    discountPercent: 83,
    discountNote: '83% Off Cyber Monday',
    headlineMetric: '30 genres · 93% hit rate',
    description:
      'The new way to produce addictive beats in 30 genres. Get the world’s first (and only) drum loop generator that’s genre-specific and sounds good 93% of the time.',
    bestFor: 'Dialing in addictive, genre-authentic drum grooves with zero rhythmic guesswork.',
    highlights: [
      'Genre-specific drum loop generator for 30 genres',
      'Built-in drum synthesis & sample layering',
      'Sounds good 93% of the time out of the box',
      '60-day 100% money-back guarantee',
    ],
    goals: ['drums-rhythm'],
    imagePath: '/src/assets/images/product_drum_monkey_1796047917019.jpg',
  },
  {
    id: 'sound-doctor',
    order: 5,
    name: 'Unison Sound Doctor Plugin',
    category: 'plugin',
    categoryLabel: 'Generative Multi-FX Plugin',
    suiteStages: ['fx-education'],
    suiteRole: 'Master Bus & Insert FX Chain Generator',
    discountPercent: 84,
    discountNote: '84% Off Cyber Monday',
    headlineMetric: 'All-in-one AI FX chains',
    description:
      'Instantly generate crazy FX chains that make your music sound pro. Transform any sound from average to hit-worthy with this game-changing all-in-one FX plugin.',
    bestFor: 'Polishing raw instruments, vocals, and synths into radio-ready textures instantly.',
    highlights: [
      'One-click generative multi-FX signal chains',
      'Turns average stems into mix-ready sounds',
      'Replaces cluttered multi-plugin insert racks',
      '60-day 100% money-back guarantee',
    ],
    goals: ['mixing-fx'],
    imagePath: '/src/assets/images/product_sound_doctor_1796047917903.jpg',
  },
  {
    id: 'midi-drum-pack',
    order: 6,
    name: 'Unison MIDI Drum Pack',
    category: 'midi-sample',
    categoryLabel: 'MIDI Drum Library',
    suiteStages: ['rhythm'],
    suiteRole: '1,700+ Drag & Drop Drum MIDI Patterns',
    discountPercent: 90,
    discountNote: '90% Off Cyber Monday',
    headlineMetric: '1,700+ drag & drop MIDI files',
    description:
      'Instantly create perfect drum patterns with over 1,700 drag & drop MIDI files. No music theory, guesswork or trial & error needed.',
    bestFor: 'Fast drum programming inside your existing DAW kits and drum samplers.',
    highlights: [
      '1,700+ drag & drop drum MIDI files',
      'Zero music theory or trial & error required',
      'Works in every DAW with any drum sample library',
      'Highest single-item discount at 90% Off',
    ],
    goals: ['drums-rhythm'],
    sleeveVariant: 'midi-drum',
    sleeveIndex: 'PACK 01',
    sleeveSpec: '1,700+ MIDI FILES',
  },
  {
    id: 'ultimate-midi-bundle',
    order: 7,
    name: 'Unison Ultimate MIDI Bundle',
    category: 'midi-sample',
    categoryLabel: 'Complete MIDI Collection',
    suiteStages: ['harmony', 'rhythm'],
    suiteRole: '108 MIDI Packs (84,000+ Chords, Melodies & Drums)',
    discountPercent: 83,
    discountNote: '83% Off Black Friday / Cyber Monday',
    headlineMetric: '108 packs · 84,000+ MIDI files',
    description:
      'For the first time ever, get every single MIDI pack we’ve ever released in one bundle, for a total of 108 packs and 84,000+ MIDI files – at a massive Black Friday discount.',
    bestFor: 'Producers wanting lifetime chord, melody, bass, and drum MIDI coverage across every genre.',
    highlights: [
      'Every Unison MIDI pack ever released (108 packs)',
      '84,000+ royalty-free MIDI files total',
      'Covers chords, melodies, basslines & drums',
      'Includes the Unison MIDI Drum Pack',
    ],
    goals: ['chords-melody', 'drums-rhythm'],
    sleeveVariant: 'ultimate-midi',
    sleeveIndex: 'ARCHIVE 108',
    sleeveSpec: '84,000+ MIDI FILES',
    includesIds: ['midi-drum-pack'],
  },
  {
    id: 'sample-pack-bundle',
    order: 8,
    name: 'Unison Sample Pack Bundle',
    category: 'midi-sample',
    categoryLabel: 'Complete Sample Collection',
    suiteStages: ['synth', 'rhythm'],
    suiteRole: '53 Audio Sample Packs (32GB+ One-Shots & Loops)',
    discountPercent: 85,
    discountNote: '85% Off Black Friday / Cyber Monday',
    headlineMetric: '53 packs · 32GB+ WAV audio',
    description:
      'For the first time ever, get every single sample pack we’ve ever released in one bundle, for a total of 53 packs and 32GB+ of files – at a massive Black Friday discount.',
    bestFor: 'Stocking your studio hard drive with pro one-shots, loops, stems, and vocal chops.',
    highlights: [
      'Every Unison sample pack ever released (53 packs)',
      'Over 32GB+ of studio-ready audio files',
      'Royalty-free loops, drums, FX & melodic stems',
      '60-day 100% money-back guarantee',
    ],
    goals: ['drums-rhythm', 'synth-bass'],
    sleeveVariant: 'sample-bundle',
    sleeveIndex: 'VAULT 53',
    sleeveSpec: '32GB+ AUDIO FILES',
  },
  {
    id: 'course-bundle',
    order: 9,
    name: 'Unison Course Bundle',
    category: 'course',
    categoryLabel: 'Producer Education Bundle',
    suiteStages: ['fx-education'],
    suiteRole: '37+ Hours of Songwriting & Mixing Courses',
    discountPercent: 65,
    discountNote: '65% Off Cyber Monday',
    headlineMetric: '3 courses · 37+ hours',
    description:
      'Get all the education you need to write hit songs, bring your imagination to reality and become a successful producer. 3 world-class courses/37+ hours of content.',
    bestFor: 'Sharpening arrangement, songwriting, mixing, and finishing tracks consistently.',
    highlights: [
      '3 complete world-class production courses',
      '37+ hours of structured video training',
      'Songwriting, workflow & release-ready techniques',
      '60-day 100% money-back guarantee',
    ],
    goals: ['all-in-one', 'mixing-fx'],
    sleeveVariant: 'course-bundle',
    sleeveIndex: 'ACADEMY 03',
    sleeveSpec: '37+ HOURS VIDEO',
  },
  {
    id: 'complete-bundle',
    order: 10,
    name: 'Unison Complete Bundle',
    category: 'complete',
    categoryLabel: 'Everything Unison Bundle',
    suiteStages: ['rhythm', 'harmony', 'bass', 'synth', 'fx-education'],
    suiteRole: 'Full 183+ Product Studio Core (8 Plugins, 108 MIDI, 52 Samples, 15 Banks)',
    discountPercent: 89,
    discountNote: '89% Off Special Bundle',
    headlineMetric: '108 MIDI · 52 Sample · 15 Banks · 8 Plugins',
    description:
      'For the first time ever, get every Unison product in one bundle – a total of 108 MIDI packs, 52 sample packs, 15 preset banks & 8 plugins at a huge Halloween discount.',
    bestFor: 'Producers ready to unlock the entire Unison software, MIDI, sample, and preset ecosystem in one shot.',
    highlights: [
      'All 108 Unison MIDI packs included',
      '52 sample packs + 15 preset banks',
      'All 8 Unison plugins in one unified license',
      'Deepest ecosystem bundle savings at 89% Off',
    ],
    goals: ['all-in-one', 'synth-bass', 'chords-melody', 'drums-rhythm', 'mixing-fx'],
    sleeveVariant: 'complete-bundle',
    sleeveIndex: 'MASTER SUITE',
    sleeveSpec: '183+ TOTAL PRODUCTS',
    includesIds: [
      'unisynth',
      'midi-wizard',
      'bass-dragon',
      'drum-monkey',
      'sound-doctor',
      'midi-drum-pack',
      'ultimate-midi-bundle',
      'sample-pack-bundle',
    ],
  },
];

export interface UnifiedSuitePreset {
  id: string;
  label: string;
  description: string;
  dealIds: string[];
}

export const UNIFIED_SUITE_PRESETS: UnifiedSuitePreset[] = [
  {
    id: 'all-5-plugins',
    label: '5-Plugin AI Producer Suite',
    description: 'Unisynth, MIDI Wizard 2.0, Bass Dragon, Drum Monkey & Sound Doctor.',
    dealIds: ['unisynth', 'midi-wizard', 'bass-dragon', 'drum-monkey', 'sound-doctor'],
  },
  {
    id: 'complete-plus-courses',
    label: 'Complete Suite + Courses',
    description: 'Every Unison plugin, MIDI/sample/preset pack plus the 37+ hr Course Bundle.',
    dealIds: ['complete-bundle', 'course-bundle'],
  },
  {
    id: 'midi-samples-core',
    label: 'MIDI & Sample Vault',
    description: 'Ultimate MIDI Bundle (108 packs) paired with the Sample Pack Bundle (53 packs).',
    dealIds: ['ultimate-midi-bundle', 'sample-pack-bundle'],
  },
];

