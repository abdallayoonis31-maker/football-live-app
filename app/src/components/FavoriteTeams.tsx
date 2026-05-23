/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Star, Heart, Activity } from 'lucide-react';
import { Team } from '../types';
import { TEAMS } from '../data';
import { TeamEmblem } from './MatchCard';

interface FavoriteTeamsProps {
  favoritedTeams: string[];
  onToggleFavorite: (teamId: string) => void;
  lang: 'en' | 'so';
}

export default function FavoriteTeams({
  favoritedTeams,
  onToggleFavorite,
  lang
}: FavoriteTeamsProps) {
  const t = {
    en: {
      title: "My Favorite Clubs",
      subtitle: "Pin teams to get target scores & push goals alerts first!",
      favoritedCount: "teams pinned",
      allTeams: "Full Club List"
    },
    so: {
      title: "Kooxahayga Gacanta",
      subtitle: "Ogow dhibcaha iyo ogeysiiska goolasha kooxda aad taageerto!",
      favoritedCount: "kooxood la pin gareeyey",
      allTeams: "Liiska Dhamaan"
    }
  }[lang];

  const teamList = Object.values(TEAMS);

  return (
    <div className="bg-zinc-950 p-5 rounded-2xl border border-zinc-900 shadow-md">
      
      {/* Mini Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-900 pb-3 mb-4">
        <div>
          <div className="flex items-center gap-2">
            <Heart className="h-4 w-4 text-emerald-400 fill-current" />
            <h3 className="text-xs md:text-sm font-bold text-zinc-100 uppercase tracking-tight font-sans">
              {t.title}
            </h3>
          </div>
          <p className="text-[10px] md:text-xs text-zinc-500 font-sans mt-0.5">
            {t.subtitle}
          </p>
        </div>

        <span className="text-[10px] bg-amber-500/10 text-amber-400 border border-amber-500/15 py-1 px-2 rounded-lg font-mono font-bold shrink-0 self-start sm:self-center">
          ⭐ {favoritedTeams.length} {t.favoritedCount}
        </span>
      </div>

      {/* Roster of Clubs */}
      <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-1">
        {teamList.map((team) => {
          const isFav = favoritedTeams.includes(team.id);

          return (
            <button
              key={team.id}
              onClick={() => onToggleFavorite(team.id)}
              className={`relative flex flex-col items-center p-2.5 rounded-xl border transition-all hover:scale-[1.03] cursor-pointer min-w-[76px] ${
                isFav 
                  ? 'bg-zinc-900/60 border-amber-500/40 text-amber-400 font-bold shadow-md shadow-amber-500/2' 
                  : 'bg-zinc-950 border-zinc-900 hover:bg-zinc-900/40 hover:border-zinc-800 text-zinc-400'
              }`}
            >
              <TeamEmblem team={team} size="sm" />
              
              <span className="text-[10px] font-semibold mt-2 text-center tracking-tight truncate max-w-[64px]">
                {team.name}
              </span>

              {/* Minimalist dot indicator */}
              {isFav && (
                <span className="absolute top-1 right-1 h-3 w-3 bg-amber-500 rounded-full flex items-center justify-center border border-zinc-950">
                  <Star className="h-1.5 w-1.5 text-zinc-950 fill-current" />
                </span>
              )}
            </button>
          );
        })}
      </div>

    </div>
  );
}
