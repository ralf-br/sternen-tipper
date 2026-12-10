// Sternen-Tipper – Weltraum-Tippspiel für die deutsche QWERTZ-Tastatur (Level 1-12 + Spieler-Profile)

const STORAGE_KEY = 'sternen_tipper_save_v4';
const LEGACY_KEYS = [
  'sternen_tipper_records_v1',
  'sternen_tipper_save_v2',
  'sternen_tipper_save_v3',
];
const REQUIRED_ACCURACY = 90;

const LEVELS = [
  {
    num: 1,
    name: 'Grundreihe Start',
    shortDesc: 'A S D F J K L Ö',
    hintText: 'Buchstaben: A S D F J K L Ö · 20 Ziele · Ziel: mindestens 90 %',
    showHomeRow: true,
    totalTargets: 20,
    spawnIntervalMs: 1700,
    maxOnScreen: 3,
    baseSpeed: 46,
    speedVariance: 11,
    isBoss: false,
    pool: ['A', 'S', 'D', 'F', 'J', 'K', 'L', 'Ö'],
  },
  {
    num: 2,
    name: 'Grundreihe Turbo',
    shortDesc: 'Grundreihe + G & H',
    hintText: 'Buchstaben: A S D F G H J K L Ö · 20 Ziele · Ziel: mindestens 90 %',
    showHomeRow: true,
    totalTargets: 20,
    spawnIntervalMs: 1500,
    maxOnScreen: 3,
    baseSpeed: 56,
    speedVariance: 13,
    isBoss: false,
    pool: ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'Ö'],
  },
  {
    num: 3,
    name: 'Obere Reihe',
    shortDesc: 'Q W E R T Z U I O P Ü',
    hintText: 'Obere Reihe mit Z und Ü · 20 Ziele · Ziel: mindestens 90 %',
    showHomeRow: false,
    totalTargets: 20,
    spawnIntervalMs: 1460,
    maxOnScreen: 3,
    baseSpeed: 59,
    speedVariance: 14,
    isBoss: false,
    pool: ['Q', 'W', 'E', 'R', 'T', 'Z', 'U', 'I', 'O', 'P', 'Ü', 'Z', 'Ü'],
  },
  {
    num: 4,
    name: 'Untere Reihe',
    shortDesc: 'Y X C V B N M Ä Ö',
    hintText: 'Untere Reihe mit Y, Ä und Ö · 20 Ziele · Ziel: mindestens 90 %',
    showHomeRow: false,
    totalTargets: 20,
    spawnIntervalMs: 1420,
    maxOnScreen: 4,
    baseSpeed: 62,
    speedVariance: 14,
    isBoss: false,
    pool: ['Y', 'X', 'C', 'V', 'B', 'N', 'M', 'Ä', 'Ö', 'Y', 'Ä'],
  },
  {
    num: 5,
    name: 'Alle Buchstaben',
    shortDesc: 'A–Z + Ä, Ö, Ü, ß',
    hintText: 'Alle deutschen Tasten inkl. Ä, Ö, Ü, ß, Z, Y · 20 Ziele · Ziel: 90 %',
    showHomeRow: false,
    totalTargets: 20,
    spawnIntervalMs: 1340,
    maxOnScreen: 4,
    baseSpeed: 67,
    speedVariance: 16,
    isBoss: false,
    pool: [
      'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M',
      'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z',
      'Ä', 'Ö', 'Ü', 'ß', 'Ä', 'Ö', 'Ü', 'ß', 'Z', 'Y',
    ],
  },
  {
    num: 6,
    name: 'Erste Silben',
    shortDesc: '2 Buchstaben',
    hintText: 'Kurze Silben und 2-Buchstaben-Wörter (z. B. be, an, zu) · 20 Ziele · Ziel: 90 %',
    showHomeRow: false,
    totalTargets: 20,
    spawnIntervalMs: 1850,
    maxOnScreen: 3,
    baseSpeed: 42,
    speedVariance: 9,
    isBoss: false,
    pool: [
      'be', 'an', 'in', 'zu', 'er', 'es', 'da', 'so', 'ab', 'am',
      'im', 'um', 'ob', 'wo', 'ja', 'du', 'je', 'eh', 'na', 'nu',
      'oh', 'Ei', 'Öl', 'Au', 'Po', 'un', 'ur', 'de', 'te', 'ge',
      'en', 'el', 'em', 're', 'se', 'le', 'ne', 'me', 'ke', 'fe',
      'he', 'pe', 'we', 'ze', 'st', 'ch', 'ck', 'pf', 'tz', 'sp',
      'qu', 'ar', 'or', 'al', 'il', 'ol', 'ul', 'ma', 'pa', 'ba',
      'ha', 'ka', 'la', 'ra', 'sa', 'ta', 'va', 'wa', 'bi', 'hi',
      'ki', 'li', 'mi', 'ni', 'pi', 'ri', 'si', 'ti', 'ho', 'ko',
      'lo', 'mo', 'no', 'ro', 'to', 'bu', 'hu', 'ku', 'lu', 'mu',
      'ru', 'su', 'tu', 'bä', 'hä', 'kä', 'bö', 'hö', 'fü', 'aß',
    ],
  },
  {
    num: 7,
    name: 'Mini-Wörter',
    shortDesc: '3 Buchstaben',
    hintText: 'Kurze 3-Buchstaben-Wörter & Silben (z. B. ger, Bär) · 20 Ziele · Ziel: 90 %',
    showHomeRow: false,
    totalTargets: 20,
    spawnIntervalMs: 2050,
    maxOnScreen: 3,
    baseSpeed: 40,
    speedVariance: 8,
    isBoss: false,
    pool: [
      'ger', 'ver', 'ent', 'ung', 'sch', 'bar', 'los', 'sam', 'ein', 'aus',
      'auf', 'bei', 'mit', 'von', 'vor', 'für', 'der', 'die', 'das', 'und',
      'ich', 'wir', 'ihr', 'sie', 'man', 'wer', 'was', 'wie', 'nun', 'nur',
      'mal', 'gar', 'gut', 'alt', 'neu', 'rot', 'fit', 'roh', 'eng', 'nah',
      'oft', 'nie', 'hin', 'her', 'weg', 'Bär', 'Eis', 'See', 'Kuh', 'Reh',
      'Bus', 'Rad', 'Tor', 'Tür', 'Heu', 'Uhr', 'Ohr', 'Arm', 'Fuß', 'Ast',
      'Hof', 'Bau', 'Mai', 'Tal', 'Öse', 'Süß', 'Typ', 'Zoo', 'Oma', 'Opa',
      'Fee', 'Hai', 'Wal', 'Uhu', 'Aal', 'Boa', 'Gnu', 'Yak', 'Emu', 'Tag',
      'Mut', 'Hut', 'Zug', 'Zeh', 'Huf', 'Wut', 'Tee', 'Art', 'Ort', 'Rat',
      'Tat', 'Not', 'Lob', 'Ton', 'Bad', 'Gas', 'Ski', 'Pol', 'Lid', 'Ehe',
    ],
  },
  {
    num: 8,
    name: 'Kurze Wörter',
    shortDesc: '4 Buchstaben',
    hintText: 'Kurze Wörter mit 4 Buchstaben inkl. Ä, Ö, Ü, ß · 20 Wörter · Ziel: 90 %',
    showHomeRow: false,
    totalTargets: 20,
    spawnIntervalMs: 2220,
    maxOnScreen: 3,
    baseSpeed: 39,
    speedVariance: 7,
    isBoss: false,
    pool: [
      'Mond', 'Löwe', 'Spaß', 'Yeti', 'Eule', 'Weiß', 'Heiß', 'Grün', 'Tüte', 'Boot',
      'Yoga', 'Zahn', 'Büro', 'Kino', 'Ball', 'Baum', 'Haus', 'Maus', 'Wolf', 'Hund',
      'Igel', 'Gans', 'Ente', 'Affe', 'Esel', 'Hahn', 'Wurm', 'Wald', 'Meer', 'Berg',
      'Bach', 'Wind', 'Luft', 'Gold', 'Ring', 'Buch', 'Bild', 'Lied', 'Tanz', 'Zaun',
      'Dach', 'Bett', 'Topf', 'Korb', 'Seil', 'Auto', 'Bahn', 'Floß', 'Taxi', 'Turm',
      'Burg', 'Zelt', 'Glut', 'Käse', 'Brot', 'Obst', 'Nuss', 'Saft', 'Gruß', 'Quiz',
      'Fels', 'Fink', 'Lama', 'Pony', 'Kran', 'Pult', 'Held', 'Ziel', 'Netz', 'Werk',
      'Zeit', 'Jahr', 'Welt', 'Herz', 'Hand', 'Kopf', 'Auge', 'Nase', 'Mund', 'Bein',
      'Knie', 'Fell', 'Horn', 'Pfau', 'Rabe', 'Elch', 'Kalb', 'Rind', 'Lamm', 'Bock',
      'Puma', 'Eber', 'Haut', 'Mehl', 'Salz', 'Senf', 'Kohl', 'Rübe', 'Mais', 'Reis',
    ],
  },
  {
    num: 9,
    name: 'Tiere & Natur',
    shortDesc: '4–6 Buchstaben',
    hintText: 'Flotte Tier- und Naturwörter · 20 Wörter · Ziel: mindestens 90 %',
    showHomeRow: false,
    totalTargets: 20,
    spawnIntervalMs: 2180,
    maxOnScreen: 3,
    baseSpeed: 41,
    speedVariance: 8,
    isBoss: false,
    pool: [
      'Zebra', 'Käfer', 'Vögel', 'Äpfel', 'Blitz', 'Tiger', 'Adler', 'Mäuse', 'Bäume', 'Wölfe',
      'Wolke', 'Insel', 'Sonne', 'Regen', 'Sturm', 'Donner', 'Hagel', 'Schnee', 'Welle', 'Küste',
      'Strand', 'Felsen', 'Gipfel', 'Vulkan', 'Steppe', 'Wüste', 'Oase', 'Urwald', 'Wiese', 'Heide',
      'Sumpf', 'Teich', 'Quelle', 'Wasser', 'Höhle', 'Forst', 'Pilz', 'Gras', 'Schilf', 'Klee',
      'Blume', 'Rose', 'Tulpe', 'Lilie', 'Nelke', 'Distel', 'Kaktus', 'Palme', 'Eiche', 'Birke',
      'Buche', 'Tanne', 'Kiefer', 'Fichte', 'Linde', 'Weide', 'Ahorn', 'Zweig', 'Wurzel', 'Rinde',
      'Blatt', 'Knospe', 'Blüte', 'Beere', 'Mandel', 'Kürbis', 'Füchse', 'Büffel', 'Strauß', 'Qualle',
      'Mücke', 'Frosch', 'Zapfen', 'Zeder', 'Quarz', 'Dachs', 'Hirsch', 'Luchs', 'Biber', 'Otter',
      'Panda', 'Koala', 'Kamel', 'Pferd', 'Schaf', 'Ziege', 'Küken', 'Schwan', 'Storch', 'Spatz',
      'Meise', 'Amsel', 'Specht', 'Taube', 'Falke', 'Geier', 'Möwe', 'Krähe', 'Robbe', 'Delfin',
    ],
  },
  {
    num: 10,
    name: 'Abenteuer',
    shortDesc: '5–8 Buchstaben',
    hintText: 'Spannende Wörter aus All und Erde · 20 Wörter · Ziel: 90 %',
    showHomeRow: false,
    totalTargets: 20,
    spawnIntervalMs: 2140,
    maxOnScreen: 3,
    baseSpeed: 44,
    speedVariance: 9,
    isBoss: false,
    pool: [
      'Rakete', 'Planet', 'Komet', 'Weltall', 'Zauber', 'Savanne', 'Flügel', 'Rätsel', 'Nordpol', 'Drache',
      'Schätze', 'Träume', 'Bücher', 'Größe', 'Sonne', 'Meteor', 'Laser', 'Galaxie', 'Kosmos', 'Saturn',
      'Jupiter', 'Venus', 'Merkur', 'Uranus', 'Neptun', 'Pluto', 'Mission', 'Cockpit', 'Kapsel', 'Rover',
      'Radar', 'Signal', 'Kompass', 'Fernrohr', 'Teleskop', 'Schatz', 'Geysir', 'Canyon', 'Südpol', 'Pirat',
      'Piraten', 'Kapitän', 'Matrose', 'Anker', 'Kajüte', 'Segel', 'Flagge', 'Klippe', 'Brandung', 'Strömung',
      'Gezeiten', 'Wirbel', 'Tornado', 'Zyklon', 'Abgrund', 'Brücke', 'Seilbahn', 'Safari', 'Karawane', 'Pyramide',
      'Tempel', 'Ruine', 'Festung', 'Ritter', 'Legende', 'Mythos', 'Einhorn', 'Phönix', 'Kraken', 'Juwelen',
      'Rubin', 'Smaragd', 'Saphir', 'Diamant', 'Kristall', 'Amulett', 'Talisman', 'Fackel', 'Laterne', 'Lager',
      'Klettern', 'Tauchen', 'Segeln', 'Surfen', 'Fliegen', 'Gleiter', 'Ballon', 'Aufbruch', 'Rettung', 'Mutprobe',
      'Triumph', 'Gefahr', 'Geheim', 'Wunder', 'Pegasus', 'Nebula', 'Orbit', 'Sonde', 'Krater', 'Pulsar',
    ],
  },
  {
    num: 11,
    name: 'Hyper-Wörter',
    shortDesc: 'Lange Profi-Wörter',
    hintText: 'Lange Wörter im schnellen Anflug · 20 Wörter · Ziel: 90 %',
    showHomeRow: false,
    totalTargets: 20,
    spawnIntervalMs: 2160,
    maxOnScreen: 3,
    baseSpeed: 46,
    speedVariance: 9,
    isBoss: false,
    pool: [
      'Raumschiff', 'Schlüssel', 'Zylinder', 'Sternchen', 'Abenteuer', 'Weltraum', 'Laserstrahl', 'Schutzschild', 'Übungsflug', 'Kometenflug',
      'Zauberstab', 'Schatzkarte', 'Mondschein', 'Feuerwerk', 'Silvester', 'Forschung', 'Astronaut', 'Sternkarte', 'Weltraumflug', 'Sonnensystem',
      'Milchstraße', 'Sternschnuppe', 'Planetenbahn', 'Raumstation', 'Raumanzug', 'Steuerpult', 'Bordcomputer', 'Triebwerk', 'Lichtjahr', 'Gravitation',
      'Atmosphäre', 'Stratosphäre', 'Erdbeben', 'Wasserfall', 'Regenbogen', 'Gewitterwolke', 'Wetterbericht', 'Nordlichter', 'Polarstern', 'Himmelszelt',
      'Dunkelheit', 'Morgengrauen', 'Sonnenlicht', 'Abendröte', 'Abendstern', 'Schwerkraft', 'Umlaufbahn', 'Mondkrater', 'Landefähre', 'Raketenstart',
      'Countdown', 'Expedition', 'Entdeckung', 'Schatzsuche', 'Geheimschrift', 'Taschenlampe', 'Kometenbahn', 'Kompassnadel', 'Bergsteiger', 'Gletscher',
      'Vulkaninsel', 'Unterwasser', 'Korallenriff', 'Tiefseegraben', 'Leuchtturm', 'Segelschiff', 'Wellenbrecher', 'Windmühle', 'Zahnradbahn', 'Eisenbahn',
      'Lokomotive', 'Hubschrauber', 'Luftschiff', 'Fallschirm', 'Rennstrecke', 'Blitztempo', 'Düsenjet', 'Wegweiser', 'Fußballspiel', 'Schmetterling',
      'Eichhörnchen', 'Marienkäfer', 'Glühwürmchen', 'Schildkröte', 'Sternbild', 'Sonnenuhr', 'Drachenflieger', 'Märchenbuch', 'Zauberspruch', 'Ritterburg',
      'Kristallkugel', 'Wünschelrute', 'Glücksklee', 'Überraschung', 'Geburtstag', 'Freundschaft', 'Mannschaft', 'Meisterschaft', 'Wissenschaft', 'Zeitreise',
    ],
  },
  {
    num: 12,
    name: 'Endgegner',
    shortDesc: 'Boss: Kosmokrator',
    hintText: 'Finale! Besiege den Endgegner Kosmokrator mit mindestens 90 %!',
    showHomeRow: false,
    totalTargets: 10,
    spawnIntervalMs: 1000,
    maxOnScreen: 3,
    baseSpeed: 58,
    speedVariance: 10,
    isBoss: true,
    pool: [
      'Sternenstaub', 'Schutzschild', 'Raumschiff', 'Galaxiekern', 'Zaubertrank', 'Schlüssel', 'Fußballplatz', 'Zylinderhut', 'Drachenfeuer', 'Mondrakete',
      'Laserkanone', 'Hyperantrieb', 'Plasmablitz', 'Kometenhagel', 'Supernova', 'Quantensprung', 'Photonenblitz', 'Kosmokrator', 'Sternenlicht', 'Nebelwand',
      'Donnerkeil', 'Schockwelle', 'Kraftfeld', 'Energiekern', 'Raumkreuzer', 'Sternentor', 'Asteroiden', 'Meteorsturm', 'Sonnensturm', 'Magnetfeld',
      'Schallmauer', 'Überschall', 'Lichtblitz', 'Turbozündung', 'Steuerdüse', 'Abwehrturm', 'Weltraumbasis', 'Kommandopult', 'Zielerfassung', 'Tarnkappe',
      'Titanpanzer', 'Kristallkern', 'Feuerkugel', 'Eismeteor', 'Sturmfront', 'Wirbelsturm', 'Blitzschlag', 'Glutwelle', 'Funkenflug', 'Sternenbanner',
      'Mondlandung', 'Sonnenfackel', 'Saturnring', 'Orbitalsprung', 'Zeitschleife', 'Raumkapsel', 'Dockstation', 'Fluchtmodul', 'Rettungsboot', 'Hitzeschild',
      'Nachbrenner', 'Fliehkraft', 'Polarlicht', 'Kometenstaub', 'Schatzkammer', 'Drachenklaue', 'Zauberformel', 'Runenstein', 'Donnerschlag', 'Feuersbrunst',
      'Schattenwolf', 'Eisdrache', 'Vulkanasche', 'Meeressturm', 'Gipfelkreuz', 'Felsschlucht', 'Urwaldpfad', 'Wüstensand', 'Königskrone', 'Ritterrüstung',
      'Schatztruhe', 'Piratenflagge', 'Kompassrose', 'Tiefseefisch', 'Leuchtfeuer', 'Nebelhorn', 'Signalrakete', 'Nachtwächter', 'Sternenjäger', 'Planetenring',
      'Weltraumflug', 'Kapselstart', 'Zündsequenz', 'Meisterstück', 'Siegeszug', 'Siegerkranz', 'Heldenmut', 'Finalkampf', 'Sternenreise', 'Krönungsfest',
    ],
    dronePool: ['Ä', 'Ö', 'Ü', 'ß', 'Z', 'Y', 'X', 'Q', 'J', 'K', 'V', 'W', 'F', 'G', 'H', 'P'],
  },
];

