/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Star, Shield, Clock, Tv } from 'lucide-react';
import { Match, Team } from '../types';

interface MatchCardProps {
  key?: string;
  match: Match;
  isSelected: boolean;
  onSelect: () => void;
  onToggleFavorite: (teamId: string) => void;
  favoritedTeams: string[];
  lang: 'en' | 'so';
}

// Custom modern SVG Shield Emblem Component based on Team configuration
export function TeamEmblem({ team, size = 'md' }: { team: Team; size?: 'sm' | 'md' | 'lg' }) {
  const sizeClasses = {
    sm: 'w-6 h-6 text-[9px]',
    md: 'w-10 h-10 text-xs',
    lg: 'w-14 h-14 text-lg'
  }[size];

  // Derive simple background gradients for visual flair
  const isWhite = team.color.includes('neutral-100');
  const bgStyle = isWhite ? 'bg-zinc-800' : team.color;

  return (
    <div className={`relative ${sizeClasses} flex items-center justify-center rounded-xl p-0.5 shadow-md border border-zinc-800 bg-zinc-950`}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full text-zinc-800 opacity-20">
        <path d="M50 5 L90 25 V65 C90 85 50 95 50 95 C50 95 10 85 10 65 V25 Z" fill="currentColor" />
      </svg>
      {/* Dynamic central shield design */}
      <div className={`w-full h-full rounded-lg flex flex-col items-center justify-center font-bold tracking-tight text-white uppercase ${bgStyle} transform transition-all duration-300 hover:scale-105 overflow-hidden border border-zinc-700/20`}>
        <span className="z-10 text-[10px] sm:text-xs tracking-wider opacity-90">{team.shortName}</span>
        {/* Subtle decorative strip */}
        <div className="absolute bottom-0 h-1 w-1/3 rounded-full bg-white/40"></div>
      </div>
    </div>
  );
}

