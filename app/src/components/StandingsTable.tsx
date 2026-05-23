/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Trophy, ArrowUpRight } from 'lucide-react';
import { LeagueStandings } from '../types';
import { TeamEmblem } from './MatchCard';

interface StandingsTableProps {
  standings: LeagueStandings[];
  activeLeagueCode: string;
  lang: 'en' | 'so';
  onSelectTeam?: (teamId: string) => void;
}

export default function StandingsTable({
  standings,
  activeLeagueCode,
  lang,
  onSelectTeam
}: StandingsTableProps) {
  const t = {
    en: {
      title: "League Standings",
      pos: "Pos",
      team: "Team",
      p: "P",
      w: "W",
      d: "D",
      l: "L",
      gd: "GD",
      pts: "Pts",
      clZone: "Champions League Qualification",
      relegationZone: "Relegation Danger",
    },
    so: {
      title: "Kala Horreynta Kooxaha",
      pos: "K",
      team: "Kooxda",
      p: "C",
      w: "B",
      d: "J",
      l: "H",
      gd: "FG",
      pts: "Dh",
      clZone: "Booska Isreeb-reebka UCL",
      relegationZone: "Khatarta Shaxda Hoose",
    }
  }[lang];

  // If active filter is not set or ALL, default to showing Champions League standing
  const codeToFind = activeLeagueCode === 'ALL' ? 'CL' : activeLeagueCode;
  const currentStanding = standings.find(s => s.leagueCode === codeToFind) || standings[0];

  if (!currentStanding) return null;

  return (
    <div className="bg-zinc-950 rounded-2xl border border-zinc-900 overflow-hidden shadow-lg">
      
      {/* Table Header */}
      <div className="px-5 py-4 bg-zinc-900/40 border-b border-zinc-900 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Trophy className="h-4 w-4 text-emerald-400" />
          <h3 className="text-sm font-bold text-zinc-100 tracking-tight font-sans">
            {lang === 'en' 
              ? `${currentStanding.league} Table`
              : `Kala Horreynta ${currentStanding.leagueCode === 'YOAMACUP' ? 'Koobka Yoama' : 'UCL'}`}
          </h3>
        </div>
        
        <span className="text-[10px] font-mono font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
          {currentStanding.leagueCode}
        </span>
      </div>

      {/* Standings Grid */}
      <div className="overflow-x-auto no-scrollbar">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-zinc-900 text-[10px] md:text-xs font-mono text-zinc-500 uppercase bg-zinc-950/40">
              <th className="py-3 px-4 font-semibold text-center w-10">{t.pos}</th>
              <th className="py-3 px-2 font-semibold">{t.team}</th>
              <th className="py-3 px-2 font-semibold text-center w-10">{t.p}</th>
              <th className="py-3 px-2 font-semibold text-center w-10">{t.w}</th>
              <th className="py-3 px-2 font-semibold text-center w-10">{t.d}</th>
              <th className="py-3 px-2 font-semibold text-center w-10">{t.l}</th>
              <th className="py-3 px-2 font-semibold text-center w-12">{t.gd}</th>
              <th className="py-3 px-4 font-bold text-center w-12 text-emerald-400">{t.pts}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-900/60">
            {currentStanding.table.map((row) => {
              // Highlight conditions
              const isCLQualification = row.position <= 2;
              const isRelegation = row.position >= 5 && currentStanding.leagueCode === 'CL';

              return (
                <motion.tr
                  key={row.team.id}
                  whileHover={{ backgroundColor: "rgba(255, 255, 255, 0.02)" }}
                  className="transition-colors group cursor-pointer"
                  onClick={() => onSelectTeam && onSelectTeam(row.team.id)}
                >
                  {/* Position number with Qualification border markers */}
                  <td className="py-3.5 px-4 text-center font-mono font-bold text-xs">
                    <div className="flex items-center justify-center">
                      <span className={`inline-flex items-center justify-center h-5 w-5 rounded ${
                        isCLQualification 
                          ? 'bg-emerald-550/15 text-emerald-400 border border-emerald-500/20' 
                          : isRelegation
                          ? 'bg-red-500/10 text-red-500 border border-red-500/20'
                          : 'text-zinc-400'
                      }`}>
                        {row.position}
                      </span>
                    </div>
                  </td>

                  {/* Team Emblem & Name */}
                  <td className="py-3.5 px-2">
                    <div className="flex items-center gap-2.5">
                      <TeamEmblem team={row.team} size="sm" />
                      <div>
                        <span className="text-xs md:text-sm font-semibold text-zinc-200 group-hover:text-white transition-colors block">
                          {row.team.name}
                        </span>
                        <span className="text-[9px] text-zinc-500 font-mono tracking-wider md:hidden uppercase">
                          {row.team.shortName}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* Stats columns */}
                  <td className="py-3.5 px-2 text-center font-mono text-xs text-zinc-400">{row.played}</td>
                  <td className="py-3.5 px-2 text-center font-mono text-xs text-zinc-400">{row.won}</td>
                  <td className="py-3.5 px-2 text-center font-mono text-xs text-zinc-400">{row.drawn}</td>
                  <td className="py-3.5 px-2 text-center font-mono text-xs text-zinc-400">{row.lost}</td>
                  
                  {/* Goal Difference */}
                  <td className={`py-3.5 px-2 text-center font-mono text-xs ${
                    row.goalDifference > 0 ? 'text-emerald-400 font-semibold' : row.goalDifference < 0 ? 'text-red-400' : 'text-zinc-500'
                  }`}>
                    {row.goalDifference > 0 ? `+${row.goalDifference}` : row.goalDifference}
                  </td>

                  {/* Points */}
                  <td className="py-3.5 px-4 text-center font-mono font-black text-sm text-zinc-100 bg-zinc-900/10 group-hover:bg-zinc-900/30 transition-colors">
                    {row.points}
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Legend / Info footer for table */}
      <div className="px-4 py-3 bg-zinc-900/20 border-t border-zinc-900 flex flex-col sm:flex-row gap-2.5 sm:items-center justify-between text-[10px] text-zinc-500 font-mono">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded bg-emerald-500 opacity-60"></span>
          <span>{t.clZone}</span>
        </div>
        
        {currentStanding.leagueCode === 'CL' && (
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded bg-red-500 opacity-60"></span>
            <span>{t.relegationZone}</span>
          </div>
        )}
      </div>

    </div>
  );
}
