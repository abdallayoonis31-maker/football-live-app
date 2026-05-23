/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Team, Player, Match, LeagueStandings, FootballNews, CommentaryEvent } from './types';

// Famous Football Clubs
export const TEAMS: Record<string, Team> = {
  ARS: { id: 'ARS', name: 'Arsenal', shortName: 'ARS', color: 'bg-red-600', secondaryColor: '#EF4444' },
  RMA: { id: 'RMA', name: 'Real Madrid', shortName: 'RMA', color: 'bg-neutral-100 text-slate-900 border-zinc-300', secondaryColor: '#00529F' },
  BAR: { id: 'BAR', name: 'Barcelona', shortName: 'FCB', color: 'bg-indigo-800', secondaryColor: '#A50044' },
  MUN: { id: 'MUN', name: 'Manchester United', shortName: 'MUN', color: 'bg-red-700', secondaryColor: '#DA291C' },
  MCI: { id: 'MCI', name: 'Manchester City', shortName: 'MCI', color: 'bg-sky-400', secondaryColor: '#6CABDD' },
  LIV: { id: 'LIV', name: 'Liverpool', shortName: 'LIV', color: 'bg-red-800', secondaryColor: '#C8102E' },
  CHE: { id: 'CHE', name: 'Chelsea', shortName: 'CHE', color: 'bg-blue-700', secondaryColor: '#034694' },
  ACM: { id: 'ACM', name: 'AC Milan', shortName: 'ACM', color: 'bg-amber-950', secondaryColor: '#FB090B' },
  BAY: { id: 'BAY', name: 'Bayern Munich', shortName: 'FCB', color: 'bg-red-600', secondaryColor: '#DC052D' },
  PSG: { id: 'PSG', name: 'Paris Saint-Germain', shortName: 'PSG', color: 'bg-blue-900', secondaryColor: '#004170' },
};

