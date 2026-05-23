import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

const FOOTBALL_API_KEY = process.env.FOOTBALL_API_KEY || 'dee7789a214f42a783cf67b7d3956dc2';

// -----------------------------------------------------------------
// FALLBACK STATIC DATABASE (Active if Live API query limit is hit or empty)
// -----------------------------------------------------------------
const FALLBACK_TEAMS = {
  ARS: { id: 'ARS', name: 'Arsenal', shortName: 'ARS', color: 'bg-red-600', secondaryColor: '#EF4444' },
  RMA: { id: 'RMA', name: 'Real Madrid', shortName: 'RMA', color: 'bg-neutral-100 text-slate-900 border-zinc-300', secondaryColor: '#00529F' },
  BAR: { id: 'BAR', name: 'Barcelona', shortName: 'FCB', color: 'bg-indigo-805', secondaryColor: '#A50044' },
  MUN: { id: 'MUN', name: 'Manchester United', shortName: 'MUN', color: 'bg-red-700', secondaryColor: '#DA291C' },
  MCI: { id: 'MCI', name: 'Manchester City', shortName: 'MCI', color: 'bg-sky-400', secondaryColor: '#6CABDD' },
  LIV: { id: 'LIV', name: 'Liverpool', shortName: 'LIV', color: 'bg-red-800', secondaryColor: '#C8102E' },
  CHE: { id: 'CHE', name: 'Chelsea', shortName: 'CHE', color: 'bg-blue-700', secondaryColor: '#034694' },
  ACM: { id: 'ACM', name: 'AC Milan', shortName: 'ACM', color: 'bg-amber-950', secondaryColor: '#FB090B' },
  BAY: { id: 'BAY', name: 'Bayern Munich', shortName: 'FCB', color: 'bg-red-600', secondaryColor: '#DC052D' },
  PSG: { id: 'PSG', name: 'Paris Saint-Germain', shortName: 'PSG', color: 'bg-blue-900', secondaryColor: '#004170' },
};