const MAX_LEVEL = LEVELS.length;

const EXPLOSION_COLORS = [
  '#fbbf24',
  '#38bdf8',
  '#34d399',
  '#f472b6',
  '#fb7185',
  '#a78bfa',
];

// DOM-Elemente
const canvas = document.getElementById('space-canvas');
const ctx = canvas.getContext('2d');

const hudEl = document.getElementById('hud');
const hudPlayerEl = document.getElementById('hud-player');
const hudLevelEl = document.getElementById('hud-level');
const hudWaveEl = document.getElementById('hud-wave');
const hudAccuracyEl = document.getElementById('hud-accuracy');
const hudShieldsEl = document.getElementById('hud-shields');
const hudShieldsCountEl = document.getElementById('hud-shields-count');
const hudScoreEl = document.getElementById('hud-score');
const hudComboEl = document.getElementById('hud-combo');
const appShellEl = document.getElementById('app');
const mobileTextInput = document.getElementById('mobile-text-input');
const btnTapKeyboard = document.getElementById('btn-tap-keyboard');

const celebrationBanner = document.getElementById('celebration-banner');
const celebrationKickerEl = document.getElementById('celebration-kicker');
const celebrationTitleEl = document.getElementById('celebration-title');
const celebrationSubEl = document.getElementById('celebration-sub');

const menuScreen = document.getElementById('screen-menu');
const pauseScreen = document.getElementById('screen-pause');
const endScreen = document.getElementById('screen-end');
const leaderboardScreen = document.getElementById('screen-leaderboard');

const playerSelectForm = document.getElementById('player-select-form');
const startNameInput = document.getElementById('start-name-input');
const modeKidBtn = document.getElementById('mode-kid');
const modeAdultBtn = document.getElementById('mode-adult');
const savedPlayersWrapEl = document.getElementById('saved-players-wrap');
const savedPlayersLabelEl = document.getElementById('saved-players-label');
const savedPlayersListEl = document.getElementById('saved-players-list');
const btnManagePlayers = document.getElementById('btn-manage-players');

const levelGridEl = document.getElementById('level-grid');
const previewTitleEl = document.getElementById('preview-title');
const previewDescEl = document.getElementById('preview-desc');
const homerowHintEl = document.getElementById('homerow-hint');
const menuSummaryLabelEl = document.getElementById('menu-summary-label');
const menuTotalScoreEl = document.getElementById('menu-total-score');

const btnStart = document.getElementById('btn-start');
const btnLeaderboard = document.getElementById('btn-leaderboard');
const btnMenuSound = document.getElementById('btn-menu-sound');
const btnKeyboard = document.getElementById('btn-keyboard');
const btnSound = document.getElementById('btn-sound');
const btnPause = document.getElementById('btn-pause');
const btnResume = document.getElementById('btn-resume');
const btnQuit = document.getElementById('btn-quit');

const endKickerEl = document.getElementById('end-kicker');
const endTitleEl = document.getElementById('end-title');
const endSubtitleEl = document.getElementById('end-subtitle');
const statScoreEl = document.getElementById('stat-score');
const statAccuracyEl = document.getElementById('stat-accuracy');
const statSpeedEl = document.getElementById('stat-speed');
const statComboEl = document.getElementById('stat-combo');
const endUnlockNoteEl = document.getElementById('end-unlock-note');

const autoSavedTitleEl = document.getElementById('auto-saved-title');
const autoSavedDetailEl = document.getElementById('auto-saved-detail');

const btnNextLevel = document.getElementById('btn-next-level');
const btnRetry = document.getElementById('btn-retry');
const btnEndLeaderboard = document.getElementById('btn-end-leaderboard');
const btnBackMenu = document.getElementById('btn-back-menu');

const lbOwnTotalEl = document.getElementById('lb-own-total');
const lbOwnRankEl = document.getElementById('lb-own-rank');
const lbListEl = document.getElementById('lb-list');
const btnSortName = document.getElementById('sort-by-name');
const btnSortScore = document.getElementById('sort-by-score');
const btnLbClose = document.getElementById('btn-lb-close');
const btnLbBack = document.getElementById('btn-lb-back');

const deleteConfirmScreen = document.getElementById('screen-delete-confirm');
const deleteConfirmDescEl = document.getElementById('delete-confirm-desc');
const deleteConfirmMetaEl = document.getElementById('delete-confirm-meta');
const btnDeleteCancel = document.getElementById('btn-delete-cancel');
const btnDeleteConfirm = document.getElementById('btn-delete-confirm');

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

// Web Audio API (ohne externe Sound-Dateien)
class RetroAudio {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.noiseBuffer = null;
  }

  ensureContext() {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.noiseBuffer = this.createNoiseBuffer(this.ctx);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  createNoiseBuffer(audioCtx) {
    const length = audioCtx.sampleRate * 0.45;
    const buffer = audioCtx.createBuffer(1, length, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  toggle() {
    this.enabled = !this.enabled;
    if (this.enabled) {
      this.ensureContext();
      this.playLetterHit();
    }
    return this.enabled;
  }

  playLaser() {
    const audioCtx = this.ensureContext();
    if (!audioCtx) return;

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(920, now);
    osc.frequency.exponentialRampToValueAtTime(210, now + 0.11);

    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.12);
  }

  playLetterHit() {
    const audioCtx = this.ensureContext();
    if (!audioCtx) return;

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(840, now + 0.06);

    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.08);
  }

  playExplosion(big = false) {
    const audioCtx = this.ensureContext();
    if (!audioCtx) return;

    const now = audioCtx.currentTime;
    const duration = big ? 0.42 : 0.28;

    if (this.noiseBuffer) {
      const noise = audioCtx.createBufferSource();
      noise.buffer = this.noiseBuffer;

      const filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(big ? 1200 : 950, now);
      filter.frequency.exponentialRampToValueAtTime(80, now + duration);

      const noiseGain = audioCtx.createGain();
      noiseGain.gain.setValueAtTime(big ? 0.28 : 0.2, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      noise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(audioCtx.destination);
      noise.start(now);
      noise.stop(now + duration + 0.02);
    }

    const sub = audioCtx.createOscillator();
    const subGain = audioCtx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(big ? 180 : 150, now);
    sub.frequency.exponentialRampToValueAtTime(36, now + duration);

    subGain.gain.setValueAtTime(big ? 0.3 : 0.22, now);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    sub.connect(subGain);
    subGain.connect(audioCtx.destination);
    sub.start(now);
    sub.stop(now + duration + 0.02);
  }

  playError() {
    const audioCtx = this.ensureContext();
    if (!audioCtx) return;

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(175, now);
    osc.frequency.linearRampToValueAtTime(115, now + 0.12);

    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.14);
  }

  playShieldHit() {
    const audioCtx = this.ensureContext();
    if (!audioCtx) return;

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(300, now);
    osc.frequency.exponentialRampToValueAtTime(85, now + 0.26);

    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.29);
  }

  playLevelUp() {
    const audioCtx = this.ensureContext();
    if (!audioCtx) return;

    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    const now = audioCtx.currentTime;

    notes.forEach((freq, idx) => {
      const start = now + idx * 0.085;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.15, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.26);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(start);
      osc.stop(start + 0.28);
    });
  }

  playGameOver() {
    const audioCtx = this.ensureContext();
    if (!audioCtx) return;

    const notes = [392.0, 329.63, 261.63];
    const now = audioCtx.currentTime;

    notes.forEach((freq, idx) => {
      const start = now + idx * 0.14;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.14, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.26);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(start);
      osc.stop(start + 0.28);
    });
  }
}