// Realistic Player Rosters for match lineups
export const LINEUPS: Record<string, Player[]> = {
  ARS: [
    { id: 'a1', name: 'David Raya', position: 'GK', number: 22, rating: 7.4 },
    { id: 'a2', name: 'Ben White', position: 'DEF', number: 4, rating: 7.1 },
    { id: 'a3', name: 'William Saliba', position: 'DEF', number: 2, rating: 8.0 },
    { id: 'a4', name: 'Gabriel Magalhães', position: 'DEF', number: 6, rating: 7.8 },
    { id: 'a5', name: 'Jurriën Timber', position: 'DEF', number: 12, rating: 7.2 },
    { id: 'a6', name: 'Declan Rice', position: 'MID', number: 41, rating: 7.9 },
    { id: 'a7', name: 'Thomas Partey', position: 'MID', number: 5, rating: 7.0 },
    { id: 'a8', name: 'Martin Ødegaard', position: 'MID', number: 8, rating: 8.5 },
    { id: 'a9', name: 'Bukayo Saka', position: 'FWD', number: 7, rating: 8.8 },
    { id: 'a10', name: 'Kai Havertz', position: 'FWD', number: 29, rating: 7.6 },
    { id: 'a11', name: 'Leandro Trossard', position: 'FWD', number: 19, rating: 7.3 }
  ],
  RMA: [
    { id: 'r1', name: 'Thibaut Courtois', position: 'GK', number: 1, rating: 8.1 },
    { id: 'r2', name: 'Dani Carvajal', position: 'DEF', number: 2, rating: 7.5 },
    { id: 'r3', name: 'Éder Militão', position: 'DEF', number: 3, rating: 7.6 },
    { id: 'r4', name: 'Antonio Rüdiger', position: 'DEF', number: 22, rating: 7.9 },
    { id: 'r5', name: 'Ferland Mendy', position: 'DEF', number: 23, rating: 7.0 },
    { id: 'r6', name: 'Aurélien Tchouaméni', position: 'MID', number: 14, rating: 7.3 },
    { id: 'r7', name: 'Federico Valverde', position: 'MID', number: 8, rating: 8.2 },
    { id: 'r8', name: 'Jude Bellingham', position: 'MID', number: 5, rating: 8.7 },
    { id: 'r9', name: 'Rodrygo Goes', position: 'FWD', number: 11, rating: 7.8 },
    { id: 'r10', name: 'Kylian Mbappé', position: 'FWD', number: 9, rating: 8.4 },
    { id: 'r11', name: 'Vinícius Júnior', position: 'FWD', number: 7, rating: 8.9 }
  ],
  BAR: [
    { id: 'b1', name: 'Marc-André ter Stegen', position: 'GK', number: 1, rating: 7.2 },
    { id: 'b2', name: 'Jules Koundé', position: 'DEF', number: 23, rating: 7.6 },
    { id: 'b3', name: 'Pau Cubarsí', position: 'DEF', number: 2, rating: 7.4 },
    { id: 'b4', name: 'Inigo Martínez', position: 'DEF', number: 5, rating: 7.1 },
    { id: 'b5', name: 'Alejandro Balde', position: 'DEF', number: 3, rating: 7.3 },
    { id: 'b6', name: 'Marc Casadó', position: 'MID', number: 17, rating: 7.5 },
    { id: 'b7', name: 'Pedri González', position: 'MID', number: 8, rating: 8.3 },
    { id: 'b8', name: 'Dani Olmo', position: 'MID', number: 20, rating: 8.0 },
    { id: 'b9', name: 'Lamine Yamal', position: 'FWD', number: 19, rating: 8.9 },
    { id: 'b10', name: 'Robert Lewandowski', position: 'FWD', number: 9, rating: 8.2 },
    { id: 'b11', name: 'Raphinha Dias', position: 'FWD', number: 11, rating: 8.4 }
  ],
  MUN: [
    { id: 'm1', name: 'André Onana', position: 'GK', number: 24, rating: 7.5 },
    { id: 'm2', name: 'Noussair Mazraoui', position: 'DEF', number: 3, rating: 7.0 },
    { id: 'm3', name: 'Matthijs de Ligt', position: 'DEF', number: 4, rating: 7.4 },
    { id: 'm4', name: 'Lisandro Martínez', position: 'DEF', number: 6, rating: 7.6 },
    { id: 'm5', name: 'Diogo Dalot', position: 'DEF', number: 20, rating: 7.1 },
    { id: 'm6', name: 'Kobbie Mainoo', position: 'MID', number: 37, rating: 7.8 },
    { id: 'm7', name: 'Manuel Ugarte', position: 'MID', number: 25, rating: 6.9 },
    { id: 'm8', name: 'Bruno Fernandes', position: 'MID', number: 8, rating: 8.1 },
    { id: 'm9', name: 'Amad Diallo', position: 'FWD', number: 16, rating: 7.3 },
    { id: 'm10', name: 'Rasmus Højlund', position: 'FWD', number: 9, rating: 7.4 },
    { id: 'm11', name: 'Marcus Rashford', position: 'FWD', number: 10, rating: 7.5 }
  ],
  MCI: [
    { id: 'mc1', name: 'Ederson Moraes', position: 'GK', number: 31, rating: 7.3 },
    { id: 'mc2', name: 'Rico Lewis', position: 'DEF', number: 82, rating: 7.1 },
    { id: 'mc3', name: 'Manuel Akanji', position: 'DEF', number: 25, rating: 7.5 },
    { id: 'mc4', name: 'Rúben Dias', position: 'DEF', number: 3, rating: 7.8 },
    { id: 'mc5', name: 'Josko Gvardiol', position: 'DEF', number: 24, rating: 7.7 },
    { id: 'mc6', name: 'Mateo Kovacic', position: 'MID', number: 8, rating: 7.4 },
    { id: 'mc7', name: 'Bernardo Silva', position: 'MID', number: 20, rating: 8.0 },
    { id: 'mc8', name: 'Kevin De Bruyne', position: 'MID', number: 17, rating: 8.6 },
    { id: 'mc9', name: 'Phil Foden', position: 'FWD', number: 47, rating: 8.1 },
    { id: 'mc10', name: 'Erling Haaland', position: 'FWD', number: 9, rating: 8.9 },
    { id: 'mc11', name: 'Savinho', position: 'FWD', number: 26, rating: 7.5 }
  ],
  LIV: [
    { id: 'l1', name: 'Alisson Becker', position: 'GK', number: 1, rating: 7.8 },
    { id: 'l2', name: 'Trent Alexander-Arnold', position: 'DEF', number: 66, rating: 8.1 },
    { id: 'l3', name: 'Ibrahima Konaté', position: 'DEF', number: 5, rating: 7.6 },
    { id: 'l4', name: 'Virgil van Dijk', position: 'DEF', number: 4, rating: 8.3 },
    { id: 'l5', name: 'Andy Robertson', position: 'DEF', number: 26, rating: 7.2 },
    { id: 'l6', name: 'Ryan Gravenberch', position: 'MID', number: 38, rating: 7.9 },
    { id: 'l7', name: 'Alexis Mac Allister', position: 'MID', number: 10, rating: 7.7 },
    { id: 'l8', name: 'Dominik Szoboszlai', position: 'MID', number: 8, rating: 7.5 },
    { id: 'l9', name: 'Mohamed Salah', position: 'FWD', number: 11, rating: 8.8 },
    { id: 'l11', name: 'Diogo Jota', position: 'FWD', number: 20, rating: 7.6 },
    { id: 'l12', name: 'Luis Díaz', position: 'FWD', number: 7, rating: 8.0 }
  ]
};

