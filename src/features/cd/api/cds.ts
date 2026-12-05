import type { CDDataType } from '../types/cds.types';

const bc01CD01Images = import.meta.glob<{ default: string }>(
  '../assets/images/cds/bc01-cd01/*',
  {
    eager: true,
  },
);

const bc01CD01ImagesArray = Object.values(bc01CD01Images).map(
  (module) => module.default,
);

const bc01CD02Images = import.meta.glob<{ default: string }>(
  '../assets/images/cds/bc01-cd02/*',
  {
    eager: true,
  },
);
const bc01CD02ImagesArray = Object.values(bc01CD02Images).map(
  (module) => module.default,
);

const bc02CD01Images = import.meta.glob<{ default: string }>(
  '../assets/images/cds/bc02-cd01/*',
  {
    eager: true,
  },
);
const bc02CD01ImagesArray = Object.values(bc02CD01Images).map(
  (module) => module.default,
);

const bc03CD01Images = import.meta.glob<{ default: string }>(
  '../assets/images/cds/bc03-cd01/*',
  {
    eager: true,
  },
);
const bc03CD01ImagesArray = Object.values(bc03CD01Images).map(
  (module) => module.default,
);

const bc03CD02Images = import.meta.glob<{ default: string }>(
  '../assets/images/cds/bc03-cd02/*',
  {
    eager: true,
  },
);
const bc03CD02ImagesArray = Object.values(bc03CD02Images).map(
  (module) => module.default,
);

const bc04CD01Images = import.meta.glob<{ default: string }>(
  '../assets/images/cds/bc04-cd01/*',
  {
    eager: true,
  },
);
const bc04CD01ImagesArray = Object.values(bc04CD01Images).map(
  (module) => module.default,
);

const bc05CD01Images = import.meta.glob<{ default: string }>(
  '../assets/images/cds/bc05-cd01/*',
  {
    eager: true,
  },
);
const bc05CD01ImagesArray = Object.values(bc05CD01Images).map(
  (module) => module.default,
);

const bc06CD01Images = import.meta.glob<{ default: string }>(
  '../assets/images/cds/bc06-cd01/*',
  {
    eager: true,
  },
);
const bc06CD01ImagesArray = Object.values(bc06CD01Images).map(
  (module) => module.default,
);

const bc07CD01Images = import.meta.glob<{ default: string }>(
  '../assets/images/cds/bc07-cd01/*',
  {
    eager: true,
  },
);
const bc07CD01ImagesArray = Object.values(bc07CD01Images).map(
  (module) => module.default,
);

const bc08CD01Images = import.meta.glob<{ default: string }>(
  '../assets/images/cds/bc08-cd01/*',
  {
    eager: true,
  },
);
const bc08CD01ImagesArray = Object.values(bc08CD01Images).map(
  (module) => module.default,
);

const bc09CD01Images = import.meta.glob<{ default: string }>(
  '../assets/images/cds/bc09-cd01/*',
  {
    eager: true,
  },
);
const bc09CD01ImagesArray = Object.values(bc09CD01Images).map(
  (module) => module.default,
);

const bc10CD01Images = import.meta.glob<{ default: string }>(
  '../assets/images/cds/bc10-cd01/*',
  {
    eager: true,
  },
);
const bc10CD01ImagesArray = Object.values(bc10CD01Images).map(
  (module) => module.default,
);

const bc11CD01Images = import.meta.glob<{ default: string }>(
  '../assets/images/cds/bc11-cd01/*',
  {
    eager: true,
  },
);
const bc11CD01ImagesArray = Object.values(bc11CD01Images).map(
  (module) => module.default,
);

const bc12CD01Images = import.meta.glob<{ default: string }>(
  '../assets/images/cds/bc12-cd01/*',
  {
    eager: true,
  },
);
const bc12CD01ImagesArray = Object.values(bc12CD01Images).map(
  (module) => module.default,
);

const bc13CD01Images = import.meta.glob<{ default: string }>(
  '../assets/images/cds/bc13-cd01/*',
  {
    eager: true,
  },
);
const bc13CD01ImagesArray = Object.values(bc13CD01Images).map(
  (module) => module.default,
);