export default function MatchCard({
  match,
  isSelected,
  onSelect,
  onToggleFavorite,
  favoritedTeams,
  lang
}: MatchCardProps) {
  const isLive = match.status === 'LIVE';
  const isUpcoming = match.status === 'UPCOMING';
  const isFT = match.status === 'FT';

  const isHomeFavorite = favoritedTeams.includes(match.homeTeam.id);
  const isAwayFavorite = favoritedTeams.includes(match.awayTeam.id);

  // League display name translation
  const getLeagueName = (leagueCode: string, name: string) => {
    if (leagueCode === 'YOAMACUP') {
      return lang === 'en' ? 'Yoama Super Cup' : 'Koobka Yoama';
    }
    return name;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      whileHover={{ scale: 1.01 }}
      className={`relative rounded-2xl border transition-all duration-300 overflow-hidden cursor-pointer ${
        isSelected
          ? 'bg-zinc-900 border-emerald-500/50 shadow-lg shadow-emerald-500/5'
          : 'bg-zinc-950 border-zinc-900 hover:border-zinc-800 hover:bg-zinc-900/40'
      }`}
      onClick={onSelect}
    >
      {/* Top bar indicating League and Star Status */}
      <div className="flex items-center justify-between px-4 py-2 bg-zinc-900/50 border-b border-zinc-900 text-[11px] font-mono text-zinc-400">
        <div className="flex items-center gap-1.5 font-sans font-medium">
          <span className="text-zinc-500">🏆</span>
          <span>{getLeagueName(match.leagueCode, match.league)}</span>
        </div>
        
        {/* Date / Status Banner */}
        <div className="flex items-center gap-2">
          {isLive && (
            <span className="flex items-center gap-1 bg-red-500/10 text-red-500 border border-red-500/20 px-1.5 py-0.5 rounded-full text-[10px] font-bold tracking-wide animate-pulse">
              <span className="h-1.5 w-1.5 rounded-full bg-red-500"></span>
              LIVE
            </span>
          )}
          {isFT && (
            <span className="bg-zinc-800 text-zinc-400 px-1.5 py-0.5 rounded text-[10px] font-bold">
              FT
            </span>
          )}
          {isUpcoming && (
            <span className="bg-emerald-950/40 text-emerald-400 border border-emerald-500/10 px-1.5 py-0.5 rounded text-[10px] font-bold font-mono">
              {match.time}
            </span>
          )}
        </div>
      </div>

      {/* Main Scoreboard Area */}
      <div className="p-4 md:p-5 flex items-center justify-between gap-3">
        
        {/* Home Team */}
        <div className="flex flex-col items-center justify-center flex-1 text-center group">
          <div className="relative">
            <TeamEmblem team={match.homeTeam} size="md" />
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleFavorite(match.homeTeam.id);
              }}
              className={`absolute -top-1.5 -right-1.5 p-1 rounded-full cursor-pointer transition-all ${
                isHomeFavorite 
                  ? 'bg-amber-500 text-zinc-950 shadow-md' 
                  : 'bg-zinc-900/80 border border-zinc-800 text-zinc-500 hover:text-amber-400'
              }`}
            >
              <Star className="h-3 w-3 fill-current" />
            </button>
          </div>
          <span className={`mt-2.5 text-xs md:text-sm font-semibold tracking-tight transition-all ${
            isHomeFavorite ? 'text-amber-400' : 'text-zinc-300 group-hover:text-zinc-100'
          }`}>
            {match.homeTeam.name}
          </span>
          <span className="text-[10px] text-zinc-500 font-mono mt-0.5 tracking-wider">
            HOME
          </span>
        </div>

        {/* Score and Center Info */}
        <div className="flex flex-col items-center justify-center px-2 min-w-[90px]">
          {isUpcoming ? (
            <div className="flex flex-col items-center gap-1.5">
              <span className="text-zinc-500 text-xs font-mono tracking-wider uppercase">
                {lang === 'en' ? 'VS' : 'WAA'}
              </span>
              <span className="text-[10px] text-zinc-500 font-mono text-center">
                {match.date === '2026-05-23' ? (lang === 'en' ? 'Today' : 'Maanta') : match.date}
              </span>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-1">
              <div className="flex items-center gap-2.5">
                <span className={`text-2xl md:text-3xl font-black tracking-tight font-mono ${isLive ? 'text-emerald-400' : 'text-zinc-300'}`}>
                  {match.homeScore}
                </span>
                <span className="text-zinc-600 font-semibold text-lg">-</span>
                <span className={`text-2xl md:text-3xl font-black tracking-tight font-mono ${isLive ? 'text-emerald-400' : 'text-zinc-300'}`}>
                  {match.awayScore}
                </span>
              </div>
              
              {isLive && (
                <div className="flex flex-col items-center">
                  <span className="text-[11px] font-bold text-emerald-400 font-mono flex items-center gap-1.5 animate-pulse">
                    <Clock className="h-3.5 w-3.5 animate-spin duration-1000" />
                    {match.minute}'
                  </span>
                  <span className="text-[9px] text-zinc-500 font-mono uppercase tracking-widest mt-0.5 animate-pulse">
                    {lang === 'en' ? 'ACTIVE' : 'SOCOTA'}
                  </span>
                </div>
              )}
              {isFT && (
                <span className="text-[10px] text-zinc-500 font-mono tracking-wider font-semibold uppercase">
                  {lang === 'en' ? 'FINAL' : 'DHAMAAD'}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Away Team */}
        <div className="flex flex-col items-center justify-center flex-1 text-center group">
          <div className="relative">
            <TeamEmblem team={match.awayTeam} size="md" />
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleFavorite(match.awayTeam.id);
              }}
              className={`absolute -top-1.5 -right-1.5 p-1 rounded-full cursor-pointer transition-all ${
                isAwayFavorite 
                  ? 'bg-amber-500 text-zinc-950 shadow-md' 
                  : 'bg-zinc-900/80 border border-zinc-800 text-zinc-500 hover:text-amber-400'
              }`}
            >
              <Star className="h-3 w-3 fill-current" />
            </button>
          </div>
          <span className={`mt-2.5 text-xs md:text-sm font-semibold tracking-tight transition-all ${
            isAwayFavorite ? 'text-amber-400' : 'text-zinc-300 group-hover:text-zinc-100'
          }`}>
            {match.awayTeam.name}
          </span>
          <span className="text-[10px] text-zinc-500 font-mono mt-0.5 tracking-wider">
            AWAY
          </span>
        </div>

      </div>

      {/* Bottom ticker (latest commentary snippet if Live) */}
      {isLive && match.commentary.length > 0 && (
        <div className="px-4 py-2.5 bg-zinc-900/35 border-t border-zinc-900 text-[11px] leading-relaxed flex items-center gap-2 text-zinc-400 font-sans">
          <span className="font-bold text-emerald-400 shrink-0 font-mono">
            {match.commentary[0].minute}'
          </span>
          <span className="truncate">
            {lang === 'en' ? match.commentary[0].textEn : match.commentary[0].textSo}
          </span>
        </div>
      )}
    </motion.div>
  );
}