// Generic squad generator if missing
export function getSquadFor(teamId: string): Player[] {
  if (LINEUPS[teamId]) return LINEUPS[teamId];
  return [
    { id: `${teamId}_1`, name: 'Goal Keeper', position: 'GK', number: 1, rating: 6.8 },
    { id: `${teamId}_2`, name: 'Defender L', position: 'DEF', number: 3, rating: 6.7 },
    { id: `${teamId}_3`, name: 'Defender C1', position: 'DEF', number: 4, rating: 7.0 },
    { id: `${teamId}_4`, name: 'Defender C2', position: 'DEF', number: 5, rating: 7.1 },
    { id: `${teamId}_5`, name: 'Defender R', position: 'DEF', number: 2, rating: 6.9 },
    { id: `${teamId}_6`, name: 'Def Mid', position: 'MID', number: 6, rating: 7.0 },
    { id: `${teamId}_7`, name: 'Play Maker', position: 'MID', number: 8, rating: 7.3 },
    { id: `${teamId}_8`, name: 'Att Mid', position: 'MID', number: 10, rating: 7.5 },
    { id: `${teamId}_9`, name: 'Winger L', position: 'FWD', number: 7, rating: 7.2 },
    { id: `${teamId}_10`, name: 'Striker', position: 'FWD', number: 9, rating: 7.4 },
    { id: `${teamId}_11`, name: 'Winger R', position: 'FWD', number: 11, rating: 7.1 }
  ];
}