const audio = new RetroAudio();

// Hilfsfunktionen
function normalizeGermanChar(ch) {
  if (!ch) return '';
  if (ch === 'ß' || ch === 'ẞ') return 'ß';
  return ch.toLocaleLowerCase('de-DE');
}

function charsMatch(pressedKey, expectedChar, mode) {
  if (!pressedKey || !expectedChar) return false;
  if (mode === 'adult') {
    return pressedKey === expectedChar;
  }
  return normalizeGermanChar(pressedKey) === normalizeGermanChar(expectedChar);
}

function getModeLabel(mode, short = false) {
  if (mode === 'adult') return short ? 'Erw.' : 'Erwachsener';
  return 'Kind';
}

function normalizePlayerName(rawName) {
  return rawName.trim().replace(/\s+/g, ' ');
}

function getPlayerKey(cleanName) {
  return cleanName.toLocaleLowerCase('de-DE');
}

function formatTodayDate() {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const yyyy = now.getFullYear();
  return `${dd}.${mm}.${yyyy}`;
}

function createDefaultSave() {
  return {
    activePlayerKey: '',
    players: {},
  };
}

function clearLegacySaves() {
  try {
    for (const oldKey of LEGACY_KEYS) {
      localStorage.removeItem(oldKey);
    }
  } catch {
    // Ignorieren, falls Speicher blockiert ist
  }
}

function loadSaveData() {
  clearLegacySaves();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        activePlayerKey:
          typeof parsed.activePlayerKey === 'string' ? parsed.activePlayerKey : '',
        players:
          parsed.players && typeof parsed.players === 'object' ? parsed.players : {},
      };
    }

    return createDefaultSave();
  } catch {
    return createDefaultSave();
  }
}

function persistSaveData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignorieren, falls Speicher blockiert ist
  }
}

function getLevelConfig(num) {
  return LEVELS[Math.min(LEVELS.length - 1, Math.max(0, num - 1))];
}

function isTouchDevice() {
  return (
    window.matchMedia('(pointer: coarse)').matches ||
    window.matchMedia('(hover: none)').matches ||
    navigator.maxTouchPoints > 0 ||
    window.innerWidth <= 820
  );
}

// Spielzustand
const game = {
  state: 'MENU', // MENU | PLAYING | PAUSED | CELEBRATING | ENDED
  selectedLevel: 1,
  selectedMode: 'kid', // kid | adult
  save: loadSaveData(),
  savedPlayersEditMode: false,
  pendingDeletePlayerKey: '',
  lastFocusedBeforeConfirm: null,
  leaderboardSort: 'name', // name | score
  leaderboardReturnTo: 'MENU',

  width: 1280,
  height: 720,
  dpr: 1,
  backdropCanvas: null,

  stars: [],
  enemies: [],
  lasers: [],
  particles: [],
  shockwaves: [],
  popups: [],

  lockedEnemyId: null,
  nextEnemyId: 1,

  score: 0,
  shields: 5,
  maxShields: 5,
  combo: 0,
  bestCombo: 0,
  correctKeys: 0,
  totalKeys: 0,
  defeatedCount: 0,
  spawnedCount: 0,
  spawnTimerMs: 0,
  activePlayMs: 0,
  lastWordIndex: -1,
  wordQueue: [],

  boss: null,

  celebrateTimer: 0,
  fireworkTimer: 0,
  pendingEndResult: null,

  shipAngle: -Math.PI / 2,
  shipTargetAngle: -Math.PI / 2,
  shipRecoil: 0,
  shipErrorFlash: 0,
  shieldFlash: 0,
  shakeIntensity: 0,
};

function getActivePlayer() {
  if (!game.save.activePlayerKey) return null;
  return game.save.players[game.save.activePlayerKey] || null;
}

function getActiveMode() {
  const player = getActivePlayer();
  if (player && (player.mode === 'kid' || player.mode === 'adult')) {
    return player.mode;
  }
  return game.selectedMode || 'kid';
}

function setModeSwitch(mode) {
  game.selectedMode = mode === 'adult' ? 'adult' : 'kid';
  const isAdult = game.selectedMode === 'adult';
  modeKidBtn.classList.toggle('is-active', !isAdult);
  modeAdultBtn.classList.toggle('is-active', isAdult);
  modeKidBtn.setAttribute('aria-checked', String(!isAdult));
  modeAdultBtn.setAttribute('aria-checked', String(isAdult));
}

function ensurePlayerProfile(rawName, modeOverride = null) {
  const cleanName = normalizePlayerName(rawName);
  if (!cleanName) return null;

  const key = getPlayerKey(cleanName);
  const today = formatTodayDate();

  if (!game.save.players[key]) {
    game.save.players[key] = {
      name: cleanName,
      mode: modeOverride === 'adult' ? 'adult' : 'kid',
      unlockedLevel: 1,
      totalScore: 0,
      lastDate: today,
      lastTimestamp: Date.now(),
      levelScores: {},
    };
  } else {
    game.save.players[key].name = cleanName;
    if (!game.save.players[key].mode) {
      game.save.players[key].mode = 'kid';
    }
  }

  game.save.activePlayerKey = key;
  persistSaveData(game.save);
  return game.save.players[key];
}

function activatePlayer(rawName, keepLevelIfAllowed = false, modeForNew = null) {
  const player = ensurePlayerProfile(rawName, modeForNew ?? game.selectedMode);
  if (!player) return null;

  if (!keepLevelIfAllowed || game.selectedLevel > player.unlockedLevel) {
    game.selectedLevel = player.unlockedLevel;
  }

  setModeSwitch(player.mode);
  startNameInput.value = player.name;
  renderMenu();
  return player;
}

function recordPlayerRoundResult(player, levelNum, score, accuracy, won) {
  const today = formatTodayDate();
  player.lastDate = today;
  player.lastTimestamp = Date.now();

  const prev = player.levelScores[levelNum];
  const passedLevel = won && accuracy >= REQUIRED_ACCURACY;

  if (!prev || score > prev.score || accuracy > prev.accuracy) {
    player.levelScores[levelNum] = {
      score: Math.max(score, prev ? prev.score : 0),
      accuracy: Math.max(accuracy, prev ? prev.accuracy : 0),
      date: today,
    };
  }

  let total = 0;
  for (const lvlKey of Object.keys(player.levelScores)) {
    total += Number(player.levelScores[lvlKey].score) || 0;
  }
  player.totalScore = total;

  let unlockedNext = false;
  if (passedLevel && levelNum === player.unlockedLevel && levelNum < MAX_LEVEL) {
    player.unlockedLevel = levelNum + 1;
    unlockedNext = true;
  }

  persistSaveData(game.save);
  return { unlockedNext, totalScore: player.totalScore, date: today };
}

// Weltraum-Hintergrund cachen (schnell auf älterer Linux-Hardware)
function buildBackdrop() {
  const off = document.createElement('canvas');
  off.width = Math.max(1, Math.floor(game.width));
  off.height = Math.max(1, Math.floor(game.height));
  const bctx = off.getContext('2d');

  const bgGrad = bctx.createLinearGradient(0, 0, 0, off.height);
  bgGrad.addColorStop(0, '#050814');
  bgGrad.addColorStop(0.55, '#091026');
  bgGrad.addColorStop(1, '#0d1530');
  bctx.fillStyle = bgGrad;
  bctx.fillRect(0, 0, off.width, off.height);

  const neb1 = bctx.createRadialGradient(
    off.width * 0.22,
    off.height * 0.28,
    10,
    off.width * 0.22,
    off.height * 0.28,
    off.width * 0.36
  );
  neb1.addColorStop(0, 'rgba(56, 189, 248, 0.11)');
  neb1.addColorStop(1, 'rgba(56, 189, 248, 0)');
  bctx.fillStyle = neb1;
  bctx.fillRect(0, 0, off.width, off.height);

  const neb2 = bctx.createRadialGradient(
    off.width * 0.78,
    off.height * 0.62,
    10,
    off.width * 0.78,
    off.height * 0.62,
    off.width * 0.34
  );
  neb2.addColorStop(0, 'rgba(245, 158, 11, 0.08)');
  neb2.addColorStop(1, 'rgba(245, 158, 11, 0)');
  bctx.fillStyle = neb2;
  bctx.fillRect(0, 0, off.width, off.height);

  game.backdropCanvas = off;
}

function initStars() {
  game.stars = [];
  const count = 95;
  for (let i = 0; i < count; i++) {
    const layer = i < 50 ? 0 : i < 80 ? 1 : 2;
    game.stars.push({
      x: Math.random() * game.width,
      y: Math.random() * game.height,
      radius: layer === 0 ? 1 : layer === 1 ? 1.5 : 2.1,
      speed: layer === 0 ? 10 : layer === 1 ? 22 : 40,
      alpha: layer === 0 ? 0.4 : layer === 1 ? 0.68 : 0.95,
      twinkleSpeed: 1.5 + Math.random() * 2.5,
      twinkleOffset: Math.random() * Math.PI * 2,
      tint: i % 9 === 0 ? '#bae6fd' : i % 13 === 0 ? '#fde68a' : '#f8fafc',
    });
  }
}

function resizeCanvas() {
  const vv = window.visualViewport;
  const nextW = vv ? Math.round(vv.width) : window.innerWidth;
  const nextH = vv ? Math.round(vv.height) : window.innerHeight;

  game.width = Math.max(240, nextW);
  game.height = Math.max(200, nextH);
  game.dpr = Math.min(window.devicePixelRatio || 1, 2);

  if (appShellEl) {
    appShellEl.style.height = `${game.height}px`;
    appShellEl.style.top = `${vv ? Math.round(vv.offsetTop) : 0}px`;
  }

  canvas.width = Math.floor(game.width * game.dpr);
  canvas.height = Math.floor(game.height * game.dpr);
  ctx.setTransform(game.dpr, 0, 0, game.dpr, 0, 0);

  if (game.boss) {
    const metrics = getPlayfieldMetrics();
    game.boss.targetY = Math.max(115, metrics.hudHeight + 68);
    game.boss.y = Math.min(game.boss.y, game.boss.targetY);
    const margin = Math.min(180, game.width * 0.22);
    game.boss.x = Math.min(game.width - margin, Math.max(margin, game.boss.x));
  }

  updateKeyboardUIState();
  buildBackdrop();
  if (game.stars.length === 0) {
    initStars();
  } else {
    for (const star of game.stars) {
      star.x = Math.min(star.x, game.width);
      star.y = Math.min(star.y, game.height);
    }
  }
}

function getSortedPlayers(sortMode) {
  const list = Object.values(game.save.players);
  if (sortMode === 'score') {
    list.sort((a, b) => {
      if (b.totalScore !== a.totalScore) return b.totalScore - a.totalScore;
      return a.name.localeCompare(b.name, 'de');
    });
  } else {
    list.sort((a, b) => a.name.localeCompare(b.name, 'de'));
  }
  return list;
}

function createCloseIconSvg() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('width', '14');
  svg.setAttribute('height', '14');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2.5');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('aria-hidden', 'true');

  const p1 = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  p1.setAttribute('d', 'M18 6L6 18M6 6l12 12');
  svg.appendChild(p1);
  return svg;
}

function createTrashIconSvg() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('width', '16');
  svg.setAttribute('height', '16');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');

  const paths = [
    'M3 6h18',
    'M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6',
    'M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2',
    'M10 11v6',
    'M14 11v6',
  ];
  for (const d of paths) {
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', d);
    svg.appendChild(path);
  }
  return svg;
}