const bc14CD01Images = import.meta.glob<{ default: string }>(
  '../assets/images/cds/bc14-cd01/*',
  {
    eager: true,
  },
);
const bc14CD01ImagesArray = Object.values(bc14CD01Images).map(
  (module) => module.default,
);

const bc15CD01Images = import.meta.glob<{ default: string }>(
  '../assets/images/cds/bc15-cd01/*',
  {
    eager: true,
  },
);
const bc15CD01ImagesArray = Object.values(bc15CD01Images).map(
  (module) => module.default,
);

const bc16CD01Images = import.meta.glob<{ default: string }>(
  '../assets/images/cds/bc16-cd01/*',
  {
    eager: true,
  },
);
const bc16CD01ImagesArray = Object.values(bc16CD01Images).map(
  (module) => module.default,
);

const bc17CD01Images = import.meta.glob<{ default: string }>(
  '../assets/images/cds/bc17-cd01/*',
  {
    eager: true,
  },
);
const bc17CD01ImagesArray = Object.values(bc17CD01Images).map(
  (module) => module.default,
);

const bc18CD01Images = import.meta.glob<{ default: string }>(
  '../assets/images/cds/bc18-cd01/*',
  {
    eager: true,
  },
);
const bc18CD01ImagesArray = Object.values(bc18CD01Images).map(
  (module) => module.default,
);

const bc18CD02Images = import.meta.glob<{ default: string }>(
  '../assets/images/cds/bc18-cd02/*',
  {
    eager: true,
  },
);
const bc18CD02ImagesArray = Object.values(bc18CD02Images).map(
  (module) => module.default,
);

const bc19CD01Images = import.meta.glob<{ default: string }>(
  '../assets/images/cds/bc19-cd01/*',
  {
    eager: true,
  },
);
const bc19CD01ImagesArray = Object.values(bc19CD01Images).map(
  (module) => module.default,
);

const bc19CD02Images = import.meta.glob<{ default: string }>(
  '../assets/images/cds/bc19-cd02/*',
  {
    eager: true,
  },
);
const bc19CD02ImagesArray = Object.values(bc19CD02Images).map(
  (module) => module.default,
);

const bc20CD01Images = import.meta.glob<{ default: string }>(
  '../assets/images/cds/bc20-cd01/*',
  {
    eager: true,
  },
);
const bc20CD01ImagesArray = Object.values(bc20CD01Images).map(
  (module) => module.default,
);

const bc20CD02Images = import.meta.glob<{ default: string }>(
  '../assets/images/cds/bc20-cd02/*',
  {
    eager: true,
  },
);
const bc20CD02ImagesArray = Object.values(bc20CD02Images).map(
  (module) => module.default,
);

const bc21CD01Images = import.meta.glob<{ default: string }>(
  '../assets/images/cds/bc21-cd01/*',
  {
    eager: true,
  },
);
const bc21CD01ImagesArray = Object.values(bc21CD01Images).map(
  (module) => module.default,
);

const bc21CD02Images = import.meta.glob<{ default: string }>(
  '../assets/images/cds/bc21-cd02/*',
  {
    eager: true,
  },
);
const bc21CD02ImagesArray = Object.values(bc21CD02Images).map(
  (module) => module.default,
);

const bc22CD01Images = import.meta.glob<{ default: string }>(
  '../assets/images/cds/bc22-cd01/*',
  {
    eager: true,
  },
);
const bc22CD01ImagesArray = Object.values(bc22CD01Images).map(
  (module) => module.default,
);

const bc22CD02Images = import.meta.glob<{ default: string }>(
  '../assets/images/cds/bc22-cd02/*',
  {
    eager: true,
  },
);
const bc22CD02ImagesArray = Object.values(bc22CD02Images).map(
  (module) => module.default,
);

const bc23CD01Images = import.meta.glob<{ default: string }>(
  '../assets/images/cds/bc23-cd01/*',
  {
    eager: true,
  },
);
const bc23CD01ImagesArray = Object.values(bc23CD01Images).map(
  (module) => module.default,
);