// English and Somali commentaries templates for match simulation events
export const COMMENT_TEMPLATES = {
  KICKOFF: {
    en: "The match gets underway! The referee blows his whistle to kick off this highly anticipated clash.",
    so: "Cayaartu way bilaabantay! Garsooruhu wuxuu afuufay hiriiriga si uu u bilaabo loolankan aadka loo sugayo."
  },
  GOAL: [
    {
      en: "GOOOAL! Absolutely spectacular! A rocket shot from just outside the penalty box flies past the keeper!",
      so: "GOOOL! Run ahaantii waa mid cajiib ah! Ggool aad u qurux badan oo laga toogtay meel ka baxsan aagga ganaaxa oo shabaqa dhex dhacay!"
    },
    {
      en: "GOAL! A clinical finish! Played through beautiful tiki-taka passing, slotted into the bottom corner.",
      so: "GOOL! Dhameystir xirfad leh! Baasas tiki-taka ah oo aad u qurux badan kadib, waxaa si tartiib ah loogu qabtay geeska hoose."
    },
    {
      en: "GOOOAL! Exceptional header! Off a high corner, towering above the defense to slam it in!",
      so: "GOOL! Madax aad u sarreeya! Koorno sare oo la soo tuuray, wuxuu ka sarreeyay daafaca si uu ugu dhaliyo shabaqa!"
    }
  ],
  YELLOW_CARD: [
    {
      en: "Yellow card! Tactical foul stopping a dangerous counter-attack. The referee hands it over immediately.",
      so: "Kaadhka Huruuda ah! Khalad xeeladaysan oo lagu joojinayo weerar celis halis ah. Garsooruhuna wuxuu bixiyay jaalle."
    },
    {
      en: "Yellow Card! Late, sliding tackle near the midfield. A warning from the referee followed by a booking.",
      so: "Kaadhka Huruuda ah! Taakal daahsan oo si silid ah loogu galay meel u dhow khadka dhexe. Digniin iyo kaadh baa la raaciyay."
    }
  ],
  RED_CARD: {
    en: "RED CARD! Unbelievable drama! A dangerous, high-boot tackle receives a straight red card. Team is down to 10 men!",
    so: "KAADHKA CAS! Riwaayad aan la rumeysan karin! Taakal aad u halis ah oo lug sare leh wuxuu helay kaadhka cas ee tooska ah. Kooxdu waxay ku hadhay 10 ciyaaryahan!"
  },
  CORNER: {
    en: "Corner kick awarded. Cross comes flying in with immense spin, cleared by the central defender.",
    so: "Lagaadiyey koorno. Karos xooggan oo wareegaysa ayaa soo duushay, laakiin waxaa iska saaray daafaca dhexe."
  },
  FOUL: {
    en: "Foul whistled. Hard shoulder charge in the midfield. Free kick generated.",
    so: "Khalad baa la yeeriyay. Isku dhac xooggan oo garabka ah oo ka dhacay khadka dhexe. Laaga xorta ah ayaa la bixiyay."
  },
  CHANCE: [
    {
      en: "Close chance! A beautiful curler narrowly misses the top corner of the net!",
      so: "Fursad aad u dhow! Kubad si qurux badan loo qaloociyay ayaa si cidhiidhi ah u seegtay geeska sare ee shabaqa!"
    },
    {
      en: "What a save! Tremendous reflex save from the goalkeeper keeping the scoreline intact!",
      so: "Badbaadin cajiib ah! Badbaadin celis degdeg ah oo ka timid goolhayaha si uu u difaaco shabaqiisa!"
    },
    {
      en: "Shot hit the post! Incredibly close! The keeper was completely beaten, but the woodwork saves the day.",
      so: "Kubad birta ku dhacday! Aad bay u dhowdahay! Goolhayaha gabi ahaanba waa la garaacay, laakiin birta ayaa badbaadisay."
    }
  ],
  FULLTIME: {
    en: "The full-time whistle blows! An absolutely epic performance comes to an end today.",
    so: "Hiriirigii dhamaadka cayaarta waa la afuufay! Waxaa halkaan ku soo dhamaaday bandhig aad u weyn maanta."
  }
};