function attachLongPressDelete(element, player, ignoreSelector = '') {
  let timerId = null;
  let startX = 0;
  let startY = 0;
  let longPressTriggered = false;

  const cancelHold = () => {
    if (timerId !== null) {
      clearTimeout(timerId);
      timerId = null;
    }
    element.classList.remove('is-holding');
  };

  element.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    if (
      ignoreSelector &&
      event.target instanceof Element &&
      event.target.closest(ignoreSelector)
    ) {
      return;
    }

    longPressTriggered = false;
    startX = event.clientX;
    startY = event.clientY;
    element.classList.add('is-holding');

    timerId = setTimeout(() => {
      timerId = null;
      longPressTriggered = true;
      element.classList.remove('is-holding');
      if (typeof navigator.vibrate === 'function') {
        navigator.vibrate(18);
      }
      openDeleteConfirm(player);
    }, 480);
  });

  element.addEventListener('pointermove', (event) => {
    if (timerId === null) return;
    if (
      Math.abs(event.clientX - startX) > 10 ||
      Math.abs(event.clientY - startY) > 10
    ) {
      cancelHold();
    }
  });

  element.addEventListener('pointerup', cancelHold);
  element.addEventListener('pointercancel', cancelHold);
  element.addEventListener('pointerleave', cancelHold);

  element.addEventListener(
    'click',
    (event) => {
      if (!longPressTriggered) return;
      event.preventDefault();
      event.stopPropagation();
      longPressTriggered = false;
    },
    true
  );

  element.addEventListener('contextmenu', (event) => {
    event.preventDefault();
  });
}

function openDeleteConfirm(player) {
  if (!player || !deleteConfirmScreen) return;
  const key = getPlayerKey(player.name);
  if (!game.save.players[key]) return;

  game.pendingDeletePlayerKey = key;
  game.lastFocusedBeforeConfirm =
    document.activeElement instanceof HTMLElement ? document.activeElement : null;

  deleteConfirmDescEl.textContent = `„${player.name}“ wird dauerhaft von diesem Gerät gelöscht. Das kann nicht rückgängig gemacht werden.`;
  deleteConfirmMetaEl.textContent = `${getModeLabel(player.mode)} · Level ${player.unlockedLevel} · ${player.totalScore} Punkte`;

  deleteConfirmScreen.classList.remove('hidden');
  btnDeleteCancel.focus();
}

function closeDeleteConfirm(restoreFocus = true) {
  game.pendingDeletePlayerKey = '';
  if (deleteConfirmScreen) {
    deleteConfirmScreen.classList.add('hidden');
  }
  if (
    restoreFocus &&
    game.lastFocusedBeforeConfirm &&
    game.lastFocusedBeforeConfirm.isConnected
  ) {
    game.lastFocusedBeforeConfirm.focus();
  }
  game.lastFocusedBeforeConfirm = null;
}

function deletePlayerProfile(playerKey) {
  if (!playerKey || !game.save.players[playerKey]) return false;

  const wasActive = game.save.activePlayerKey === playerKey;
  delete game.save.players[playerKey];

  if (wasActive) {
    game.save.activePlayerKey = '';
    game.selectedLevel = 1;
    startNameInput.value = '';
    setModeSwitch('kid');
  }

  if (
    game.pendingEndResult &&
    getPlayerKey(game.pendingEndResult.playerName) === playerKey
  ) {
    game.pendingEndResult = null;
    if (game.leaderboardReturnTo === 'ENDED') {
      game.leaderboardReturnTo = 'MENU';
    }
  }

  if (Object.keys(game.save.players).length === 0) {
    game.savedPlayersEditMode = false;
  }

  persistSaveData(game.save);
  renderMenu();
  if (!leaderboardScreen.classList.contains('hidden')) {
    renderLeaderboard();
  }
  return true;
}

function renderSavedPlayers() {
  const players = getSortedPlayers('name');
  savedPlayersListEl.innerHTML = '';

  if (players.length === 0) {
    game.savedPlayersEditMode = false;
    savedPlayersWrapEl.classList.add('hidden');
    savedPlayersWrapEl.classList.remove('is-managing');
    return;
  }

  savedPlayersWrapEl.classList.remove('hidden');
  savedPlayersWrapEl.classList.toggle('is-managing', game.savedPlayersEditMode);
  if (savedPlayersLabelEl) {
    savedPlayersLabelEl.textContent = game.savedPlayersEditMode
      ? 'Profil zum Löschen antippen:'
      : 'Gespeicherte Spieler:';
  }
  if (btnManagePlayers) {
    btnManagePlayers.textContent = game.savedPlayersEditMode ? 'Fertig' : 'Verwalten';
    btnManagePlayers.classList.toggle('is-active', game.savedPlayersEditMode);
    btnManagePlayers.setAttribute('aria-pressed', String(game.savedPlayersEditMode));
  }

  const activeKey = game.save.activePlayerKey;

  for (const player of players) {
    const pKey = getPlayerKey(player.name);
    const chip = document.createElement('div');
    chip.className = 'player-chip';
    if (pKey === activeKey && !game.savedPlayersEditMode) {
      chip.classList.add('is-active');
    }

    const selectBtn = document.createElement('button');
    selectBtn.type = 'button';
    selectBtn.className = 'player-btn tabular';
    selectBtn.textContent = `${player.name} · ${getModeLabel(player.mode, true)} (L${player.unlockedLevel})`;
    selectBtn.addEventListener('click', () => {
      audio.ensureContext();
      if (game.savedPlayersEditMode) {
        openDeleteConfirm(player);
        return;
      }
      activatePlayer(player.name, false, null);
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'player-delete-btn';
    deleteBtn.setAttribute('aria-label', `Profil ${player.name} löschen`);
    deleteBtn.setAttribute('title', `Profil ${player.name} löschen`);
    deleteBtn.appendChild(createCloseIconSvg());
    deleteBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      audio.ensureContext();
      openDeleteConfirm(player);
    });

    chip.appendChild(selectBtn);
    chip.appendChild(deleteBtn);
    attachLongPressDelete(chip, player, '.player-delete-btn');
    savedPlayersListEl.appendChild(chip);
  }
}

function renderMenu() {
  const activePlayer = getActivePlayer();
  const unlockedLevel = activePlayer ? activePlayer.unlockedLevel : 1;

  if (activePlayer) {
    startNameInput.value = activePlayer.name;
    setModeSwitch(activePlayer.mode || 'kid');
    menuSummaryLabelEl.textContent = `Gesamthighscore (${activePlayer.name} · ${getModeLabel(activePlayer.mode)})`;
    menuTotalScoreEl.textContent = `${activePlayer.totalScore} Punkte`;
  } else {
    menuSummaryLabelEl.textContent = 'Gesamthighscore';
    menuTotalScoreEl.textContent = '0 Punkte';
  }

  if (game.selectedLevel > unlockedLevel) {
    game.selectedLevel = unlockedLevel;
  }

  renderSavedPlayers();
  levelGridEl.innerHTML = '';

  const visibleLevels = LEVELS.filter((lvl) => lvl.num <= unlockedLevel);

  for (const lvl of visibleLevels) {
    const best = activePlayer && activePlayer.levelScores
      ? activePlayer.levelScores[lvl.num]
      : null;

    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'level-card';
    if (lvl.isBoss) card.classList.add('is-boss');
    if (lvl.num === game.selectedLevel) card.classList.add('is-selected');
    card.setAttribute('role', 'radio');
    card.setAttribute('aria-checked', String(lvl.num === game.selectedLevel));

    const numSpan = document.createElement('span');
    numSpan.className = 'level-num';
    numSpan.textContent = lvl.isBoss ? `Level ${lvl.num} · Boss` : `Level ${lvl.num}`;

    const nameSpan = document.createElement('span');
    nameSpan.className = 'level-name';
    nameSpan.textContent = lvl.name;

    const metaSpan = document.createElement('span');
    metaSpan.className = 'level-meta tabular';

    if (best && best.accuracy >= REQUIRED_ACCURACY) {
      metaSpan.classList.add('is-cleared');
      metaSpan.textContent = `Rekord: ${best.score} · ${best.accuracy} %`;
    } else if (best) {
      metaSpan.textContent = `Best: ${best.score} · ${best.accuracy} %`;
    } else {
      metaSpan.textContent = lvl.shortDesc;
    }

    card.appendChild(numSpan);
    card.appendChild(nameSpan);
    card.appendChild(metaSpan);

    card.addEventListener('click', () => {
      audio.ensureContext();
      game.selectedLevel = lvl.num;
      renderMenu();
    });

    levelGridEl.appendChild(card);
  }

  updateLevelPreview();
}

function updateLevelPreview() {
  const cfg = getLevelConfig(game.selectedLevel);
  const mode = game.selectedMode;
  previewTitleEl.textContent = cfg.isBoss
    ? `Level ${cfg.num}: ${cfg.name} (Finale)`
    : `Level ${cfg.num}: ${cfg.name}`;
  const modeHint =
    mode === 'adult'
      ? 'Erwachsener (Groß-/Kleinschreibung genau)'
      : 'Kind (Groß/Klein egal)';
  previewDescEl.textContent = `${cfg.hintText} · ${modeHint}`;
  homerowHintEl.classList.toggle('hidden', !cfg.showHomeRow);
  btnStart.textContent = cfg.isBoss
    ? 'Endgegner herausfordern'
    : `Level ${cfg.num} starten`;
}

function renderLeaderboard() {
  const playersByScore = getSortedPlayers('score');
  const displayPlayers = getSortedPlayers(game.leaderboardSort);
  const activePlayer = getActivePlayer();

  if (activePlayer) {
    const activeKey = getPlayerKey(activePlayer.name);
    const rank =
      playersByScore.findIndex((p) => getPlayerKey(p.name) === activeKey) + 1;
    lbOwnTotalEl.textContent = `${activePlayer.name}: ${activePlayer.totalScore} Punkte`;
    lbOwnRankEl.textContent = `Platz ${rank} von ${playersByScore.length}`;
  } else {
    lbOwnTotalEl.textContent = 'Noch kein Spieler gewählt';
    lbOwnRankEl.textContent = '–';
  }

  btnSortName.classList.toggle('is-active', game.leaderboardSort === 'name');
  btnSortScore.classList.toggle('is-active', game.leaderboardSort === 'score');

  lbListEl.innerHTML = '';

  if (displayPlayers.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'lb-empty';
    empty.textContent =
      'Noch keine Spieler eingetragen. Gib auf der Startseite deinen Namen ein und spiele los!';
    lbListEl.appendChild(empty);
    return;
  }

  displayPlayers.forEach((player) => {
    const pKey = getPlayerKey(player.name);
    const isOwn = activePlayer && pKey === getPlayerKey(activePlayer.name);
    const rank =
      playersByScore.findIndex((p) => getPlayerKey(p.name) === pKey) + 1;

    const row = document.createElement('div');
    row.className = 'lb-row';
    if (isOwn) row.classList.add('is-own');

    const left = document.createElement('div');
    left.className = 'lb-row-left';

    const nameEl = document.createElement('span');
    nameEl.className = 'lb-player-name';
    nameEl.textContent = isOwn ? `${player.name} (Aktiv)` : player.name;

    const dateEl = document.createElement('span');
    dateEl.className = 'lb-player-date tabular';
    dateEl.textContent = `Zuletzt gespielt am ${player.lastDate}`;

    left.appendChild(nameEl);
    left.appendChild(dateEl);

    const side = document.createElement('div');
    side.className = 'lb-row-side';

    const right = document.createElement('div');
    right.className = 'lb-row-right';

    const scoreEl = document.createElement('strong');
    scoreEl.className = 'lb-total-score tabular';
    scoreEl.textContent = `${player.totalScore} Punkte`;

    const levelEl = document.createElement('span');
    levelEl.className = 'lb-level-info tabular';
    levelEl.textContent = `Platz ${rank} · ${getModeLabel(player.mode)} · Level ${player.unlockedLevel}`;

    right.appendChild(scoreEl);
    right.appendChild(levelEl);

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'lb-delete-btn';
    deleteBtn.setAttribute('aria-label', `Profil ${player.name} löschen`);
    deleteBtn.setAttribute('title', `Profil ${player.name} löschen`);
    deleteBtn.appendChild(createTrashIconSvg());
    deleteBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      audio.ensureContext();
      openDeleteConfirm(player);
    });

    side.appendChild(right);
    side.appendChild(deleteBtn);

    row.appendChild(left);
    row.appendChild(side);
    attachLongPressDelete(row, player, '.lb-delete-btn');
    lbListEl.appendChild(row);
  });
}

function openLeaderboard(fromScreen) {
  game.leaderboardReturnTo = fromScreen;
  menuScreen.classList.add('hidden');
  endScreen.classList.add('hidden');
  leaderboardScreen.classList.remove('hidden');
  renderLeaderboard();
}

function closeLeaderboard() {
  leaderboardScreen.classList.add('hidden');
  if (game.leaderboardReturnTo === 'ENDED') {
    endScreen.classList.remove('hidden');
  } else {
    menuScreen.classList.remove('hidden');
    renderMenu();
  }
}

function updateSoundButtons() {
  const label = audio.enabled ? 'Ton: An' : 'Ton: Aus';
  btnSound.textContent = label;
  btnMenuSound.textContent = label;
  btnSound.setAttribute('aria-pressed', String(!audio.enabled));
}

