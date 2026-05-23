/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type MatchStatus = 'LIVE' | 'UPCOMING' | 'FT';

export interface Team {
  id: string;
  name: string;
  shortName: string;
  logoUrl?: string;
  color: string; // Tailwind hex color or color class
  secondaryColor: string;
}

export interface Player {
  id: string;
  name: string;
  position: 'GK' | 'DEF' | 'MID' | 'FWD';
  number: number;
  rating: number; // e.g., 8.2
}

export interface CommentaryEvent {
  id: string;
  minute: number;
  type: 'GOAL' | 'YELLOW_CARD' | 'RED_CARD' | 'FOUL' | 'CHANCE' | 'KICKOFF' | 'FULLTIME' | 'CORNER';
  textEn: string;
  textSo: string;
}

export interface MatchStats {
  possession: [number, number];
  shots: [number, number];
  shotsOnTarget: [number, number];
  fouls: [number, number];
  corners: [number, number];
  offsides: [number, number];
  yellowCards: [number, number];
  redCards: [number, number];
}

export interface Match {
  id: string;
  homeTeam: Team;
  awayTeam: Team;
  homeScore: number;
  awayScore: number;
  status: MatchStatus;
  minute: number; // For LIVE matches
  league: string; // "Premier League", "La Liga", "Serie A", "Champions League"
  leagueCode: string; // "EPL", "LAL", "CL", "SERA"
  date: string;
  time: string;
  stats: MatchStats;
  commentary: CommentaryEvent[];
  lineupHome: Player[];
  lineupAway: Player[];
}

export interface StandingsRow {
  position: number;
  team: Team;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
}

export interface LeagueStandings {
  league: string;
  leagueCode: string;
  table: StandingsRow[];
}

export interface FootballNews {
  id: string;
  titleEn: string;
  titleSo: string;
  summaryEn: string;
  summarySo: string;
  contentEn: string;
  contentSo: string;
  image: string;
  date: string;
  category: string;
  readTime: string;
}