// Initial matches list on load
export const INITIAL_MATCHES: Match[] = [
  {
    id: 'm1',
    homeTeam: TEAMS.ARS,
    awayTeam: TEAMS.RMA,
    homeScore: 2,
    awayScore: 1,
    status: 'LIVE',
    minute: 68,
    league: 'Champions League',
    leagueCode: 'CL',
    date: '2026-05-23',
    time: '20:00',
    stats: {
      possession: [54, 46],
      shots: [12, 9],
      shotsOnTarget: [6, 4],
      fouls: [8, 10],
      corners: [5, 3],
      offsides: [2, 1],
      yellowCards: [1, 2],
      redCards: [0, 0]
    },
    commentary: [
      { id: 'c1_3', minute: 62, type: 'GOAL', textEn: 'GOAL! Martin Ødegaard strikes a powerful shot into the roof of the net after an assist from Saka!', textSo: 'GOOL! Martin Ødegaard ayaa kubad xoogan ku tuuray saqafka sare ee shabaqa kadib baas uu ka helay Saka!' },
      { id: 'c1_2', minute: 45, type: 'GOAL', textEn: 'GOAL! Kylian Mbappé equalizes with a brilliant solo run and a cool finish near post.', textSo: 'GOOL! Kylian Mbappé ayaa barbareeyay isagoo ku cararay kaligiis kuna dhameeyay si degan birta u dhow.' },
      { id: 'c1_1', minute: 18, type: 'GOAL', textEn: 'GOAL! Arsenal opens the scoring! Bukayo Saka scores a clean penalty sending Courtois the wrong way.', textSo: 'GOOL! Arsenal ayaa furatay goolasha! Bukayo Saka ayaa dhaliyay gool rigoore ah isagoo u diray Courtois jiho khaldan.' },
      { id: 'c1_0', minute: 1, type: 'KICKOFF', textEn: 'Kickoff! The match has started at the Emirates Stadium under glowing floodlights.', textSo: 'Ciyaarta ayaa ka bilaabatay Garoonka Emirates iyadoo iftiinka qorraxda macmalka ah uu shidan yahay.' }
    ],
    lineupHome: LINEUPS.ARS,
    lineupAway: LINEUPS.RMA
  },
  {
    id: 'm2',
    homeTeam: TEAMS.BAR,
    awayTeam: TEAMS.MUN,
    homeScore: 0,
    awayScore: 0,
    status: 'LIVE',
    minute: 12,
    league: 'Champions League',
    leagueCode: 'CL',
    date: '2026-05-23',
    time: '20:00',
    stats: {
      possession: [65, 35],
      shots: [3, 1],
      shotsOnTarget: [1, 0],
      fouls: [2, 4],
      corners: [2, 0],
      offsides: [0, 1],
      yellowCards: [0, 1],
      redCards: [0, 0]
    },
    commentary: [
      { id: 'c2_2', minute: 8, type: 'YELLOW_CARD', textEn: 'Yellow card for Lisandro Martínez after a heavy tackle on Lamine Yamal.', textSo: 'Kaadhka jaallaha ah ee Lisandro Martínez kadib taakal xooggan oo uu u gaystay Lamine Yamal.' },
      { id: 'c2_1', minute: 3, type: 'CHANCE', textEn: 'Close call! Lamine Yamal cuts inside and shoots, but it whistles past the post.', textSo: 'Aad u dhow! Lamine Yamal ayaa gudaha u soo gooyay oo toogtay, laakiin waxay dhaaftay birta.' },
      { id: 'c2_0', minute: 1, type: 'KICKOFF', textEn: 'Kickoff! Match kicked off in Barcelona at the Camp Nou.', textSo: 'Ciyaartu waxay ka bilaabatay Barcelona garoonka Camp Nou.' }
    ],
    lineupHome: LINEUPS.BAR,
    lineupAway: LINEUPS.MUN
  },
  {
    id: 'm3',
    homeTeam: TEAMS.MCI,
    awayTeam: TEAMS.LIV,
    homeScore: 0,
    awayScore: 0,
    status: 'UPCOMING',
    minute: 0,
    league: 'Premier League',
    leagueCode: 'EPL',
    date: '2026-05-23',
    time: '18:30',
    stats: {
      possession: [0, 0],
      shots: [0, 0],
      shotsOnTarget: [0, 0],
      fouls: [0, 0],
      corners: [0, 0],
      offsides: [0, 0],
      yellowCards: [0, 0],
      redCards: [0, 0]
    },
    commentary: [],
    lineupHome: LINEUPS.MCI,
    lineupAway: LINEUPS.LIV
  },
  // Yoama Cup Match
  {
    id: 'm4',
    homeTeam: TEAMS.CHE,
    awayTeam: TEAMS.PSG,
    homeScore: 3,
    awayScore: 2,
    status: 'FT',
    minute: 90,
    league: 'Yoama Super Cup',
    leagueCode: 'YOAMACUP',
    date: '2026-05-22',
    time: '21:00',
    stats: {
      possession: [42, 58],
      shots: [15, 17],
      shotsOnTarget: [7, 8],
      fouls: [12, 11],
      corners: [4, 6],
      offsides: [3, 2],
      yellowCards: [2, 1],
      redCards: [0, 1]
    },
    commentary: [
      { id: 'c4_ft', minute: 90, type: 'FULLTIME', textEn: 'Full-time whistle blows! Chelsea holds on to win Yoama Cup thriller!', textSo: 'Hiriiriga dhamaadka wuxuu yeeray! Chelsea ayaa difaacatay inay ku guuleysato ciyaarta xiisaha leh ee Yoama Cup!' },
      { id: 'c4_red', minute: 81, type: 'RED_CARD', textEn: 'Red card for Marquinhos! Denying a clear goal-scoring opportunity.', textSo: 'Kaadhka cas ee Marquinhos! Ka dib markii uu diiday fursad gool dhalis oo cadaan ah.' },
      { id: 'c4_g5', minute: 74, type: 'GOAL', textEn: 'GOAL! Chelsea takes the lead! Cole Palmer with a exquisite free-kick over the wall.', textSo: 'GOOL! Chelsea ayaa hoggaanka u qabatay! Cole Palmer oo laaga xorta ah si qurux badan oo ka sarreysa gidaarka u gool gareeyey.' },
      { id: 'c4_g4', minute: 55, type: 'GOAL', textEn: 'GOAL! PSG equalizes! Ousmane Dembélé fires a magnificent volley from the wing.', textSo: 'GOOL! PSG ayaa barbareysay! Ousmane Dembélé ayaa volley aad u qurux badan ka toogtay baalka.' }
    ],
    lineupHome: getSquadFor('CHE'),
    lineupAway: LINEUPS.PSG
  },
  {
    id: 'm5',
    homeTeam: TEAMS.ACM,
    awayTeam: TEAMS.BAY,
    homeScore: 1,
    awayScore: 1,
    status: 'FT',
    minute: 90,
    league: 'Yoama Super Cup',
    leagueCode: 'YOAMACUP',
    date: '2026-05-22',
    time: '19:00',
    stats: {
      possession: [48, 52],
      shots: [10, 12],
      shotsOnTarget: [4, 5],
      fouls: [14, 12],
      corners: [3, 5],
      offsides: [1, 2],
      yellowCards: [3, 2],
      redCards: [0, 0]
    },
    commentary: [
      { id: 'c5_ft', minute: 90, type: 'FULLTIME', textEn: 'Full-time whistle! The spoils are shared in Milan.', textSo: 'Hiriiriga dhamaadka! Barbardhac ayaa lagu kala tagay Milan.' }
    ],
    lineupHome: getSquadFor('ACM'),
    lineupAway: getSquadFor('BAY')
  }
];