function getCurrentAccuracy() {
  if (game.totalKeys === 0) return 100;
  return Math.round((game.correctKeys / game.totalKeys) * 100);
}

function updateHud() {
  const cfg = getLevelConfig(game.selectedLevel);
  const acc = getCurrentAccuracy();
  const activePlayer = getActivePlayer();

  hudPlayerEl.textContent = activePlayer
    ? `${activePlayer.name} (${getModeLabel(activePlayer.mode, true)})`
    : 'Spieler 1';
  hudLevelEl.textContent = cfg.isBoss ? `Level ${cfg.num} · Endgegner` : `Level ${cfg.num}`;
  hudWaveEl.textContent = cfg.isBoss
    ? `Boss-HP ${Math.max(0, cfg.totalTargets - game.defeatedCount)} / ${cfg.totalTargets}`
    : `${game.defeatedCount} / ${cfg.totalTargets}`;
  hudAccuracyEl.textContent = `${acc} %`;
  hudAccuracyEl.classList.toggle('is-below-target', acc < REQUIRED_ACCURACY);

  hudShieldsCountEl.textContent = String(game.shields);
  hudShieldsEl.classList.toggle('is-low', game.shields <= 2);
  hudScoreEl.textContent = String(game.score);

  if (game.combo >= 2) {
    hudComboEl.textContent = `Serie ${game.combo}×`;
    hudComboEl.classList.remove('hidden');
  } else {
    hudComboEl.classList.add('hidden');
  }
}

function createMeteorVertices(radius) {
  const points = 9;
  const verts = [];
  for (let i = 0; i < points; i++) {
    const angle = (i / points) * Math.PI * 2;
    const r = radius * (0.78 + Math.random() * 0.34);
    verts.push({
      x: Math.cos(angle) * r,
      y: Math.sin(angle) * r,
    });
  }
  return verts;
}

function formatLetterForMode(ch, mode) {
  if (ch === 'ß' || ch === 'ẞ') return 'ß';
  if (mode === 'adult') {
    return Math.random() < 0.62 ? ch.toLocaleLowerCase('de-DE') : ch;
  }
  return ch;
}

function shuffleArray(items) {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function drawNextQueuedWord(cfg, avoidActiveFirstChar = true) {
  if (!game.wordQueue || game.wordQueue.length === 0) {
    game.wordQueue = shuffleArray(cfg.pool);
  }

  if (avoidActiveFirstChar && game.enemies.length > 0) {
    const mode = getActiveMode();
    const activeFirstChars = new Set(
      game.enemies.map((e) =>
        mode === 'adult' ? e.text[0] : normalizeGermanChar(e.text[0])
      )
    );
    for (let i = game.wordQueue.length - 1; i >= 0; i--) {
      const candidate = game.wordQueue[i];
      const first = candidate[0];
      const clashes =
        mode === 'adult'
          ? activeFirstChars.has(first)
          : activeFirstChars.has(normalizeGermanChar(first));
      if (!clashes) {
        game.wordQueue.splice(i, 1);
        return candidate;
      }
    }
  }

  return game.wordQueue.pop();
}

function pickNextText(cfg) {
  const mode = getActiveMode();
  const isWordLevel = cfg.num >= 6;
  if (isWordLevel) {
    return drawNextQueuedWord(cfg, true);
  }

  const activeFirstChars = new Set(
    game.enemies.map((e) =>
      mode === 'adult' ? e.text[0] : normalizeGermanChar(e.text[0])
    )
  );
  const candidates = cfg.pool.filter((item) => {
    const first = item[0];
    if (mode === 'adult') {
      return (
        !activeFirstChars.has(first) ||
        !activeFirstChars.has(first.toLocaleLowerCase('de-DE'))
      );
    }
    return !activeFirstChars.has(normalizeGermanChar(first));
  });
  const source = candidates.length > 0 ? candidates : cfg.pool;
  const picked = source[Math.floor(Math.random() * source.length)];
  return formatLetterForMode(picked, mode);
}

function spawnEnemy() {
  const cfg = getLevelConfig(game.selectedLevel);
  if (cfg.isBoss) return;
  if (game.spawnedCount >= cfg.totalTargets) return;
  if (game.enemies.length >= cfg.maxOnScreen) return;

  const text = pickNextText(cfg);
  const isShip = Math.random() < 0.45;
  const charW = game.width < 520 ? 13 : 16;
  const plateWidth = Math.max(54, text.length * charW + 24);
  const halfMargin = Math.max(44, plateWidth / 2 + 12);
  const marginX = Math.min(halfMargin, Math.max(44, game.width / 2 - 20));
  const usableWidth = Math.max(24, game.width - marginX * 2);
  const metrics = getPlayfieldMetrics();
  const topCheckY = metrics.hudHeight + 170;

  let spawnX = marginX + Math.random() * usableWidth;
  let bestDist = -1;
  for (let attempt = 0; attempt < 12; attempt++) {
    const candidate = marginX + Math.random() * usableWidth;
    const topEnemies = game.enemies.filter((other) => other.y < topCheckY);
    const minDist =
      topEnemies.length === 0
        ? Infinity
        : Math.min(...topEnemies.map((other) => Math.abs(other.x - candidate)));
    if (minDist >= plateWidth + 24) {
      spawnX = candidate;
      break;
    }
    if (minDist > bestDist) {
      bestDist = minDist;
      spawnX = candidate;
    }
  }

  const lengthFactor =
    text.length > 1 ? Math.max(0.74, 1.05 - text.length * 0.03) : 1;
  const shipSpeedBoost = isShip ? 1.2 : 1;
  const speed =
    (cfg.baseSpeed + Math.random() * cfg.speedVariance) *
    lengthFactor *
    shipSpeedBoost;
  const radius = isShip ? 22 : 24;
  const spawnBehindHud = game.enemies.length >= 2;
  const spawnY = spawnBehindHud ? -36 : Math.max(12, metrics.hudHeight - 10);

  game.enemies.push({
    id: game.nextEnemyId++,
    text,
    typedIndex: 0,
    kind: isShip ? 'ship' : 'meteor',
    x: spawnX,
    y: spawnY,
    speed,
    radius,
    rotation: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * (isShip ? 0 : 1.1),
    verts: isShip ? null : createMeteorVertices(radius),
    hitFlash: 0,
    errorShake: 0,
    spawnAlpha: spawnBehindHud ? 1 : 0.12,
  });

  game.spawnedCount += 1;
}

function initBoss() {
  const cfg = getLevelConfig(MAX_LEVEL);
  const firstWord = drawNextQueuedWord(cfg, false);
  const metrics = getPlayfieldMetrics();
  game.boss = {
    x: game.width / 2,
    y: -90,
    targetY: Math.max(132, metrics.hudHeight + 76),
    dir: 1,
    hp: cfg.totalTargets,
    maxHp: cfg.totalTargets,
    wordIndex: 0,
    hitFlash: 0,
    waitingDrones: false,
  };

  game.enemies = [
    {
      id: game.nextEnemyId++,
      text: firstWord,
      typedIndex: 0,
      kind: 'boss',
      x: game.boss.x,
      y: game.boss.y,
      speed: 0,
      radius: 56,
      rotation: 0,
      rotSpeed: 0,
      verts: null,
      hitFlash: 0,
      errorShake: 0,
    },
  ];
}

function spawnBossDrones() {
  const cfg = getLevelConfig(MAX_LEVEL);
  const mode = getActiveMode();
  const minCount = game.boss && game.boss.hp <= 4 ? 4 : 3;
  const count = minCount + Math.floor(Math.random() * (5 - minCount + 1));
  const used = new Set();
  const halfSpread = Math.min(game.width * 0.36, 210);

  for (let i = 0; i < count; i++) {
    let raw = cfg.dronePool[Math.floor(Math.random() * cfg.dronePool.length)];
    let letter = formatLetterForMode(raw, mode);
    while (used.has(normalizeGermanChar(letter))) {
      raw = cfg.dronePool[Math.floor(Math.random() * cfg.dronePool.length)];
      letter = formatLetterForMode(raw, mode);
    }
    used.add(normalizeGermanChar(letter));

    const t = count === 1 ? 0 : (i / (count - 1)) * 2 - 1;
    const offsetX = t * halfSpread;
    const arcY = Math.abs(t) * 18;
    game.enemies.push({
      id: game.nextEnemyId++,
      text: letter,
      typedIndex: 0,
      kind: 'drone',
      x: Math.min(game.width - 52, Math.max(52, game.boss.x + offsetX)),
      y: game.boss.y + 38 + arcY,
      speed: cfg.baseSpeed * 0.92 + (i % 3) * 6,
      radius: 20,
      rotation: 0,
      rotSpeed: 0,
      verts: null,
      hitFlash: 0,
      errorShake: 0,
    });
  }
}

function spawnNextBossWord() {
  if (!game.boss) return;
  const cfg = getLevelConfig(MAX_LEVEL);
  const nextWord = drawNextQueuedWord(cfg, false);
  game.boss.waitingDrones = false;

  game.enemies.push({
    id: game.nextEnemyId++,
    text: nextWord,
    typedIndex: 0,
    kind: 'boss',
    x: game.boss.x,
    y: game.boss.y,
    speed: 0,
    radius: 56,
    rotation: 0,
    rotSpeed: 0,
    verts: null,
    hitFlash: 0,
    errorShake: 0,
  });
}

function createParticles(x, y, count, palette) {
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 50 + Math.random() * 230;
    game.particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: 2.2 + Math.random() * 4,
      life: 0,
      maxLife: 0.35 + Math.random() * 0.4,
      color: palette[Math.floor(Math.random() * palette.length)],
    });
  }
}

function spawnCelebrationFirework() {
  const x = game.width * (0.18 + Math.random() * 0.64);
  const y = game.height * (0.16 + Math.random() * 0.38);
  createParticles(x, y, 32, EXPLOSION_COLORS);
  game.shockwaves.push({
    x,
    y,
    radius: 10,
    maxRadius: 84,
    life: 0,
    maxLife: 0.45,
    color: EXPLOSION_COLORS[Math.floor(Math.random() * EXPLOSION_COLORS.length)],
  });
}

function addPopup(x, y, text, color) {
  game.popups.push({
    x,
    y,
    text,
    color,
    life: 0,
    maxLife: 0.78,
  });
}

function triggerShake(amount) {
  if (prefersReducedMotion.matches) return;
  game.shakeIntensity = Math.min(16, Math.max(game.shakeIntensity, amount));
}

function getPlayfieldMetrics() {
  const hudHeight =
    hudEl && !hudEl.classList.contains('hidden') ? hudEl.offsetHeight : 0;
  const compactHeight = game.height < 560;
  const shipOffsetFromBottom = compactHeight ? 38 : 54;
  const shipY = Math.max(
    hudHeight + 110,
    game.height - shipOffsetFromBottom
  );
  const shieldLineY = shipY - 32;
  const playHeight = Math.max(140, shieldLineY - (hudHeight + 20));
  const speedScale =
    isTouchDevice() || compactHeight
      ? Math.min(1, Math.max(0.45, playHeight / 600)) * 0.85
      : 1;
  return {
    hudHeight,
    shipY,
    shieldLineY,
    speedScale,
  };
}

function getShipPosition() {
  const metrics = getPlayfieldMetrics();
  return {
    x: game.width / 2,
    y: metrics.shipY,
  };
}

let lastMobileInputValue = '';
let lastMobileBlurAt = 0;

function updateKeyboardUIState() {
  const inputFocused =
    mobileTextInput && document.activeElement === mobileTextInput;

  if (btnKeyboard) {
    btnKeyboard.classList.toggle('is-active', Boolean(inputFocused));
    btnKeyboard.setAttribute('aria-pressed', String(Boolean(inputFocused)));
  }

  if (btnTapKeyboard) {
    const showHint =
      game.state === 'PLAYING' && isTouchDevice() && !inputFocused;
    btnTapKeyboard.classList.toggle('hidden', !showHint);
  }
}

function focusMobileInput() {
  if (!mobileTextInput) return;
  mobileTextInput.value = '';
  lastMobileInputValue = '';
  mobileTextInput.focus({ preventScroll: true });
  window.scrollTo(0, 0);
  updateKeyboardUIState();
}

function blurMobileInput() {
  if (!mobileTextInput) return;
  mobileTextInput.value = '';
  lastMobileInputValue = '';
  if (document.activeElement === mobileTextInput) {
    mobileTextInput.blur();
  }
  updateKeyboardUIState();
}

