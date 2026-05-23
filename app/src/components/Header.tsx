/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Trophy, Tv, Calendar, Search, Languages, Radio, Sparkles, AlertCircle } from 'lucide-react';

interface HeaderProps {
  currentFilter: string;
  setFilter: (filter: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  lang: 'en' | 'so';
  setLang: (lang: 'en' | 'so') => void;
  isSimulating: boolean;
  totalLiveMatchesCount: number;
}

export default function Header({
  currentFilter,
  setFilter,
  searchQuery,
  setSearchQuery,
  lang,
  setLang,
  isSimulating,
  totalLiveMatchesCount
}: HeaderProps) {
  const t = {
    en: {
      searchPlaceholder: "Search matches, leagues, teams...",
      allLeagues: "All Leagues",
      cl: "Champions League",
      epl: "Premier League",
      yoamaCup: "Yoama Cup",
      live: "LIVE",
      tagline: "Live Football Score Hub",
      somali: "Soomaali",
      english: "English",
    },
    so: {
      searchPlaceholder: "Raadi kulamada, horyaalada, kooxaha...",
      allLeagues: "Dhammaan Kulamada",
      cl: "Horyaalada Yurub (CL)",
      epl: "Sirdoonka Ingiriiska (EPL)",
      yoamaCup: "Koobka Yoama",
      live: "TOOS",
      tagline: "Isha Koowaad ee Natiijooyinka Tooska ah",
      somali: "Soomaali",
      english: "English",
    }
  }[lang];

  const leagues = [
    { code: 'ALL', name: t.allLeagues },
    { code: 'CL', name: 'Champions League' },
    { code: 'EPL', name: 'Premier League' },
    { code: 'YOAMACUP', name: 'Yoama Super Cup' },
  ];

  return (
    <header className="relative border-b border-zinc-800 bg-zinc-950/90 backdrop-blur-md sticky top-0 z-50 overflow-hidden">
      {/* Top Banner with ticking stats */}
      <div className="bg-emerald-950/60 border-b border-emerald-900/30 px-4 py-1 flex justify-between items-center text-xs">
        <div className="flex items-center gap-2 text-emerald-400 font-mono">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span>
            {totalLiveMatchesCount} {lang === 'en' ? 'MATCHES LIVE NOW' : 'KULAN OO TOOS AH'}
          </span>
        </div>
        
        <div className="flex items-center gap-4 text-zinc-400 font-mono">
          {isSimulating && (
            <span className="flex items-center gap-1.5 text-amber-400">
              <Sparkles className="h-3 w-3 animate-pulse" />
              <span>{lang === 'en' ? 'Live Match Engine Active' : 'Matoorka Tooska ah Waa Shidan yahay'}</span>
            </span>
          )}
          <span>UTC: 2026-05-23</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Logo & Slogan */}
          <div className="flex items-center justify-between w-full md:w-auto">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center h-11 w-11 rounded-xl bg-gradient-to-br from-emerald-500 via-emerald-600 to-teal-700 shadow-lg shadow-emerald-500/20 text-white font-black text-xl tracking-wider">
                YF
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl md:text-2xl font-black tracking-tight text-white uppercase font-sans">
                    Yoama <span className="text-emerald-400 font-medium">Football</span>
                  </h1>
                  <span className="text-[10px] bg-emerald-500/10 text-emerald-400 font-mono font-medium px-1.5 py-0.5 rounded border border-emerald-500/20">
                    BETA
                  </span>
                </div>
                <p className="text-xs text-zinc-400 tracking-wide mt-0.5">{t.tagline}</p>
              </div>
            </div>

            {/* Language Selection for mobile */}
            <div className="md:hidden flex gap-2">
              <button
                onClick={() => setLang(lang === 'en' ? 'so' : 'en')}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-zinc-700 bg-zinc-900 text-xs text-zinc-300 font-medium hover:bg-zinc-800 transition-all cursor-pointer"
              >
                <Languages className="h-3.5 w-3.5" />
                <span>{lang === 'en' ? 'SO' : 'EN'}</span>
              </button>
            </div>
          </div>

          {/* Search Bar & Actions */}
          <div className="flex flex-1 md:flex-none flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:max-w-xl">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
              <input
                type="text"
                placeholder={t.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-zinc-900/80 border border-zinc-800 text-sm text-zinc-200 pl-10 pr-4 py-2 rounded-xl focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 transition-all font-sans placeholder-zinc-500"
              />
            </div>

            {/* Desktop Language toggle buttons */}
            <div className="hidden md:flex bg-zinc-900 border border-zinc-800/80 p-0.5 rounded-xl">
              <button
                onClick={() => setLang('en')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                  lang === 'en'
                    ? 'bg-emerald-500 text-zinc-950 shadow-md shadow-emerald-500/10'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                English
              </button>
              <button
                onClick={() => setLang('so')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                  lang === 'so'
                    ? 'bg-emerald-500 text-zinc-950 shadow-md shadow-emerald-500/10'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Soomaali
              </button>
            </div>
          </div>

        </div>

        {/* League Horizontal Navigation Scroll */}
        <div className="flex items-center gap-2 mt-4 overflow-x-auto no-scrollbar pb-1 pt-1 border-t border-zinc-900">
          <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-widest mr-2 flex-shrink-0">
            {lang === 'en' ? 'LEAGUES' : 'HORYAALADA'}:
          </span>
          <div className="flex gap-2">
            {leagues.map((leg) => (
              <button
                key={leg.code}
                onClick={() => setFilter(leg.code)}
                className={`px-3.5 py-1.5 text-xs rounded-lg font-medium whitespace-nowrap transition-all cursor-pointer ${
                  currentFilter === leg.code
                    ? 'bg-zinc-100 text-zinc-950 font-semibold'
                    : 'bg-zinc-900/60 border border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
                }`}
              >
                {leg.code === 'YOAMACUP' ? '🏆 ' : ''}
                {leg.code === 'ALL' ? leg.name : leg.code === 'YOAMACUP' ? (lang === 'en' ? 'Yoama Super Cup' : 'Koobka Yoama') : leg.name}
              </button>
            ))}
          </div>
        </div>

      </div>
    </header>
  );
}