// League Standings tables
export const INITIAL_LEAGUES: LeagueStandings[] = [
  {
    league: 'Champions League',
    leagueCode: 'CL',
    table: [
      { position: 1, team: TEAMS.ARS, played: 5, won: 4, drawn: 1, lost: 0, goalsFor: 12, goalsAgainst: 4, goalDifference: 8, points: 13 },
      { position: 2, team: TEAMS.RMA, played: 5, won: 3, drawn: 1, lost: 1, goalsFor: 11, goalsAgainst: 7, goalDifference: 4, points: 10 },
      { position: 3, team: TEAMS.BAR, played: 5, won: 2, drawn: 2, lost: 1, goalsFor: 8, goalsAgainst: 5, goalDifference: 3, points: 8 },
      { position: 4, team: TEAMS.PSG, played: 5, won: 2, drawn: 0, lost: 3, goalsFor: 9, goalsAgainst: 10, goalDifference: -1, points: 6 },
      { position: 5, team: TEAMS.BAY, played: 5, won: 1, drawn: 2, lost: 2, goalsFor: 6, goalsAgainst: 8, goalDifference: -2, points: 5 },
      { position: 6, team: TEAMS.MUN, played: 5, won: 0, drawn: 2, lost: 3, goalsFor: 3, goalsAgainst: 11, goalDifference: -8, points: 2 }
    ]
  },
  {
    league: 'Yoama Cup Group',
    leagueCode: 'YOAMACUP',
    table: [
      { position: 1, team: TEAMS.CHE, played: 3, won: 2, drawn: 1, lost: 0, goalsFor: 7, goalsAgainst: 4, goalDifference: 3, points: 7 },
      { position: 2, team: TEAMS.ACM, played: 3, won: 1, drawn: 2, lost: 0, goalsFor: 4, goalsAgainst: 3, goalDifference: 1, points: 5 },
      { position: 3, team: TEAMS.BAY, played: 3, won: 1, drawn: 1, lost: 1, goalsFor: 5, goalsAgainst: 5, goalDifference: 0, points: 4 },
      { position: 4, team: TEAMS.PSG, played: 3, won: 0, drawn: 0, lost: 3, goalsFor: 4, goalsAgainst: 8, goalDifference: -4, points: 0 }
    ]
  }
];