function startGame() {
  audio.ensureContext();

  // Falls ein neuer Name eingetippt wurde, Spieler direkt mit gewähltem Modus anlegen
  const typedName = normalizePlayerName(startNameInput.value);
  let activePlayer = getActivePlayer();
  if (typedName && (!activePlayer || getPlayerKey(typedName) !== getPlayerKey(activePlayer.name))) {
    activePlayer = activatePlayer(typedName, true, game.selectedMode);
  }
  if (!activePlayer) {
    activePlayer = activatePlayer('Spieler 1', true, game.selectedMode);
  }

  const cfg = getLevelConfig(game.selectedLevel);

  game.state = 'PLAYING';
  game.enemies = [];
  game.lasers = [];
  game.particles = [];
  game.shockwaves = [];
  game.popups = [];
  game.lockedEnemyId = null;
  game.boss = null;
  game.pendingEndResult = null;

  game.score = 0;
  game.shields = game.maxShields;
  game.combo = 0;
  game.bestCombo = 0;
  game.correctKeys = 0;
  game.totalKeys = 0;
  game.defeatedCount = 0;
  game.spawnedCount = 0;
  game.spawnTimerMs = 0;
  game.activePlayMs = 0;
  game.wordQueue = cfg.num >= 6 ? shuffleArray(cfg.pool) : [];

  game.shipAngle = -Math.PI / 2;
  game.shipTargetAngle = -Math.PI / 2;
  game.shipRecoil = 0;
  game.shipErrorFlash = 0;
  game.shieldFlash = 0;
  game.shakeIntensity = 0;

  menuScreen.classList.add('hidden');
  pauseScreen.classList.add('hidden');
  endScreen.classList.add('hidden');
  leaderboardScreen.classList.add('hidden');
  celebrationBanner.classList.add('hidden');
  hudEl.classList.remove('hidden');

  if (isTouchDevice()) {
    focusMobileInput();
  } else if (document.activeElement instanceof HTMLElement) {
    document.activeElement.blur();
  }

  if (cfg.isBoss) {
    initBoss();
  } else {
    spawnEnemy();
  }

  updateKeyboardUIState();
  updateHud();
}

function pauseGame() {
  if (game.state !== 'PLAYING') return;
  game.state = 'PAUSED';
  blurMobileInput();
  pauseScreen.classList.remove('hidden');
  updateKeyboardUIState();
}

function resumeGame() {
  if (game.state !== 'PAUSED') return;
  game.state = 'PLAYING';
  pauseScreen.classList.add('hidden');
  if (isTouchDevice()) {
    focusMobileInput();
  } else if (document.activeElement instanceof HTMLElement) {
    document.activeElement.blur();
  }
  updateKeyboardUIState();
}

function backToMenu() {
  game.state = 'MENU';
  game.enemies = [];
  game.lasers = [];
  game.particles = [];
  game.shockwaves = [];
  game.popups = [];
  game.lockedEnemyId = null;
  game.boss = null;

  blurMobileInput();
  hudEl.classList.add('hidden');
  pauseScreen.classList.add('hidden');
  endScreen.classList.add('hidden');
  leaderboardScreen.classList.add('hidden');
  celebrationBanner.classList.add('hidden');
  updateKeyboardUIState();
  menuScreen.classList.remove('hidden');
  renderMenu();
}

function finishRound(won) {
  const cfg = getLevelConfig(game.selectedLevel);
  const minutes = Math.max(game.activePlayMs, 1000) / 60000;
  const cpm = Math.round(game.correctKeys / minutes);
  const accuracy = getCurrentAccuracy();
  const passedLevel = won && accuracy >= REQUIRED_ACCURACY;

  const activePlayer = getActivePlayer() || ensurePlayerProfile('Spieler 1');
  const saveSummary = recordPlayerRoundResult(
    activePlayer,
    cfg.num,
    game.score,
    accuracy,
    won
  );

  game.pendingEndResult = {
    won,
    passedLevel,
    unlockedNext: saveSummary.unlockedNext,
    playerName: activePlayer.name,
    totalScore: saveSummary.totalScore,
    savedDate: saveSummary.date,
    unlockedLevel: activePlayer.unlockedLevel,
    levelNum: cfg.num,
    levelName: cfg.name,
    isBoss: cfg.isBoss,
    score: game.score,
    accuracy,
    cpm,
    bestCombo: game.bestCombo,
  };

  blurMobileInput();
  hudEl.classList.add('hidden');
  pauseScreen.classList.add('hidden');
  updateKeyboardUIState();

  if (passedLevel) {
    game.state = 'CELEBRATING';
    game.celebrateTimer = 1.95;
    game.fireworkTimer = 0.05;
    audio.playLevelUp();

    if (cfg.isBoss) {
      celebrationKickerEl.textContent = `Super, ${activePlayer.name}! Level ${cfg.num} geschafft!`;
      celebrationTitleEl.textContent = 'Endgegner besiegt!';
      celebrationSubEl.textContent =
        'Unglaublich! Du hast die ganze Galaxie gerettet!';
    } else if (saveSummary.unlockedNext) {
      celebrationKickerEl.textContent = `Level ${cfg.num} mit ${accuracy} % geschafft!`;
      celebrationTitleEl.textContent = 'Glückwunsch! Neues Level!';
      celebrationSubEl.textContent = `${activePlayer.name}, Level ${cfg.num + 1} ist jetzt freigeschaltet!`;
    } else {
      celebrationKickerEl.textContent = `Level ${cfg.num} gemeistert!`;
      celebrationTitleEl.textContent = 'Glückwunsch! Super geflogen!';
      celebrationSubEl.textContent = `${accuracy} % Trefferquote – richtig stark!`;
    }

    celebrationBanner.classList.remove('hidden');
  } else {
    audio.playGameOver();
    showEndScreen();
  }
}

function showEndScreen() {
  const res = game.pendingEndResult;
  if (!res) return;

  game.state = 'ENDED';
  celebrationBanner.classList.add('hidden');
  endScreen.classList.remove('hidden');

  if (res.passedLevel) {
    endKickerEl.textContent = `Level ${res.levelNum} · Geschafft!`;
    endTitleEl.textContent = res.isBoss
      ? 'Du bist Champion der Galaxie!'
      : 'Glückwunsch! Level geschafft!';
    endSubtitleEl.textContent = res.unlockedNext
      ? `Du hast ${res.accuracy} % erreicht und Level ${res.levelNum + 1} freigeschaltet!`
      : `Starkes Ergebnis mit ${res.accuracy} % Trefferquote!`;
  } else if (res.won) {
    endKickerEl.textContent = `Level ${res.levelNum} · Knapp verpasst`;
    endTitleEl.textContent = 'Fast geschafft!';
    endSubtitleEl.textContent = `Für das nächste Level brauchst du mindestens ${REQUIRED_ACCURACY} % Trefferquote. Du hattest ${res.accuracy} %.`;
  } else {
    endKickerEl.textContent = `Level ${res.levelNum} · Schilde leer`;
    endTitleEl.textContent = 'Schilde aufgebraucht';
    endSubtitleEl.textContent =
      'Guter Flug! Versuche es gleich nochmal mit ruhigem Tippen.';
  }

  statScoreEl.textContent = String(res.score);
  statAccuracyEl.textContent = `${res.accuracy} %`;
  statSpeedEl.textContent = `${res.cpm} Z/Min`;
  statComboEl.textContent = `${res.bestCombo}×`;

  if (res.passedLevel && res.levelNum < MAX_LEVEL) {
    endUnlockNoteEl.textContent = res.unlockedNext
      ? `Neues Level für ${res.playerName} freigeschaltet: Level ${res.levelNum + 1}`
      : `Level ${res.levelNum + 1} steht für ${res.playerName} bereit!`;
    endUnlockNoteEl.classList.remove('hidden', 'is-locked');
  } else if (!res.passedLevel && res.levelNum < MAX_LEVEL) {
    endUnlockNoteEl.textContent = `Ziel zum Weiterkommen: mindestens ${REQUIRED_ACCURACY} % Trefferquote`;
    endUnlockNoteEl.classList.remove('hidden');
    endUnlockNoteEl.classList.add('is-locked');
  } else if (res.passedLevel && res.isBoss) {
    endUnlockNoteEl.textContent = `${res.playerName} hat alle ${MAX_LEVEL} Level gemeistert!`;
    endUnlockNoteEl.classList.remove('hidden', 'is-locked');
  } else {
    endUnlockNoteEl.classList.add('hidden');
  }

  autoSavedTitleEl.textContent = `Automatisch gespeichert für ${res.playerName}`;
  autoSavedDetailEl.textContent = `Gesamthighscore: ${res.totalScore} Punkte · Gespeichert am ${res.savedDate}`;

  const canGoNext = res.levelNum < MAX_LEVEL && res.unlockedLevel > res.levelNum;
  btnNextLevel.classList.toggle('hidden', !canGoNext);
  if (canGoNext) {
    btnNextLevel.textContent = `Weiter zu Level ${res.levelNum + 1}`;
  }
}

function findMatchingEnemy(pressedKey) {
  const mode = getActiveMode();
  if (game.lockedEnemyId !== null) {
    const locked = game.enemies.find((e) => e.id === game.lockedEnemyId);
    if (locked) {
      const expected = locked.text[locked.typedIndex];
      return charsMatch(pressedKey, expected, mode) ? locked : null;
    }
    game.lockedEnemyId = null;
  }

  let best = null;
  for (const enemy of game.enemies) {
    const expected = enemy.text[enemy.typedIndex];
    if (charsMatch(pressedKey, expected, mode)) {
      if (!best || enemy.y > best.y) {
        best = enemy;
      }
    }
  }
  return best;
}

function fireLaserAt(enemy) {
  const ship = getShipPosition();
  const dx = enemy.x - ship.x;
  const dy = enemy.y - ship.y;
  const angle = Math.atan2(dy, dx);

  game.shipTargetAngle = angle;
  game.shipAngle = angle;
  game.shipRecoil = 7;

  const muzzleX = ship.x + Math.cos(angle) * 24;
  const muzzleY = ship.y + Math.sin(angle) * 24;

  game.lasers.push({
    x1: muzzleX,
    y1: muzzleY,
    x2: enemy.x,
    y2: enemy.y,
    life: 0,
    maxLife: 0.14,
  });

  audio.playLaser();
}

function handleTypingKey(key) {
  if (!key) return false;

  game.totalKeys += 1;
  const target = findMatchingEnemy(key);

  if (!target) {
    game.combo = 0;
    game.shipErrorFlash = 0.2;
    audio.playError();

    if (game.lockedEnemyId !== null) {
      const locked = game.enemies.find((e) => e.id === game.lockedEnemyId);
      if (locked) {
        locked.errorShake = 0.22;
      }
    }

    updateHud();
    return false;
  }

  game.correctKeys += 1;
  game.combo += 1;
  if (game.combo > game.bestCombo) {
    game.bestCombo = game.combo;
  }

  target.typedIndex += 1;
  target.hitFlash = 0.14;
  if (target.kind === 'boss' && game.boss) {
    game.boss.hitFlash = 0.16;
  }
  fireLaserAt(target);

  const multiplier = 1 + Math.min(2, Math.floor(game.combo / 5) * 0.5);
  const letterPoints = Math.round(10 * multiplier);
  game.score += letterPoints;

  if (target.typedIndex >= target.text.length) {
    const clearBonus = target.kind === 'boss' ? 100 : target.text.length > 1 ? 25 : 10;
    game.score += clearBonus;
    game.lockedEnemyId = null;

    if (target.kind === 'boss' && game.boss) {
      game.boss.hp -= 1;
      game.defeatedCount += 1;
      game.enemies = game.enemies.filter((e) => e.id !== target.id);

      const isFinalBlow = game.boss.hp <= 0;
      createParticles(target.x, target.y, isFinalBlow ? 58 : 30, EXPLOSION_COLORS);
      game.shockwaves.push({
        x: target.x,
        y: target.y,
        radius: 14,
        maxRadius: isFinalBlow ? 140 : 78,
        life: 0,
        maxLife: isFinalBlow ? 0.55 : 0.36,
        color: '#f472b6',
      });
      addPopup(target.x, target.y - 24, `+${letterPoints + clearBonus}`, '#fbbf24');
      triggerShake(isFinalBlow ? 15 : 10);
      audio.playExplosion(isFinalBlow);

      if (isFinalBlow) {
        game.boss = null;
        updateHud();
        finishRound(true);
        return true;
      }

      game.boss.waitingDrones = true;
      spawnBossDrones();
    } else if (target.kind === 'drone') {
      createParticles(target.x, target.y, 20, EXPLOSION_COLORS);
      game.shockwaves.push({
        x: target.x,
        y: target.y,
        radius: 8,
        maxRadius: 48,
        life: 0,
        maxLife: 0.28,
        color: '#38bdf8',
      });
      addPopup(target.x, target.y - 14, `+${letterPoints + clearBonus}`, '#fbbf24');
      triggerShake(5);
      audio.playExplosion(false);
      game.enemies = game.enemies.filter((e) => e.id !== target.id);

      if (game.boss && game.boss.waitingDrones && game.enemies.length === 0) {
        spawnNextBossWord();
      }
    } else {
      game.defeatedCount += 1;
      createParticles(target.x, target.y, 26, EXPLOSION_COLORS);
      game.shockwaves.push({
        x: target.x,
        y: target.y,
        radius: 8,
        maxRadius: 56,
        life: 0,
        maxLife: 0.32,
        color: target.kind === 'ship' ? '#38bdf8' : '#fbbf24',
      });
      addPopup(target.x, target.y - 14, `+${letterPoints + clearBonus}`, '#fbbf24');
      triggerShake(target.text.length > 1 ? 9 : 6);
      audio.playExplosion(false);
      game.enemies = game.enemies.filter((e) => e.id !== target.id);

      const cfg = getLevelConfig(game.selectedLevel);
      if (game.defeatedCount >= cfg.totalTargets) {
        updateHud();
        finishRound(true);
        return true;
      }
    }
  } else {
    game.lockedEnemyId = target.id;
    createParticles(target.x, target.y, 8, ['#34d399', '#38bdf8', '#fbbf24']);
    triggerShake(2.5);
    audio.playLetterHit();

    // Bei Wörtern direkt beim ersten Treffer sicherstellen, dass mindestens 2 Gegner aktiv sind
    const cfg = getLevelConfig(game.selectedLevel);
    if (
      !cfg.isBoss &&
      target.typedIndex === 1 &&
      target.text.length > 1 &&
      game.enemies.length < 2 &&
      game.spawnedCount < cfg.totalTargets
    ) {
      spawnEnemy();
      game.spawnTimerMs = 0;
    }
  }

  updateHud();
  return true;
}