const bc23CD02Images = import.meta.glob<{ default: string }>(
  '../assets/images/cds/bc23-cd02/*',
  {
    eager: true,
  },
);
const bc23CD02ImagesArray = Object.values(bc23CD02Images).map(
  (module) => module.default,
);

const bc24CD01Images = import.meta.glob<{ default: string }>(
  '../assets/images/cds/bc24-cd01/*',
  {
    eager: true,
  },
);
const bc24CD01ImagesArray = Object.values(bc24CD01Images).map(
  (module) => module.default,
);

const bc24CD02Images = import.meta.glob<{ default: string }>(
  '../assets/images/cds/bc24-cd02/*',
  {
    eager: true,
  },
);
const bc24CD02ImagesArray = Object.values(bc24CD02Images).map(
  (module) => module.default,
);

const bc24CD03Images = import.meta.glob<{ default: string }>(
  '../assets/images/cds/bc24-cd03/*',
  {
    eager: true,
  },
);
const bc24CD03ImagesArray = Object.values(bc24CD03Images).map(
  (module) => module.default,
);

const bc25CD01Images = import.meta.glob<{ default: string }>(
  '../assets/images/cds/bc25-cd01/*',
  {
    eager: true,
  },
);
const bc25CD01ImagesArray = Object.values(bc25CD01Images).map(
  (module) => module.default,
);

const bc25CD02Images = import.meta.glob<{ default: string }>(
  '../assets/images/cds/bc25-cd02/*',
  {
    eager: true,
  },
);
const bc25CD02ImagesArray = Object.values(bc25CD02Images).map(
  (module) => module.default,
);

const bc25CD03Images = import.meta.glob<{ default: string }>(
  '../assets/images/cds/bc25-cd03/*',
  {
    eager: true,
  },
);
const bc25CD03ImagesArray = Object.values(bc25CD03Images).map(
  (module) => module.default,
);

const bc26CD01Images = import.meta.glob<{ default: string }>(
  '../assets/images/cds/bc26-cd01/*',
  {
    eager: true,
  },
);
const bc26CD01ImagesArray = Object.values(bc26CD01Images).map(
  (module) => module.default,
);

const bc26CD02Images = import.meta.glob<{ default: string }>(
  '../assets/images/cds/bc26-cd02/*',
  {
    eager: true,
  },
);
const bc26CD02ImagesArray = Object.values(bc26CD02Images).map(
  (module) => module.default,
);

const bc27CD01Images = import.meta.glob<{ default: string }>(
  '../assets/images/cds/bc27-cd01/*',
  {
    eager: true,
  },
);
const bc27CD01ImagesArray = Object.values(bc27CD01Images).map(
  (module) => module.default,
);

const bc27CD02Images = import.meta.glob<{ default: string }>(
  '../assets/images/cds/bc27-cd02/*',
  {
    eager: true,
  },
);
const bc27CD02ImagesArray = Object.values(bc27CD02Images).map(
  (module) => module.default,
);

