/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, BarChart3, Radio, Plus, Play, Pause, AlertTriangle, 
  Sparkles, Check, ChevronDown, Award, Trash2, HelpCircle 
} from 'lucide-react';
import { Match, Player, CommentaryEvent } from '../types';
import { TeamEmblem } from './MatchCard';

interface MatchDetailProps {
  match: Match;
  onSimulateEvent: (matchId: string, eventType: 'GOAL' | 'YELLOW_CARD' | 'RED_CARD' | 'CHANCE' | 'CORNER' | 'FOUL') => void;
  onFastForward: (matchId: string) => void;
  lang: 'en' | 'so';
  isEngineActive: boolean;
  onToggleEngine: () => void;
}

type TabType = 'commentary' | 'stats' | 'lineups';

export default function MatchDetail({
  match,
  onSimulateEvent,
  onFastForward,
  lang,
  isEngineActive,
  onToggleEngine
}: MatchDetailProps) {
  const [activeTab, setActiveTab] = useState<TabType>('commentary');

  const t = {
    en: {
      stats: "Match Stats",
      commentary: "Live Commentary",
      lineups: "Lineups",
      possession: "Possession",
      shots: "Total Shots",
      shotsOnTarget: "Shots on Target",
      fouls: "Fouls Committed",
      corners: "Corners",
      offsides: "Offsides",
      yellowCards: "Yellow Cards",
      redCards: "Red Cards",
      directorMode: "Yoama Control Desk",
      directorDesc: "Take control of the live scoreboard and generate real-time match events!",
      simGoal: "Simulate Goal",
      simYellow: "Yellow Card",
      simRed: "Red Card",
      simFoul: "Foul Event",
      ffTimer: "Fast Forward +5'",
      lineupRating: "Rating",
      notStarted: "Lineups will be revealed 1 hr before kickoff",
      emptyCommentary: "No commentary events recorded yet. Kick off to generate commentary!",
      activeCommentary: "Live Commentary Feed",
      engineActive: "Automatic Ticker Active",
      engineInactive: "Start Auto Ticker",
    },
    so: {
      stats: "Tirakoobta",
      commentary: "Tabinta Tooska ah",
      lineups: "Safka Kooxaha",
      possession: "Heysashada Kubadda",
      shots: "Toogashooyinka Guud",
      shotsOnTarget: "Toogashooyinka Bartilmaameedka",
      fouls: "Khaladaadka La Galay",
      corners: "Koornooyin",
      offsides: "Ganaaxyada Offside",
      yellowCards: "Kaadhadhka Jaallaha ah",
      redCards: "Kaadhadhka Cas",
      directorMode: "Miiska Agaasimaha Yoama",
      directorDesc: "La wareeg maamulka dhibcaha tooska ah oo dhalgoosha, taakalada iyo kaadhadhka!",
      simGoal: "Dhal Gool",
      simYellow: "Jaalle Sifee",
      simRed: "Cas Sifee",
      simFoul: "Foul Samee",
      ffTimer: "Dhaqso u Soco +5'",
      lineupRating: "Qiimaynta",
      notStarted: "Safafka kooxaha waxaa la shaacin doonaa 1 saac ka hor kulanka",
      emptyCommentary: "Ma jiraan wax dhacdooyin ah oo la duubay weli. Bilaabo ciyaarta si aad u tabiso!",
      activeCommentary: "Qulqulka Wararka Tooska ah",
      engineActive: "Matoorka Tooska ah Waa Shidan yahay",
      engineInactive: "Daar Matoorka",
    }
  }[lang];

  // Quick stat rendering bar
  const renderStatBar = (label: string, homeVal: number, awayVal: number) => {
    const total = homeVal + awayVal;
    const homePercent = total > 0 ? (homeVal / total) * 100 : 50;
    const awayPercent = total > 0 ? (awayVal / total) * 100 : 50;

    return (
      <div className="mb-5">
        <div className="flex justify-between items-center text-xs md:text-sm font-medium text-zinc-300 mb-1.5 font-sans">
          <span className="font-mono font-bold text-emerald-400">{homeVal}</span>
          <span className="text-zinc-400 font-medium">{label}</span>
          <span className="font-mono font-bold text-zinc-100">{awayVal}</span>
        </div>
        <div className="h-2 w-full rounded-full bg-zinc-900 flex overflow-hidden">
          <div 
            className="h-full bg-emerald-500 rounded-l-full transition-all duration-700" 
            style={{ width: `${homePercent}%` }}
          />
          <div 
            className="h-full bg-zinc-700 rounded-r-full transition-all duration-700" 
            style={{ width: `${awayPercent}%` }}
          />
        </div>
      </div>
    );
  };

  // Icon selector based on commentary type
  const getCommentaryIcon = (type: CommentaryEvent['type']) => {
    switch (type) {
      case 'GOAL':
        return <div className="h-7 w-7 rounded-lg bg-emerald-500 text-zinc-950 flex items-center justify-center font-bold font-mono text-sm shadow-md shadow-emerald-500/10">⚽</div>;
      case 'YELLOW_CARD':
        return <div className="h-7 w-7 rounded-lg bg-amber-400 text-zinc-950 flex items-center justify-center font-bold text-sm shadow-md shadow-amber-500/10">🟨</div>;
      case 'RED_CARD':
        return <div className="h-7 w-7 rounded-lg bg-red-500 text-white flex items-center justify-center font-bold text-sm shadow-md shadow-red-500/10">🟥</div>;
      case 'CORNER':
        return <div className="h-7 w-7 rounded-lg bg-blue-500/20 text-blue-400 border border-blue-500/30 flex items-center justify-center text-xs">🏴</div>;
      case 'FOUL':
        return <div className="h-7 w-7 rounded-lg bg-zinc-800 text-zinc-300 border border-zinc-700 flex items-center justify-center text-xs"><AlertTriangle className="h-3.5 w-3.5" /></div>;
      case 'FULLTIME':
        return <div className="h-7 w-7 rounded-lg bg-zinc-100 text-zinc-950 flex items-center justify-center font-bold text-xs">FT</div>;
      case 'KICKOFF':
        return <div className="h-7 w-7 rounded-lg bg-emerald-950 text-emerald-400 border border-emerald-500/20 flex items-center justify-center text-xs">▶</div>;
      default:
        return <div className="h-7 w-7 rounded-lg bg-zinc-900 text-zinc-500 flex items-center justify-center text-xs">●</div>;
    }
  };

  const isLive = match.status === 'LIVE';

  return (
    <div className="bg-zinc-950 rounded-2xl border border-zinc-900 shadow-xl overflow-hidden self-start sticky top-28">
      
      {/* Top Banner section */}
      <div className="relative bg-zinc-900/60 p-6 border-b border-zinc-900 flex flex-col items-center">
        <span className="text-[10px] font-mono font-bold tracking-widest text-emerald-400 uppercase mb-3 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
          🏆 {match.leagueCode === 'YOAMACUP' && lang === 'so' ? 'Koobka Yoama' : match.league}
        </span>

        <div className="w-full flex items-center justify-between gap-4 max-w-md">
          {/* Home Team */}
          <div className="flex flex-col items-center flex-1 text-center">
            <TeamEmblem team={match.homeTeam} size="lg" />
            <h3 className="text-sm md:text-base font-bold text-zinc-100 mt-2.5">
              {match.homeTeam.name}
            </h3>
            <span className="text-[10px] text-zinc-500 font-mono tracking-wider mt-0.5 uppercase">
              {lang === 'en' ? 'SQUAD HOME' : 'GUUD KOXDA'}
            </span>
          </div>

          {/* Scores or Upcoming */}
          <div className="flex flex-col items-center text-center justify-center pt-2">
            {match.status === 'UPCOMING' ? (
              <div className="bg-zinc-950/80 px-4 py-2.5 rounded-2xl border border-zinc-800 shadow-inner">
                <span className="text-zinc-400 font-black text-lg tracking-wider block font-mono">
                  {match.time}
                </span>
                <span className="text-[9px] text-emerald-400 font-mono tracking-widest uppercase block mt-0.5">
                  {match.date === '2026-05-23' ? (lang === 'en' ? 'Today' : 'Maanta') : match.date}
                </span>
              </div>
            ) : (
              <div className="flex flex-col items-center">
                <div className="flex items-center gap-3 bg-zinc-950 border border-zinc-800/80 px-5 py-2.5 rounded-2xl shadow-inner">
                  <span className="text-3xl md:text-4xl font-extrabold tracking-tight text-emerald-400 font-mono">
                    {match.homeScore}
                  </span>
                  <span className="text-zinc-600 font-black text-xl">:</span>
                  <span className="text-3xl md:text-4xl font-extrabold tracking-tight text-zinc-100 font-mono">
                    {match.awayScore}
                  </span>
                </div>
                
                {isLive && (
                  <div className="mt-2.5 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-500/10 border border-red-500/15">
                    <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-ping"></span>
                    <span className="text-xs font-bold text-red-500 font-mono">
                      {match.minute}'
                    </span>
                  </div>
                )}
                {match.status === 'FT' && (
                  <span className="mt-2.5 text-[10px] bg-zinc-800 text-zinc-400 font-mono px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                    {lang === 'en' ? 'FULL TIME' : 'DHAMAAD'}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Away Team */}
          <div className="flex flex-col items-center flex-1 text-center">
            <TeamEmblem team={match.awayTeam} size="lg" />
            <h3 className="text-sm md:text-base font-bold text-zinc-100 mt-2.5">
              {match.awayTeam.name}
            </h3>
            <span className="text-[10px] text-zinc-500 font-mono tracking-wider mt-0.5 uppercase">
              {lang === 'en' ? 'SQUAD AWAY' : 'DAAFACA DIBADDA'}
            </span>
          </div>
        </div>
      </div>

      {/* Tab Selectors */}
      <div className="flex border-b border-zinc-900 bg-zinc-950/60 p-1">
        {[
          { id: 'commentary', label: t.commentary, icon: <Radio className="h-3.5 w-3.5" /> },
          { id: 'stats', label: t.stats, icon: <BarChart3 className="h-3.5 w-3.5" /> },
          { id: 'lineups', label: t.lineups, icon: <Users className="h-3.5 w-3.5" /> },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as TabType)}
            className={`flex-1 flex items-center justify-center gap-1.5 py-3 text-xs md:text-sm font-semibold cursor-pointer transition-all border-b-2 ${
              activeTab === tab.id
                ? 'border-emerald-500 text-emerald-400 bg-zinc-900/40'
                : 'border-transparent text-zinc-400 hover:text-zinc-200'
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab Panels Contents */}
      <div className="p-5 min-h-[300px] max-h-[420px] overflow-y-auto no-scrollbar bg-zinc-950">
        <AnimatePresence mode="wait">
          {activeTab === 'commentary' && (
            <motion.div
              key="commentary"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
            >
              {match.commentary.length === 0 ? (
                <div className="text-center py-10 font-sans text-zinc-500 text-sm">
                  <p>{t.emptyCommentary}</p>
                </div>
              ) : (
                <div className="relative border-l-2 border-zinc-800 ml-3.5 pl-5 space-y-5">
                  {match.commentary.map((event) => (
                    <div key={event.id} className="relative group">
                      {/* Icon overlay absolute */}
                      <div className="absolute -left-[35px] top-0.5 z-10">
                        {getCommentaryIcon(event.type)}
                      </div>

                      <div className="flex flex-col">
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-black text-sm text-emerald-400">
                            {event.minute}'
                          </span>
                          <span className="text-[9px] font-mono px-1.5 py-0.5 bg-zinc-900 border border-zinc-800 text-zinc-400 rounded uppercase font-semibold">
                            {event.type.replace('_', ' ')}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs md:text-sm leading-relaxed text-zinc-300 font-sans group-hover:text-white transition-colors">
                          {lang === 'en' ? event.textEn : event.textSo}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'stats' && (
            <motion.div
              key="stats"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-1"
            >
              {match.status === 'UPCOMING' ? (
                <div className="text-center py-10 text-zinc-500 text-sm font-sans">
                  {lang === 'en' ? 'Stats will update live as match kicks off!' : 'Tirakoobta waxaa la soo bandhigi doonaa marka ay ciyaartu bilaabato!'}
                </div>
              ) : (
                <>
                  {renderStatBar(t.possession, match.stats.possession[0], match.stats.possession[1])}
                  {renderStatBar(t.shots, match.stats.shots[0], match.stats.shots[1])}
                  {renderStatBar(t.shotsOnTarget, match.stats.shotsOnTarget[0], match.stats.shotsOnTarget[1])}
                  {renderStatBar(t.fouls, match.stats.fouls[0], match.stats.fouls[1])}
                  {renderStatBar(t.corners, match.stats.corners[0], match.stats.corners[1])}
                  {renderStatBar(t.offsides, match.stats.offsides[0], match.stats.offsides[1])}
                  {renderStatBar(t.yellowCards, match.stats.yellowCards[0], match.stats.yellowCards[1])}
                  {renderStatBar(t.redCards, match.stats.redCards[0], match.stats.redCards[1])}
                </>
              )}
            </motion.div>
          )}

          {activeTab === 'lineups' && (
            <motion.div
              key="lineups"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-2 gap-4">
                {/* Home Lineup Column */}
                <div>
                  <h4 className="flex items-center gap-1.5 text-xs font-bold text-zinc-300 border-b border-emerald-500/30 pb-1.5 mb-2.5">
                    <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full"></span>
                    {match.homeTeam.name}
                  </h4>
                  <div className="space-y-1.5">
                    {match.lineupHome.map((player) => (
                      <div key={player.id} className="flex justify-between items-center p-1.5 hover:bg-zinc-900 rounded-lg text-xs md:text-sm font-sans">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] text-zinc-400 min-w-[14px]">
                            {player.number}
                          </span>
                          <span className="text-[10px] px-1 bg-zinc-900 border border-zinc-800 text-zinc-400 font-mono rounded">
                            {player.position}
                          </span>
                          <span className="text-zinc-200 font-medium truncate max-w-[90px] md:max-w-none">
                            {player.name}
                          </span>
                        </div>
                        <span className={`font-mono text-[10px] font-bold px-1.5 py-0.5 rounded ${
                          player.rating >= 8.2 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-zinc-800 text-zinc-400'
                        }`}>
                          {player.rating}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Away Lineup Column */}
                <div>
                  <h4 className="flex items-center gap-1.5 text-xs font-bold text-zinc-300 border-b border-zinc-700 pb-1.5 mb-2.5">
                    <span className="h-1.5 w-1.5 bg-zinc-500 rounded-full"></span>
                    {match.awayTeam.name}
                  </h4>
                  <div className="space-y-1.5">
                    {match.lineupAway.map((player) => (
                      <div key={player.id} className="flex justify-between items-center p-1.5 hover:bg-zinc-900 rounded-lg text-xs md:text-sm font-sans">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] text-zinc-400 min-w-[14px]">
                            {player.number}
                          </span>
                          <span className="text-[10px] px-1 bg-zinc-900 border border-zinc-800 text-zinc-400 font-mono rounded">
                            {player.position}
                          </span>
                          <span className="text-zinc-200 font-medium truncate max-w-[90px] md:max-w-none">
                            {player.name}
                          </span>
                        </div>
                        <span className={`font-mono text-[10px] font-bold px-1.5 py-0.5 rounded ${
                          player.rating >= 8.2 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-zinc-800 text-zinc-400'
                        }`}>
                          {player.rating}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* FOOTBALL DIRECTOR - Simulation Controls Board */}
      {match.status !== 'FT' && (
        <div className="p-4 bg-zinc-900/60 border-t border-zinc-900">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-emerald-400" />
              <h4 className="text-xs font-bold text-zinc-200 tracking-wide font-sans">
                {t.directorMode}
              </h4>
            </div>

            {/* Auto simulation ticker control */}
            {isLive && (
              <button
                onClick={onToggleEngine}
                className={`flex items-center gap-1 px-2.5 py-1 rounded text-[10px] font-mono font-bold cursor-pointer transition-all ${
                  isEngineActive 
                    ? 'bg-red-500/20 text-red-400 border border-red-500/25 animate-pulse' 
                    : 'bg-emerald-500 text-zinc-950 font-bold'
                }`}
              >
                {isEngineActive ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                <span>{isEngineActive ? t.engineActive : t.engineInactive}</span>
              </button>
            )}
          </div>
          <p className="text-[10px] text-zinc-400 leading-relaxed mb-4">
            {t.directorDesc}
          </p>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => onSimulateEvent(match.id, 'GOAL')}
              className="flex items-center justify-center gap-1 bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 text-white py-2 rounded-xl text-xs font-bold transition-all shadow shadow-emerald-700/10 cursor-pointer"
            >
              ⚽ {t.simGoal}
            </button>

            <button
              onClick={() => onFastForward(match.id)}
              className="flex items-center justify-center gap-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-100 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer"
            >
              ⏱️ {t.ffTimer}
            </button>

            <button
              onClick={() => onSimulateEvent(match.id, 'YELLOW_CARD')}
              className="flex items-center justify-center gap-1 bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/20 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer"
            >
              🟨 {t.simYellow}
            </button>

            <button
              onClick={() => onSimulateEvent(match.id, 'RED_CARD')}
              className="flex items-center justify-center gap-1 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer"
            >
              🟥 {t.simRed}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