// Tastatur-Listener: IMMER event.key verwenden (QWERTZ-sicher!)
window.addEventListener('keydown', (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey) {
    return;
  }

  if (event.key === 'Escape') {
    if (deleteConfirmScreen && !deleteConfirmScreen.classList.contains('hidden')) {
      event.preventDefault();
      closeDeleteConfirm(true);
    } else if (game.state === 'PLAYING') {
      event.preventDefault();
      pauseGame();
    } else if (game.state === 'PAUSED') {
      event.preventDefault();
      resumeGame();
    } else if (!leaderboardScreen.classList.contains('hidden')) {
      event.preventDefault();
      closeLeaderboard();
    }
    return;
  }

  if (event.target === mobileTextInput) {
    if (event.key === 'Enter') {
      event.preventDefault();
    }
    return;
  }

  if (game.state !== 'PLAYING') return;

  if (event.key === 'Dead' || event.key.length !== 1) {
    return;
  }

  event.preventDefault();
  handleTypingKey(event.key);
});

if (mobileTextInput) {
  mobileTextInput.addEventListener('input', (event) => {
    if (game.state !== 'PLAYING') {
      mobileTextInput.value = '';
      lastMobileInputValue = '';
      return;
    }

    audio.ensureContext();
    const current = mobileTextInput.value;
    const isDelete =
      typeof event.inputType === 'string' &&
      event.inputType.startsWith('delete');

    if (!isDelete && current.length > 0) {
      for (const ch of current) {
        if (ch === '\n' || ch === '\r' || ch === ' ') continue;
        handleTypingKey(ch);
      }
    }

    // Eingabefeld nach jedem Zeichen sofort leeren, damit Gboard keine Wörter zusammensetzt oder vorschlägt
    mobileTextInput.value = '';
    lastMobileInputValue = '';
    if (typeof mobileTextInput.setSelectionRange === 'function') {
      try {
        mobileTextInput.setSelectionRange(0, 0);
      } catch {
        // Ignorieren
      }
    }
  });

  mobileTextInput.addEventListener('compositionend', () => {
    mobileTextInput.value = '';
    lastMobileInputValue = '';
  });

  mobileTextInput.addEventListener('focus', updateKeyboardUIState);
  mobileTextInput.addEventListener('blur', () => {
    lastMobileBlurAt = performance.now();
    updateKeyboardUIState();
  });
}

// UI-Events
modeKidBtn.addEventListener('click', () => {
  setModeSwitch('kid');
  updateLevelPreview();
});

modeAdultBtn.addEventListener('click', () => {
  setModeSwitch('adult');
  updateLevelPreview();
});

playerSelectForm.addEventListener('submit', (event) => {
  event.preventDefault();
  audio.ensureContext();
  const cleanName = normalizePlayerName(startNameInput.value);
  if (!cleanName) {
    startNameInput.focus();
    return;
  }
  game.savedPlayersEditMode = false;
  activatePlayer(cleanName, false, game.selectedMode);
});

if (btnManagePlayers) {
  btnManagePlayers.addEventListener('click', () => {
    audio.ensureContext();
    game.savedPlayersEditMode = !game.savedPlayersEditMode;
    renderSavedPlayers();
  });
}

if (btnDeleteCancel) {
  btnDeleteCancel.addEventListener('click', () => closeDeleteConfirm(true));
}

if (btnDeleteConfirm) {
  btnDeleteConfirm.addEventListener('click', () => {
    const keyToDelete = game.pendingDeletePlayerKey;
    closeDeleteConfirm(false);
    if (keyToDelete) {
      deletePlayerProfile(keyToDelete);
    }
  });
}

if (deleteConfirmScreen) {
  deleteConfirmScreen.addEventListener('click', (event) => {
    if (event.target === deleteConfirmScreen) {
      closeDeleteConfirm(true);
    }
  });
}

btnStart.addEventListener('click', () => {
  game.savedPlayersEditMode = false;
  startGame();
});
btnRetry.addEventListener('click', startGame);
btnNextLevel.addEventListener('click', () => {
  const player = getActivePlayer();
  if (player && game.selectedLevel < MAX_LEVEL && player.unlockedLevel > game.selectedLevel) {
    game.selectedLevel += 1;
  }
  startGame();
});

btnBackMenu.addEventListener('click', backToMenu);
btnQuit.addEventListener('click', backToMenu);
btnPause.addEventListener('click', () => {
  btnPause.blur();
  pauseGame();
});
btnResume.addEventListener('click', resumeGame);

btnLeaderboard.addEventListener('click', () => openLeaderboard('MENU'));
btnEndLeaderboard.addEventListener('click', () => openLeaderboard('ENDED'));
btnLbClose.addEventListener('click', closeLeaderboard);
btnLbBack.addEventListener('click', closeLeaderboard);

btnSortName.addEventListener('click', () => {
  game.leaderboardSort = 'name';
  renderLeaderboard();
});

btnSortScore.addEventListener('click', () => {
  game.leaderboardSort = 'score';
  renderLeaderboard();
});

function handleToggleSound(buttonEl) {
  audio.toggle();
  updateSoundButtons();
  buttonEl.blur();
  if (game.state === 'PLAYING' && isTouchDevice()) {
    focusMobileInput();
  }
}

btnSound.addEventListener('click', () => handleToggleSound(btnSound));
btnMenuSound.addEventListener('click', () => handleToggleSound(btnMenuSound));

btnKeyboard.addEventListener('click', () => {
  audio.ensureContext();
  if (game.state !== 'PLAYING') return;
  const wasFocused =
    mobileTextInput &&
    (document.activeElement === mobileTextInput ||
      performance.now() - lastMobileBlurAt < 250);
  if (wasFocused) {
    blurMobileInput();
    btnKeyboard.blur();
  } else {
    focusMobileInput();
  }
});

if (btnTapKeyboard) {
  btnTapKeyboard.addEventListener('click', () => {
    audio.ensureContext();
    if (game.state === 'PLAYING') {
      focusMobileInput();
    }
  });
}

canvas.addEventListener('click', () => {
  if (game.state !== 'PLAYING') return;
  audio.ensureContext();
  if (isTouchDevice()) {
    focusMobileInput();
  }
});

window.addEventListener('resize', resizeCanvas);
window.addEventListener('orientationchange', resizeCanvas);
if (window.visualViewport) {
  window.visualViewport.addEventListener('resize', resizeCanvas);
  window.visualViewport.addEventListener('scroll', () => {
    window.scrollTo(0, 0);
    resizeCanvas();
  });
}

// Update-Schleife
function updateEffects(dt) {
  game.lasers = game.lasers.filter((l) => {
    l.life += dt;
    return l.life < l.maxLife;
  });

  game.particles = game.particles.filter((p) => {
    p.life += dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vx *= 0.96;
    p.vy *= 0.96;
    return p.life < p.maxLife;
  });

  game.shockwaves = game.shockwaves.filter((s) => {
    s.life += dt;
    return s.life < s.maxLife;
  });

  game.popups = game.popups.filter((pop) => {
    pop.life += dt;
    pop.y -= 36 * dt;
    return pop.life < pop.maxLife;
  });
}

function update(dt) {
  for (const star of game.stars) {
    star.y += star.speed * dt;
    if (star.y > game.height + 4) {
      star.y = -4;
      star.x = Math.random() * game.width;
    }
  }

  if (game.state === 'CELEBRATING') {
    game.celebrateTimer -= dt;
    game.fireworkTimer -= dt;
    game.shakeIntensity = Math.max(0, game.shakeIntensity - dt * 20);
    if (game.fireworkTimer <= 0) {
      spawnCelebrationFirework();
      game.fireworkTimer = 0.34;
    }
    updateEffects(dt);
    if (game.celebrateTimer <= 0) {
      showEndScreen();
    }
    return;
  }

  if (game.state !== 'PLAYING') return;

  game.activePlayMs += dt * 1000;
  const cfg = getLevelConfig(game.selectedLevel);

  if (!cfg.isBoss) {
    game.spawnTimerMs += dt * 1000;
    const activeCount = game.enemies.length;
    const targetInterval =
      activeCount === 0
        ? 110
        : activeCount === 1
          ? cfg.num >= 6
            ? 500
            : 360
          : Math.round(cfg.spawnIntervalMs * 1.28);

    if (game.spawnTimerMs >= targetInterval) {
      game.spawnTimerMs = 0;
      spawnEnemy();
    }
  } else if (game.boss) {
    if (game.boss.y < game.boss.targetY) {
      game.boss.y = Math.min(game.boss.targetY, game.boss.y + 140 * dt);
    } else {
      const margin = Math.min(180, game.width * 0.22);
      game.boss.x += game.boss.dir * 68 * dt;
      if (game.boss.x > game.width - margin) {
        game.boss.x = game.width - margin;
        game.boss.dir = -1;
      } else if (game.boss.x < margin) {
        game.boss.x = margin;
        game.boss.dir = 1;
      }
    }
    game.boss.hitFlash = Math.max(0, game.boss.hitFlash - dt);
  }

  game.shipRecoil = Math.max(0, game.shipRecoil - dt * 36);
  game.shipErrorFlash = Math.max(0, game.shipErrorFlash - dt);
  game.shieldFlash = Math.max(0, game.shieldFlash - dt);
  game.shakeIntensity = Math.max(0, game.shakeIntensity - dt * 28);

  if (game.lockedEnemyId !== null) {
    const locked = game.enemies.find((e) => e.id === game.lockedEnemyId);
    if (locked) {
      const ship = getShipPosition();
      game.shipTargetAngle = Math.atan2(locked.y - ship.y, locked.x - ship.x);
    }
  } else {
    game.shipTargetAngle = -Math.PI / 2;
  }

  const angleDiff = game.shipTargetAngle - game.shipAngle;
  game.shipAngle += angleDiff * Math.min(1, dt * 10);

  const metrics = getPlayfieldMetrics();
  const shieldLineY = metrics.shieldLineY;
  const surviving = [];

  for (const enemy of game.enemies) {
    if (enemy.kind === 'boss' && game.boss) {
      enemy.x = game.boss.x;
      enemy.y = game.boss.y;
    } else {
      enemy.y += enemy.speed * metrics.speedScale * dt;
    }
    enemy.rotation += enemy.rotSpeed * dt;
    enemy.hitFlash = Math.max(0, enemy.hitFlash - dt);
    enemy.errorShake = Math.max(0, enemy.errorShake - dt);
    if (typeof enemy.spawnAlpha === 'number' && enemy.spawnAlpha < 1) {
      enemy.spawnAlpha = Math.min(1, enemy.spawnAlpha + dt * 5.2);
    }

    if (enemy.kind !== 'boss' && enemy.y + enemy.radius >= shieldLineY) {
      if (game.lockedEnemyId === enemy.id) {
        game.lockedEnemyId = null;
      }
      game.shields -= 1;
      game.combo = 0;
      if (enemy.kind !== 'drone') {
        game.defeatedCount += 1;
      }
      game.shieldFlash = 0.35;

      createParticles(enemy.x, shieldLineY, 18, ['#f87171', '#fb923c', '#fde047']);
      triggerShake(11);
      audio.playShieldHit();

      if (game.shields <= 0) {
        game.shields = 0;
        game.enemies = [];
        updateHud();
        finishRound(false);
        return;
      }

      if (!cfg.isBoss && game.defeatedCount >= cfg.totalTargets) {
        game.enemies = [];
        updateHud();
        finishRound(true);
        return;
      }

      updateHud();
    } else {
      surviving.push(enemy);
    }
  }
  game.enemies = surviving;

  if (
    cfg.isBoss &&
    game.boss &&
    game.boss.waitingDrones &&
    game.enemies.length === 0
  ) {
    spawnNextBossWord();
  }

  updateEffects(dt);
}