const cds: CDDataType[] = [
  {
    code: 'bc01cd01',
    title: 'Claw',
    content: ['Claw'],
    images: bc01CD01ImagesArray,
    wish: 'https://www.gog.com/dreamlist/game/claw',
  },
  {
    code: 'bc01cd02',
    title: 'Microsoft Encarta 2000 (Demo)',
    content: ['Microsoft Encarta 2000 (Demo)'],
    images: bc01CD02ImagesArray,
  },
  {
    code: 'bc02cd01',
    title: 'S.A.R Helicopteros de búsqueda y rescate',
    content: ['S.A.R (Search and Rescue)'],
    images: bc02CD01ImagesArray,
    wish: 'https://www.gog.com/dreamlist/game/search-rescue-1997',
  },
  {
    code: 'bc03cd01',
    title: 'Super bike racing',
    content: ['Super bike racing'],
    images: bc03CD01ImagesArray,
  },
  {
    code: 'bc03cd02',
    title: '4 Demos',
    content: [
      'Futbol internacional 2000 (Demo)',
      'Age of Empires II: The Age of Kings (Demo)',
      'Midtown madness (Demo)',
      "Pandora's box (Demo)",
    ],
    images: bc03CD02ImagesArray,
  },
  {
    code: 'bc04cd01',
    title: 'El diablo de halloween + Supertrucos',
    content: ['Diablo de Halloween (Jersey devil)', 'Supertrucos'],
    images: bc04CD01ImagesArray,
    wish: 'https://www.gog.com/dreamlist/game/jersey-devil-1997',
  },
  {
    code: 'bc05cd01',
    title: 'Snowmobile Championship 2000 ',
    content: ['Snowmobile Championship 2000'],
    images: bc05CD01ImagesArray,
    wish: 'https://www.gog.com/dreamlist/game/snowmobile-championship-2000-1999',
  },
  {
    code: 'bc06cd01',
    title: 'Diccionario elemental multilenguaje ',
    content: ['Diccionario elemental multilenguaje'],
    images: bc06CD01ImagesArray,
  },
  {
    code: 'bc07cd01',
    title: 'Eliminatorias europeas',
    content: ['Eliminatorias europeas (Canal+ Futbol 2000)'],
    images: bc07CD01ImagesArray,
  },
  {
    code: 'bc08cd01',
    title: "Oddworld Abe's Oddysee + Internet gratis Advance",
    content: [
      "Oddworld Abe's Oddysee",
      'Discador Advance',
      'Microsoft Chat',
      'Netscape Navigator',
      'Microsoft Internet Explorer',
      'Real Player',
    ],
    images: bc08CD01ImagesArray,
    steam: 'https://store.steampowered.com/app/15700/Oddworld_Abes_Oddysee',
  },
  {
    code: 'bc09cd01',
    title: 'Creatures + Antivirus',
    content: ['Creatures', 'Trend PC-cillin 98', 'Trend FileScan for Linux'],
    images: bc09CD01ImagesArray,
    gog: 'https://www.gog.com/en/game/creatures_the_albian_years',
  },
  {
    code: 'bc10cd01',
    title: 'Lode runner 2 + 40 fotos de la NASA',
    content: ['Lode runner 2', '40 fotos de la NASA'],
    images: bc10CD01ImagesArray,
    wish: 'https://www.gog.com/dreamlist/game/lode-runner-2-1998',
  },
  {
    code: 'bc11cd01',
    title: 'Speedboat attack + Caleidoscopio musical',
    content: ['Speedboat attack', 'Caleidoscopio musical (See it)'],
    images: bc11CD01ImagesArray,
    wish: 'https://www.gog.com/dreamlist/game/speedboat-attack',
  },
  {
    code: 'bc12cd01',
    title: 'Speed 2021 + Albúm de australia',
    content: ['Speed 2021 (Excessive Speed)', 'Albúm de Australia'],
    images: bc12CD01ImagesArray,
    steam: 'https://store.steampowered.com/app/3138660/Excessive_Speed/',
    gog: 'https://www.gog.com/en/game/excessive_speed',
  },
  {
    code: 'bc13cd01',
    title: 'Crazy Pirat Pinball + Kit de herramientas de Internet',
    content: [
      'Crazy Pirat Pinball (SlamTilt Resurrection: The Pirate)',
      'Kit de herramientas de Internet (CuteFTP 4, Download acellerator Plus Beta, WS_FTP Pro 6.5 (Trial), GetRight 3, ICQ 2000a Beta, irfanView 3, Microangelo 5, mIRC 5, PicaView, Winzip 8)',
    ],
    images: bc13CD01ImagesArray,
  },
  {
    code: 'bc14cd01',
    title: 'Total Soccer 2000 + Triple Tetris',
    content: [
      'Total Soccer 2000 (Juego completo)',
      'BeeTris',
      'Fructus',
      'Proto',
    ],
    images: bc14CD01ImagesArray,
    wish: 'https://www.gog.com/dreamlist/game/total-soccer-2000',
  },
  {
    code: 'bc15cd01',
    title: 'Toyland Racing + 5 Demos',
    content: [
      'Toyland Racing',
      'Starlancer (Demo)',
      'Crimson skies (Demo)',
      'Metal gear solid (Demo)',
      'Age of empires II (Demo)',
      'Motocross madness 2 (Demo)',
    ],
    images: bc15CD01ImagesArray,
    wish: 'https://www.gog.com/dreamlist/game/toyland-racing',
  },
  {
    code: 'bc16cd01',
    title: 'G-Tok Batalla Espacial + Super salvapantallas 3D',
    content: [
      'G-Tok Batalla Espacial (G-tok: The defender)',
      'Super salvapantallas 3D (3-D Fotocube)',
    ],
    images: bc16CD01ImagesArray,
  },
  {
    code: 'bc17cd01',
    title: 'Rollerbot el robot cometodo + Kit digital para papeleria personal',
    content: [
      'Rollerbot el robot cometodo (Rollerbot: Time Journey)',
      'Kit digital para papeleria personal (Cliparts para office)',
    ],
    images: bc17CD01ImagesArray,
  },
  {
    code: 'bc18cd01',
    title: 'Patrulla 2098 + Programa Firewall anti-hacker',
    content: ['Patrulla 2098 (B-Hunter)', 'Zone alarm'],
    images: bc18CD01ImagesArray,
    wish: 'https://www.gog.com/dreamlist/game/bhunter-1999',
  },
  {
    code: 'bc18cd02',
    title: 'Microsoft Encarta 2001 (Versión Trial)',
    content: ['Microsoft Encarta 2001 (Versión Trial)'],
    images: bc18CD02ImagesArray,
  },
  {
    code: 'bc19cd01',
    title: 'RoboRumble guerra total',
    content: ['RoboRumble guerra total (Roborumble)'],
    images: bc19CD01ImagesArray,
    steam: 'https://store.steampowered.com/app/420970/RoBoRumble',
    gog: 'https://www.gog.com/en/game/robo_rumble',
  },
  {
    code: 'bc19cd02',
    title: 'Curso de Internet +  Fotos satelitales Argentinas',
    content: [
      'Curso multimedial interactivo de Internet',
      'Coleccion de Fotos satelitales zonas Argentinas',
    ],
    images: bc19CD02ImagesArray,
  },
  {
    code: 'bc20cd01',
    title: 'Caballeros y Mercaderes',
    content: [
      'Caballeros y Mercaderes (Knights and Merchants: The Shattered Kingdom)',
    ],
    images: bc20CD01ImagesArray,
    steam: 'https://store.steampowered.com/app/253900/Knights_and_Merchants',
    gog: 'https://www.gog.com/en/game/knights_and_merchants_the_peasants_rebellion',
  },
  {
    code: 'bc20cd02',
    title: 'Dinosaurios',
    content: ['Dinosaurios'],
    images: bc20CD02ImagesArray,
  },
  {
    code: 'bc21cd01',
    title: 'Silkolene Honda Motocross GP',
    content: ['Silkolene Honda Motocross GP'],
    images: bc21CD01ImagesArray,
  },
  {
    code: 'bc21cd02',
    title: 'Enciclopedia del Espacio y el Universo',
    content: ['Enciclopedia del Espacio y el Universo'],
    images: bc21CD02ImagesArray,
  },
  {
    code: 'bc22cd01',
    title: 'Akimbo',
    content: ['Akimbo'],
    images: bc22CD01ImagesArray,
    steam: 'https://store.steampowered.com/app/3138680/Akimbo_KungFu_Hero',
    gog: 'https://www.gog.com/en/game/akimbo_kungfu_hero',
  },
  {
    code: 'bc22cd02',
    title: 'Felinos',
    content: ['Felinos'],
    images: bc22CD02ImagesArray,
  },
  {
    code: 'bc23cd01',
    title: 'Speedway',
    content: ['Speedway (Have a N.I.C.E day!)'],
    images: bc23CD01ImagesArray,
    steam: 'https://store.steampowered.com/app/844940/Have_a_NICE_day',
    gog: 'https://www.gog.com/en/game/have_a_nice_day',
  },
  {
    code: 'bc23cd02',
    title: 'Top of the Pops Mix Factory',
    content: ['Top of the Pops Mix Factory'],
    images: bc23CD02ImagesArray,
  },
  {
    code: 'bc24cd01',
    title: 'Seven Kingdoms',
    content: ['Seven Kingdoms', 'Manual en español'],
    images: bc24CD01ImagesArray,
    steam:
      'https://store.steampowered.com/app/450140/Seven_Kingdoms_Ancient_Adversaries',
    gog: 'https://www.gog.com/en/game/seven_kingdoms_ancient_adversaries',
  },
  {
    code: 'bc24cd02',
    title: 'Enciclopedia de la naturaleza',
    content: ['Enciclopedia de la naturaleza'],
    images: bc24CD02ImagesArray,
  },
  {
    code: 'bc24cd03',
    title: '4 Demos',
    content: [
      'Starlancer (Demo)',
      'Mechwarrior 4: Vengeance (Demo)',
      'NBA Inside Drive 2000 (Demo)',
      'MechCommander 2 (Demo)',
    ],
    images: bc24CD03ImagesArray,
  },
  {
    code: 'bc25cd01',
    title: 'Super atletismo',
    content: [
      "Super atletismo (Sergei Bubka's Millennium Games / PC Atletismo 2000)",
      'Manual en español',
    ],
    images: bc25CD01ImagesArray,
  },
  {
    code: 'bc25cd02',
    title: 'Enciclopedia de la ciencia 2.0',
    content: ['Enciclopedia de la ciencia 2.0'],
    images: bc25CD02ImagesArray,
  },
  {
    code: 'bc25cd03',
    title: '9 Demos',
    content: [
      'Return of Arcade Anniversary Edition (Demo)',
      'Pinball Arcade (Demo)',
      'NFL Fever 2000 (Demo)',
      'Monster Truck Madness 2 (Demo)',
      'Midtown Madness 2 (Demo)',
      'Links 2001 (Demo)',
      'Entertainment Pack: The Puzzle Collection (Demo)',
      'Casino (Demo)',
      'Baseball 2001 (Demo)',
    ],
    images: bc25CD03ImagesArray,
  },
  {
    code: 'bc26cd01',
    title: 'Hades 2 Amenaza extraterrestre',
    content: [
      'Hades 2 Amenaza extraterrestre (Hades 2)',
      'Galactic Battleground (Demo)',
      'Tony Hawks Pro Skater 2 (Demo)',
      'Alone in the Dark: The New Nightmare (Demo)',
    ],
    images: bc26CD01ImagesArray,
    website: 'http://www.espacoinf.com/hades2-i.htm',
  },
  {
    code: 'bc26cd02',
    title: 'Moving Puzzle Mundo marino',
    content: ['Moving Puzzle Mundo marino'],
    images: bc26CD02ImagesArray,
  },
  {
    code: 'bc27cd01',
    title: 'Tzar + Internet gratis Atlantida digital',
    content: [
      'Tzar',
      'Discador Atlantida Digital',
      '21 Programas (Internet explorer, Netscape 4.7, Netscape 6.1, Opera 5.12, MSN Explorer, Audio Galaxy, Winamp 2.7.6, Real 8 , Quicktime 5.0, Indeo 5, Divx 4.01, Winzip 8, Acrobat Reader, Expander 6.0, DirectX, Kazaa, Limewire 1.6, Icq 2001b, Msn 4.5, Norton Anti Virus, McAfee 4)',
    ],
    images: bc27CD01ImagesArray,
    steam:
      'https://store.steampowered.com/app/825730/Tzar_The_Burden_of_the_Crown',
    gog: 'https://www.gog.com/en/game/tzar_the_burden_of_the_crown',
  },
  {
    code: 'bc27cd02',
    title: 'Boomeran Breaker',
    content: ['Boomeran Breaker'],
    images: bc27CD02ImagesArray,
  },
];

export default cds;