// Interactive news feed (bilingual)
export const FOOTBALL_NEWS: FootballNews[] = [
  {
    id: 'n1',
    titleEn: 'Haaland vs Mbappé: The modern UCL football rivalry takes center stage',
    titleSo: 'Haaland vs Mbappé: Xafiiltanka kubbadda cagta UCL ee casriga ah ayaa safka hore kaga jira',
    summaryEn: 'Analysis of the elite goal scorers heading into the crucial matches of the knockout stages.',
    summarySo: 'Falanqaynta gooldhaliyaasha heerka sare ka hor kulamada muhiimka ah ee wareega reeb-reebka.',
    contentEn: 'The footballing world is witnessing a phenomenal shift from the classic Messi-Ronaldo era to the speed-and-power battle of Erling Haaland and Kylian Mbappé. Statistics show a historic goal-scoring rate for both superstars as they challenge the UCL records. Pundits claim that Yoama Football matches are showcasing some of their best displays.',
    contentSo: 'Dunida kubbadda cagta waxay marag u tahay isbeddel weyn oo ka yimid xilligii caadiga ahaa ee Messi-Ronaldo, loona guuray dagaalka xawaaraha iyo awoodda ee Erling Haaland iyo Kylian Mbappé. Tirokoobyada ayaa muujinaya heerar gooldhalin taariikhi ah labada xiddig ee u tartamaya rikoorada UCL. Khubarada ayaa sheegaya in kulamada Yoama Football ay muujinayaan qaar ka mid ah qaab ciyaareedkoodii ugu fiicnaa.',
    image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=600&auto=format&fit=crop',
    category: 'Analysis',
    date: '2026-05-23',
    readTime: '4 mins'
  },
  {
    id: 'n2',
    titleEn: 'Arsenal Manager Martin Ødegaard praises Saka’s live play-making brilliance',
    titleSo: 'Maamulaha Arsenal Ødegaard oo ammaanay caawinta cajiibka ah ee Bukayo Saka',
    summaryEn: 'Ødegaard highlights Saka’s critical role in their current dominance in Champions League.',
    summarySo: 'Ødegaard wuxuu muujiyay doorka muhiimka ah ee Saka ee hoggaanka ay ku hayaan koobka horyaalada Yurub.',
    contentEn: 'Following Arsenal’s incredible match performance, Ødegaard stated that Bukayo Saka’s versatility and decision making makes him one of the top elite forwards in global football today. He emphasized that team unity is key for clinching the title this year.',
    contentSo: 'Ka dib bandhigii cajiibka ahaa ee Arsenal, Ødegaard wuxuu sheegay in Bukayo Saka kartidiisa iyo go’aan qaadashadiisa ay ka dhigayso mid ka mid ah weeraryahanada ugu fiican aduunka maanta. Wuxuu ku nuuxnuuxsaday in midnimada kooxdu ay fure u tahay ku guuleysiga koobka sanadkan.',
    image: 'https://images.unsplash.com/photo-1540747737956-378724044282?q=80&w=600&auto=format&fit=crop',
    category: 'Champions League',
    date: '2026-05-23',
    readTime: '3 mins'
  },
  {
    id: 'n3',
    titleEn: 'Somalian Football Fans Cheer "Yoama Football" as the Ultimate Live Source',
    titleSo: 'Taageerayaasha Soomaaliyeed oo ku dhawaaqay "Yoama Football" Inay Tahay Isha Ugu Fiican',
    summaryEn: 'How a modern digital platform is changing match day experience inside Mogadishu, Hargeisa and Garowe.',
    summarySo: 'Sida barxad casri ah oo dhijitaal ah ay u beddelayso khibradda maalinta ciyaarta gudaha Muqdisho, Hargeysa iyo Garowe.',
    contentEn: 'Football enthusiasm in Eastern Africa is at an all-time high. Fans in local cafes from Mogadishu to Garowe watch and track updates on Yoama Football, praising the lightning-fast score notifications, live interactive stats, and deep tactical analytics that keep everyone connected.',
    contentSo: 'Xiisaha kubbadda cagta ee Bariga Afrika ayaa taariikhda meeshii ugu sarreysay gaadhay. Taageerayaasha ku sugan maqaaxiyaha Muqdisho ilaa Garowe waxay la socdaan wararkii ugu dambeeyay ee Yoama Football, iyagoo ku ammaanaya ogeysiisyada goolka ee degdega ah, is-tirakoobka tooska ah, iyo falanqayn tactical oo qoto dheer.',
    image: 'https://images.unsplash.com/photo-1518063319789-7217e6706b04?q=80&w=600&auto=format&fit=crop',
    category: 'Somali Football',
    date: '2026-05-22',
    readTime: '5 mins'
  }
];