// Zeichnen
function drawRoundedRect(c, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  c.beginPath();
  c.moveTo(x + radius, y);
  c.lineTo(x + w - radius, y);
  c.quadraticCurveTo(x + w, y, x + w, y + radius);
  c.lineTo(x + w, y + h - radius);
  c.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  c.lineTo(x + radius, y + h);
  c.quadraticCurveTo(x, y + h, x, y + h - radius);
  c.lineTo(x, y + radius);
  c.quadraticCurveTo(x, y, x + radius, y);
  c.closePath();
}

function drawStars(elapsedSec) {
  for (const star of game.stars) {
    const twinkle =
      0.72 + 0.28 * Math.sin(elapsedSec * star.twinkleSpeed + star.twinkleOffset);
    ctx.globalAlpha = star.alpha * twinkle;
    ctx.fillStyle = star.tint;
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function drawMeteor(enemy) {
  ctx.save();
  ctx.translate(enemy.x, enemy.y);
  ctx.rotate(enemy.rotation);

  ctx.beginPath();
  enemy.verts.forEach((v, idx) => {
    if (idx === 0) ctx.moveTo(v.x, v.y);
    else ctx.lineTo(v.x, v.y);
  });
  ctx.closePath();

  ctx.fillStyle = enemy.hitFlash > 0 ? '#fde68a' : '#475569';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#94a3b8';
  ctx.stroke();

  ctx.fillStyle = 'rgba(15, 23, 42, 0.45)';
  ctx.beginPath();
  ctx.arc(-6, -5, 4.5, 0, Math.PI * 2);
  ctx.arc(7, 6, 3.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawAlienShip(enemy, elapsedSec) {
  ctx.save();
  ctx.translate(enemy.x, enemy.y);

  const flameH = 8 + Math.sin(elapsedSec * 24 + enemy.id) * 3;
  ctx.fillStyle = enemy.kind === 'drone' ? '#f472b6' : '#38bdf8';
  ctx.beginPath();
  ctx.moveTo(-6, -15);
  ctx.lineTo(6, -15);
  ctx.lineTo(0, -15 - flameH);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(0, 20);
  ctx.lineTo(22, -4);
  ctx.lineTo(12, -15);
  ctx.lineTo(-12, -15);
  ctx.lineTo(-22, -4);
  ctx.closePath();

  ctx.fillStyle =
    enemy.hitFlash > 0
      ? '#bae6fd'
      : enemy.kind === 'drone'
        ? '#581c87'
        : '#1e3a5f';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = enemy.kind === 'drone' ? '#f472b6' : '#38bdf8';
  ctx.stroke();

  ctx.fillStyle = '#fbbf24';
  ctx.beginPath();
  ctx.arc(0, 1, 5.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawBossShip(boss, elapsedSec) {
  ctx.save();
  ctx.translate(boss.x, boss.y);
  const bossScale = game.width < 460 ? 0.82 : 1;
  ctx.scale(bossScale, bossScale);

  ctx.beginPath();
  ctx.moveTo(0, 36);
  ctx.lineTo(74, 8);
  ctx.lineTo(58, -28);
  ctx.lineTo(22, -18);
  ctx.lineTo(0, -34);
  ctx.lineTo(-22, -18);
  ctx.lineTo(-58, -28);
  ctx.lineTo(-74, 8);
  ctx.closePath();

  ctx.fillStyle = boss.hitFlash > 0 ? '#fecdd3' : '#3b0764';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#f43f5e';
  ctx.stroke();

  const corePulse = 14 + Math.sin(elapsedSec * 7) * 2.5;
  ctx.fillStyle = boss.waitingDrones ? '#38bdf8' : '#fbbf24';
  ctx.beginPath();
  ctx.arc(0, 2, corePulse, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(0, 2, 6, 0, Math.PI * 2);
  ctx.fill();

  const barW = 160;
  const barH = 12;
  const barX = -barW / 2;
  const barY = -58;

  ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
  drawRoundedRect(ctx, barX, barY, barW, barH, 6);
  ctx.fill();

  const ratio = Math.max(0, boss.hp / boss.maxHp);
  if (ratio > 0) {
    ctx.fillStyle = ratio > 0.35 ? '#f43f5e' : '#fbbf24';
    drawRoundedRect(ctx, barX + 2, barY + 2, (barW - 4) * ratio, barH - 4, 4);
    ctx.fill();
  }

  ctx.strokeStyle = 'rgba(248, 250, 252, 0.45)';
  ctx.lineWidth = 1.5;
  drawRoundedRect(ctx, barX, barY, barW, barH, 6);
  ctx.stroke();

  ctx.font = '700 13px "Ubuntu", "DejaVu Sans", sans-serif';
  ctx.fillStyle = '#f8fafc';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'bottom';
  ctx.fillText(`Endgegner Kosmokrator (${boss.hp}/${boss.maxHp})`, 0, barY - 4);

  ctx.restore();
}

function drawEnemyLabel(enemy, isLocked) {
  const text = enemy.text;
  const isNarrow = game.width < 520;
  const fontSize =
    enemy.kind === 'boss'
      ? isNarrow
        ? 19
        : 23
      : text.length > 1
        ? isNarrow && text.length >= 8
          ? 16
          : isNarrow
            ? 18
            : 20
        : isNarrow
          ? 22
          : 24;
  ctx.font = `800 ${fontSize}px "Ubuntu Mono", "DejaVu Sans Mono", ui-monospace, monospace`;

  const textWidth = ctx.measureText(text).width;
  const boxWidth = Math.max(44, textWidth + (isNarrow ? 20 : 26));
  const boxHeight = enemy.kind === 'boss' ? 40 : 36;
  const shakeOffset =
    enemy.errorShake > 0 ? Math.sin(enemy.errorShake * 65) * 5 : 0;

  const rawBoxX = enemy.x - boxWidth / 2 + shakeOffset;
  const boxX = Math.max(8, Math.min(game.width - boxWidth - 8, rawBoxX));
  const boxY = enemy.y + (enemy.kind === 'boss' ? 42 : 26);

  if (isLocked) {
    ctx.strokeStyle = '#34d399';
    ctx.lineWidth = 2;
    ctx.strokeRect(boxX - 4, boxY - 4, boxWidth + 8, boxHeight + 8);
  }

  ctx.fillStyle =
    enemy.errorShake > 0 ? 'rgba(127, 29, 29, 0.92)' : 'rgba(15, 23, 42, 0.94)';
  ctx.strokeStyle = isLocked
    ? '#34d399'
    : enemy.errorShake > 0
      ? '#f87171'
      : enemy.kind === 'boss'
        ? '#f43f5e'
        : 'rgba(148, 163, 184, 0.48)';
  ctx.lineWidth = enemy.kind === 'boss' ? 2 : 1.5;

  drawRoundedRect(ctx, boxX, boxY, boxWidth, boxHeight, 8);
  ctx.fill();
  ctx.stroke();

  let cursorX = boxX + (boxWidth - textWidth) / 2;
  const textY = boxY + boxHeight / 2 + 1;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const chW = ctx.measureText(ch).width;

    if (i < enemy.typedIndex) {
      ctx.fillStyle = '#34d399';
    } else if (i === enemy.typedIndex) {
      ctx.fillStyle = '#fbbf24';
    } else {
      ctx.fillStyle = '#f8fafc';
    }

    ctx.fillText(ch, cursorX, textY);

    if (i === enemy.typedIndex && text.length > 1) {
      ctx.fillRect(cursorX, boxY + boxHeight - 7, chW, 2.5);
    }

    cursorX += chW;
  }
}

function drawPlayerShip(elapsedSec) {
  const metrics = getPlayfieldMetrics();
  const ship = { x: game.width / 2, y: metrics.shipY };
  const shieldLineY = metrics.shieldLineY;

  ctx.save();
  ctx.strokeStyle =
    game.shieldFlash > 0
      ? 'rgba(248, 113, 113, 0.85)'
      : 'rgba(56, 189, 248, 0.28)';
  ctx.lineWidth = game.shieldFlash > 0 ? 4 : 2;
  ctx.beginPath();
  ctx.moveTo(24, shieldLineY);
  ctx.lineTo(game.width - 24, shieldLineY);
  ctx.stroke();
  ctx.restore();

  ctx.save();
  const recoilX = -Math.cos(game.shipAngle) * game.shipRecoil;
  const recoilY = -Math.sin(game.shipAngle) * game.shipRecoil;
  ctx.translate(ship.x + recoilX, ship.y + recoilY);
  ctx.rotate(game.shipAngle + Math.PI / 2);

  const flameLen = 14 + Math.sin(elapsedSec * 30) * 4;
  ctx.fillStyle = '#f59e0b';
  ctx.beginPath();
  ctx.moveTo(-7, 20);
  ctx.lineTo(7, 20);
  ctx.lineTo(0, 20 + flameLen);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(0, -28);
  ctx.lineTo(24, 18);
  ctx.lineTo(8, 14);
  ctx.lineTo(0, 20);
  ctx.lineTo(-8, 14);
  ctx.lineTo(-24, 18);
  ctx.closePath();

  ctx.fillStyle = game.shipErrorFlash > 0 ? '#f87171' : '#e2e8f0';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#38bdf8';
  ctx.stroke();

  ctx.fillStyle = '#38bdf8';
  ctx.beginPath();
  ctx.ellipse(0, -4, 5.5, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawLasers() {
  for (const laser of game.lasers) {
    const progress = laser.life / laser.maxLife;
    const alpha = 1 - progress;

    ctx.save();
    ctx.globalAlpha = alpha;

    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 7 * (1 - progress * 0.5);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(laser.x1, laser.y1);
    ctx.lineTo(laser.x2, laser.y2);
    ctx.stroke();

    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(laser.x1, laser.y1);
    ctx.lineTo(laser.x2, laser.y2);
    ctx.stroke();

    ctx.restore();
  }
}

function drawEffects() {
  for (const wave of game.shockwaves) {
    const t = wave.life / wave.maxLife;
    const radius = wave.radius + (wave.maxRadius - wave.radius) * t;
    ctx.save();
    ctx.globalAlpha = (1 - t) * 0.75;
    ctx.strokeStyle = wave.color;
    ctx.lineWidth = 3 * (1 - t);
    ctx.beginPath();
    ctx.arc(wave.x, wave.y, radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  for (const p of game.particles) {
    const alpha = 1 - p.life / p.maxLife;
    ctx.globalAlpha = alpha;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size * (0.4 + alpha * 0.6), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  ctx.font = '800 17px "Ubuntu", "DejaVu Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (const pop of game.popups) {
    const alpha = 1 - pop.life / pop.maxLife;
    ctx.globalAlpha = alpha;
    ctx.fillStyle = pop.color;
    ctx.fillText(pop.text, pop.x, pop.y);
  }
  ctx.globalAlpha = 1;
}

function render(elapsedSec) {
  ctx.save();

  if (game.shakeIntensity > 0.2) {
    const sx = (Math.random() - 0.5) * game.shakeIntensity * 2;
    const sy = (Math.random() - 0.5) * game.shakeIntensity * 2;
    ctx.translate(sx, sy);
  }

  if (game.backdropCanvas) {
    ctx.drawImage(game.backdropCanvas, 0, 0, game.width, game.height);
  } else {
    ctx.fillStyle = '#070b18';
    ctx.fillRect(0, 0, game.width, game.height);
  }

  drawStars(elapsedSec);

  if (game.state === 'PLAYING' || game.state === 'PAUSED' || game.state === 'CELEBRATING') {
    drawLasers();

    if (game.boss && game.state !== 'CELEBRATING') {
      drawBossShip(game.boss, elapsedSec);
    }

    for (const enemy of game.enemies) {
      const alpha = typeof enemy.spawnAlpha === 'number' ? enemy.spawnAlpha : 1;
      ctx.save();
      ctx.globalAlpha = alpha;
      if (enemy.kind === 'ship' || enemy.kind === 'drone') {
        drawAlienShip(enemy, elapsedSec);
      } else if (enemy.kind === 'meteor') {
        drawMeteor(enemy);
      }
      drawEnemyLabel(enemy, enemy.id === game.lockedEnemyId);
      ctx.restore();
    }

    drawEffects();
    drawPlayerShip(elapsedSec);
  }

  ctx.restore();
}

// Haupt-Schleife
let lastTime = performance.now();

function frame(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  const elapsedSec = now / 1000;

  update(dt);
  render(elapsedSec);

  requestAnimationFrame(frame);
}

// Start-Initialisierung
resizeCanvas();
updateSoundButtons();
const initialPlayer = getActivePlayer();
if (initialPlayer) {
  game.selectedLevel = initialPlayer.unlockedLevel;
}
renderMenu();
requestAnimationFrame(frame);