const FALLBACK_MATCHES = [
  {
    id: 'api-sim-1',
    homeTeam: FALLBACK_TEAMS.ARS,
    awayTeam: FALLBACK_TEAMS.RMA,
    homeScore: 2,
    awayScore: 1,
    status: 'LIVE',
    minute: 74,
    league: 'Champions League',
    leagueCode: 'CL',
    date: new Date().toISOString().substring(0, 10),
    time: '20:00',
    stats: {
      possession: [55, 45],
      shots: [14, 9],
      shotsOnTarget: [7, 4],
      fouls: [9, 11],
      corners: [6, 4],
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
    lineupHome: [],
    lineupAway: []
  },
  {
    id: 'api-sim-2',
    homeTeam: FALLBACK_TEAMS.BAR,
    awayTeam: FALLBACK_TEAMS.MUN,
    homeScore: 0,
    awayScore: 0,
    status: 'LIVE',
    minute: 18,
    league: 'Champions League',
    leagueCode: 'CL',
    date: new Date().toISOString().substring(0, 10),
    time: '20:00',
    stats: {
      possession: [63, 37],
      shots: [4, 1],
      shotsOnTarget: [2, 0],
      fouls: [2, 5],
      corners: [3, 1],
      offsides: [0, 1],
      yellowCards: [0, 1],
      redCards: [0, 0]
    },
    commentary: [
      { id: 'c2_2', minute: 8, type: 'YELLOW_CARD', textEn: 'Yellow card for Lisandro Martínez after a heavy tackle on Lamine Yamal.', textSo: 'Kaadhka jaallaha ah ee Lisandro Martínez kadib taakal xooggan oo uu u gaystay Lamine Yamal.' },
      { id: 'c2_1', minute: 3, type: 'CHANCE', textEn: 'Close call! Lamine Yamal cuts inside and shoots, but it whistles past the post.', textSo: 'Aad u dhow! Lamine Yamal ayaa gudaha u soo gooyay oo toogtay, laakiin waxay dhaaftay birta.' },
      { id: 'c2_0', minute: 1, type: 'KICKOFF', textEn: 'Kickoff! Match kicked off in Barcelona at the Camp Nou.', textSo: 'Ciyaartu waxay ka bilaabatay Barcelona garoonka Camp Nou.' }
    ],
    lineupHome: [],
    lineupAway: []
  },
  {
    id: 'api-sim-3',
    homeTeam: FALLBACK_TEAMS.MCI,
    awayTeam: FALLBACK_TEAMS.LIV,
    homeScore: 0,
    awayScore: 0,
    status: 'UPCOMING',
    minute: 0,
    league: 'Premier League',
    leagueCode: 'PL',
    date: new Date().toISOString().substring(0, 10),
    time: '18:30',
    stats: { possession: [0, 0], shots: [0, 0], shotsOnTarget: [0, 0], fouls: [0, 0], corners: [0, 0], offsides: [0, 0], yellowCards: [0, 0], redCards: [0, 0] },
    commentary: [],
    lineupHome: [],
    lineupAway: []
  }
];

const FALLBACK_STANDINGS = [
  {
    league: 'Premier League',
    leagueCode: 'PL',
    table: [
      { position: 1, team: FALLBACK_TEAMS.MCI, played: 28, won: 20, drawn: 5, lost: 3, goalsFor: 68, goalsAgainst: 28, goalDifference: 40, points: 65 },
      { position: 2, team: FALLBACK_TEAMS.LIV, played: 28, won: 19, drawn: 6, lost: 3, goalsFor: 65, goalsAgainst: 25, goalDifference: 40, points: 63 },
      { position: 3, team: FALLBACK_TEAMS.ARS, played: 28, won: 19, drawn: 5, lost: 4, goalsFor: 70, goalsAgainst: 24, goalDifference: 46, points: 62 },
      { position: 4, team: FALLBACK_TEAMS.CHE, played: 28, won: 14, drawn: 7, lost: 7, goalsFor: 52, goalsAgainst: 39, goalDifference: 13, points: 49 },
      { position: 5, team: FALLBACK_TEAMS.MUN, played: 28, won: 13, drawn: 5, lost: 10, goalsFor: 44, goalsAgainst: 38, goalDifference: 6, points: 44 }
    ]
  }
];

// Helper to resolve colors dynamically
const getTeamColors = (tla: string) => {
  const colors: Record<string, { color: string; secondaryColor: string }> = {
    'ARS': { color: 'bg-red-600', secondaryColor: '#EF4444' },
    'RMA': { color: 'bg-neutral-100 text-slate-900 border-zinc-300', secondaryColor: '#00529F' },
    'FCB': { color: 'bg-indigo-805', secondaryColor: '#A50044' },
    'BAR': { color: 'bg-indigo-805', secondaryColor: '#A50044' },
    'MUN': { color: 'bg-red-700', secondaryColor: '#DA291C' },
    'MCI': { color: 'bg-sky-450', secondaryColor: '#6CABDD' },
    'LIV': { color: 'bg-red-800', secondaryColor: '#C8102E' },
    'CHE': { color: 'bg-blue-700', secondaryColor: '#034694' },
    'ACM': { color: 'bg-amber-950', secondaryColor: '#FB090B' },
    'BAY': { color: 'bg-red-600', secondaryColor: '#DC052D' },
    'PSG': { color: 'bg-blue-900', secondaryColor: '#004170' },
  };
  return colors[tla] || { color: 'bg-zinc-800 text-zinc-200', secondaryColor: '#4B5563' };
};

const mapTeam = (apiTeam: any) => {
  const tla = apiTeam.tla || apiTeam.name?.substring(0, 3).toUpperCase() || 'TEM';
  const customColors = getTeamColors(tla);
  return {
    id: tla,
    name: apiTeam.name || 'Team Name',
    shortName: apiTeam.shortName || tla,
    logoUrl: apiTeam.crest || undefined,
    color: customColors.color,
    secondaryColor: customColors.secondaryColor
  };
};

const mapStatus = (apiStatus: string): 'LIVE' | 'UPCOMING' | 'FT' => {
  if (['IN_PLAY', 'PAUSED', 'LIVE'].includes(apiStatus)) return 'LIVE';
  if (['FINISHED', 'AWARDED', 'FT'].includes(apiStatus)) return 'FT';
  return 'UPCOMING';
};

const generateMockStats = (homeScore: number, awayScore: number): any => {
  const basePossession = 42 + Math.floor(Math.random() * 17); // 42-59%
  const homeShots = homeScore * 3 + Math.floor(Math.random() * 6) + 3;
  const awayShots = awayScore * 3 + Math.floor(Math.random() * 6) + 3;
  return {
    possession: [basePossession, 100 - basePossession],
    shots: [homeShots, awayShots],
    shotsOnTarget: [
      Math.max(homeScore, Math.floor(homeShots * 0.45)),
      Math.max(awayScore, Math.floor(awayShots * 0.45))
    ],
    fouls: [Math.floor(Math.random() * 7) + 6, Math.floor(Math.random() * 7) + 6],
    corners: [Math.floor(Math.random() * 5) + 2, Math.floor(Math.random() * 5) + 2],
    offsides: [Math.floor(Math.random() * 3), Math.floor(Math.random() * 3)],
    yellowCards: [Math.floor(Math.random() * 2), Math.floor(Math.random() * 2)],
    redCards: [0, 0]
  };
};

const generateCommentary = (homeTeamName: string, awayTeamName: string, homeScore: number, awayScore: number, status: string, scoreMatchesPlayedTime: number = 0) => {
  const comments: any[] = [];
  const currentMinute = scoreMatchesPlayedTime > 0 ? scoreMatchesPlayedTime : (status === 'FINISHED' ? 90 : 35);

  comments.push({
    id: `live_ko_${homeTeamName}_${awayTeamName}`,
    minute: 1,
    type: 'KICKOFF',
    textEn: `The match gets underway! The stadium is packed to capacity for this giant clash between ${homeTeamName} and ${awayTeamName}.`,
    textSo: `Ciyaarta ayaa si xamaasad leh ku bilaabatay! Garoonku wuxuu la ciir-ciirayaa taageerayaasha kulanka weyn ee u dhexeeya ${homeTeamName} iyo ${awayTeamName}.`
  });

  if (homeScore > 0) {
    comments.push({
      id: `live_hgoal_${homeTeamName}_${awayTeamName}`,
      minute: Math.min(Math.floor(currentMinute * 0.4) + 1, 85),
      type: 'GOAL',
      textEn: `GOAL! Beautiful finish by ${homeTeamName}! Superb teamwork opens up the opponent's defensive lines.`,
      textSo: `GOOOL Qurux badan! ${homeTeamName} ayaa hogaanka kula wareegtay kubad si qurux badan loo soo agaasimay.`
    });
  }

  if (awayScore > 0) {
    comments.push({
      id: `live_agoal_${homeTeamName}_${awayTeamName}`,
      minute: Math.min(Math.floor(currentMinute * 0.7) + 2, 88),
      type: 'GOAL',
      textEn: `GOAL scored! ${awayTeamName} shows outstanding precision to slots it past the keeper.`,
      textSo: `GOOL! ${awayTeamName} ayaa u jawaabtay si degdeg ah iyagoo kubad dhulka ah ku toogtay goolka.`
    });
  }

  comments.sort((a, b) => b.minute - a.minute);

  if (status === 'FINISHED') {
    comments.unshift({
      id: `live_ft_${homeTeamName}_${awayTeamName}`,
      minute: 90,
      type: 'FULLTIME',
      textEn: `The referee signals the end of matches! Solid final efforts concluded. Final Score: ${homeTeamName} ${homeScore} - ${awayScore} ${awayTeamName}.`,
      textSo: `Hiriiriga dhamaadka halkan ayuu ka yeeray! Bandhig faneed qiimo badan oo soo dhamaaday: ${homeTeamName} ${homeScore} - ${awayScore} ${awayTeamName}.`
    });
  }

  return comments;
};

// -----------------------------------------------------------------
// EXPRESS ROUTERS & ENDPOINTS
// -----------------------------------------------------------------

// API: fetch live matches from football-data.org proxy
app.get('/api/matches', async (req, res) => {
  try {
    console.log('[API] Querying live matches...');
    const response = await fetch('https://api.football-data.org/v4/matches', {
      headers: {
        'X-Auth-Token': FOOTBALL_API_KEY
      }
    });

    if (!response.ok) {
      throw new Error(`Failed to query API: status ${response.status}`);
    }

    const data: any = await response.json();
    if (!data.matches || !Array.isArray(data.matches)) {
      throw new Error("Invalid schema returned from api.football-data.org");
    }

    if (data.matches.length === 0) {
      console.log('[API] No live matches scheduled for today. Serving simulator sandbox database fallback.');
      return res.json({
        matches: FALLBACK_MATCHES,
        source: 'Simulated Data Pool',
        isLiveAPI: false
      });
    }

    // Map matches to internal types.ts types!
    const mappedMatches = data.matches.map((m: any) => {
      const homeTeam = mapTeam(m.homeTeam);
      const awayTeam = mapTeam(m.awayTeam);
      const hScore = m.score?.fullTime?.home !== null ? m.score.fullTime.home : 0;
      const aScore = m.score?.fullTime?.away !== null ? m.score.fullTime.away : 0;
      const matchStatus = mapStatus(m.status);

      // Guess minute for LIVE
      let elapsedMinute = 0;
      if (matchStatus === 'LIVE') {
        const utcDateStr = m.utcDate;
        if (utcDateStr) {
          const startTime = new Date(utcDateStr).getTime();
          const elapsedMs = Date.now() - startTime;
          const elapsedMins = Math.floor(elapsedMs / 1000 / 60);
          elapsedMinute = Math.min(90, Math.max(1, elapsedMins));
        } else {
          elapsedMinute = 45;
        }
      } else if (matchStatus === 'FT') {
        elapsedMinute = 90;
      }

      return {
        id: String(m.id || Date.now() + Math.random()),
        homeTeam,
        awayTeam,
        homeScore: hScore,
        awayScore: aScore,
        status: matchStatus,
        minute: elapsedMinute,
        league: m.competition?.name || 'Football World',
        leagueCode: m.competition?.code || 'PL',
        date: m.utcDate?.substring(0, 10) || '2026-05-23',
        time: m.utcDate ? m.utcDate.substring(11, 16) : '20:00',
        stats: generateMockStats(hScore, aScore),
        commentary: generateCommentary(homeTeam.name, awayTeam.name, hScore, aScore, m.status, elapsedMinute),
        lineupHome: [],
        lineupAway: []
      };
    });

    return res.json({
      matches: mappedMatches,
      source: 'api.football-data.org',
      isLiveAPI: true
    });

  } catch (error: any) {
    console.warn(`[Proxy Fallback Exception] Serving simulation database because: ${error.message}`);
    return res.json({
      matches: FALLBACK_MATCHES,
      source: 'Simulated Sandbox Pool (Fallback)',
      isLiveAPI: false,
      errorMsg: error.message
    });
  }
});

// API: fetch standings proxy
app.get('/api/standings', async (req, res) => {
  try {
    console.log('[API] Fetching real standings...');
    // Fetch PL (Premier League) standing as typical default
    const url = 'https://api.football-data.org/v4/competitions/PL/standings';
    const response = await fetch(url, {
      headers: {
        'X-Auth-Token': FOOTBALL_API_KEY
      }
    });

    if (!response.ok) {
      throw new Error(`Standing call failed: status ${response.status}`);
    }

    const data: any = await response.json();
    const tableData = data.standings?.[0]?.table;
    if (!tableData || !Array.isArray(tableData)) {
      throw new Error("Invalid standings structure returned");
    }

    // Map standins to StandingsRow[]
    const mappedTable = tableData.slice(0, 12).map((row: any) => {
      return {
        position: row.position,
        team: mapTeam(row.team),
        played: row.playedGames || 0,
        won: row.won || 0,
        drawn: row.draw || 0,
        lost: row.lost || 0,
        goalsFor: row.goalsFor || 0,
        goalsAgainst: row.goalsAgainst || 0,
        goalDifference: row.goalDifference || 0,
        points: row.points || 0
      };
    });

    return res.json({
      standings: [
        {
          league: data.competition?.name || 'Premier League',
          leagueCode: 'PL',
          table: mappedTable
        }
      ],
      source: 'api.football-data.org',
      isLiveAPI: true
    });

  } catch (error: any) {
    console.warn(`[Proxy Standings Failure] Serving static fallback database: ${error.message}`);
    return res.json({
      standings: FALLBACK_STANDINGS,
      source: 'Static Database (Fallback)',
      isLiveAPI: false,
      errorMsg: error.message
    });
  }
});

// -----------------------------------------------------------------
// DEV / PROD SERVER BOOTSTRAPPING
// -----------------------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Yoama Football Live Server] Active on port ${PORT}`);
  });
}

startServer();
