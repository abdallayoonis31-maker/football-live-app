/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, Flame, Bell, Volume2, Sparkles, AlertCircle, Info, 
  RefreshCw, CheckCircle, ListFilter, Star, Calendar, Zap, Play, Pause, Radio
} from 'lucide-react';
import { Match, Team, CommentaryEvent, MatchStats, LeagueStandings } from './types';
import { INITIAL_MATCHES, INITIAL_LEAGUES, FOOTBALL_NEWS, COMMENT_TEMPLATES } from './data';
import Header from './components/Header';
import MatchCard from './components/MatchCard';
import MatchDetail from './components/MatchDetail';
import StandingsTable from './components/StandingsTable';
import NewsSection from './components/NewsSection';
import FavoriteTeams from './components/FavoriteTeams';

export default function App() {
  // Client state engine
  const [matches, setMatches] = useState<Match[]>(() => INITIAL_MATCHES);
  const [standings, setStandings] = useState<LeagueStandings[]>(() => INITIAL_LEAGUES);
  const [selectedMatchId, setSelectedMatchId] = useState<string>('m1');
  const [favoritedTeams, setFavoritedTeams] = useState<string[]>(['ARS', 'RMA']);
  const [currentLeagueFilter, setCurrentLeagueFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [lang, setLang] = useState<'en' | 'so'>('so'); // Default to Somali as requested by user's query language!
  const [isEngineActive, setIsEngineActive] = useState<boolean>(true); // Auto-commentary simulator
  const [isLoadingAPI, setIsLoadingAPI] = useState<boolean>(false);
  const [apiSource, setApiSource] = useState<string>('Local Sandbox');
  const [isRealLiveAPI, setIsRealLiveAPI] = useState<boolean>(false);
  
  // Custom toast notification structure
  const [notifications, setNotifications] = useState<{
    id: string;
    type: 'GOAL' | 'CARD' | 'FT' | 'INFO';
    teamName: string;
    text: string;
    matchScore: string;
  } | null>(null);

  // Translation helpers inside App
  const t = {
    en: {
      alertNewGoal: "GOAL scored!",
      alertYellow: "Yellow Card issued",
      alertRed: "RED CARD! Sending off!",
      alertFt: "Full Time Whistle!",
      welcomeBanner: "Welcome to Yoama Football Live!",
      infoText: "You can click on any match to view real-time commentary, live stats, lineups, and trigger your own match simulation events!",
      tabLive: "LIVE Matches",
      tabUpcoming: "Upcoming Stars",
      tabFinished: "Finished (FT)",
      pinnedSection: "Favorites Center",
      standingsTitle: "Live Standing",
      noMatches: "No matches match your current query.",
      engineSpeed: "Live Engine Ticker active",
      allLeagues: "Viewing All Leagues",
      resetSimulator: "Reset Scoreboard",
      resetDone: "Matches reset back to initial timeline!",
    },
    so: {
      alertNewGoal: "GOOOOL Cashar ah!",
      alertYellow: "Kaadhka Huruuda ah",
      alertRed: "KAADHKA CAS! Ciyaaryahan casaan qaatay!",
      alertFt: "Hiriirigii Dhamaadka!",
      welcomeBanner: "Ku soo dhowow Yoama Football Toos ah!",
      infoText: "Riix kulan kasta oo ka mid ah liiska si aad u daawato tabinta, tirakoobka tooska ah, safta, una dhaliso goolal adiga kuu gaar ah oo aad simulate-garayso!",
      tabLive: "Ciyaaraha TOOSKA ah",
      tabUpcoming: "Kulamada Foodda ku soo haya",
      tabFinished: "Kulamada Dhamaaday (FT)",
      pinnedSection: "Xarunta Taageeraha",
      standingsTitle: "Kala Horreynta",
      noMatches: "Wax kulan ah oo ku beegan raadintaada lama helin.",
      engineSpeed: "Matoorka Tooska ah Waa Shidan yahay",
      allLeagues: "Dhammaan Horyaalada",
      resetSimulator: "Dib-u-bilaabo Dhamaan",
      resetDone: "Dhamaan natiijooyinkii kulamada waa la dib-u-dhigay!",
    }
  }[lang];

  // Simple browser beep trigger for real goals (using clean synthetic Web Audio API)
  const playFlashBeep = (freq = 440, duration = 0.2) => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      
      oscillator.frequency.value = freq;
      gainNode.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration);
      
      oscillator.start(audioCtx.currentTime);
      oscillator.stop(audioCtx.currentTime + duration);
    } catch (e) {
      // Ignored if browser restricts play initially
    }
  };

  // Trigger custom toast notification block
  const triggerNotification = (type: 'GOAL' | 'CARD' | 'FT' | 'INFO', teamName: string, text: string, matchScore: string) => {
    const id = Date.now().toString();
    setNotifications({ id, type, teamName, text, matchScore });
    
    // Play sound based on event
    if (type === 'GOAL') {
      playFlashBeep(587.33, 0.45); // D5 high note for Goal
    } else if (type === 'CARD') {
      playFlashBeep(293.66, 0.15); // Low caution note
    } else {
      playFlashBeep(440, 0.2); // Information ping
    }
  };

  // Close active notification
  useEffect(() => {
    if (notifications) {
      const timer = setTimeout(() => {
        setNotifications(null);
      }, 5500);
      return () => clearTimeout(timer);
    }
  }, [notifications]);

  // Core API loader & proxy handler
  const fetchLiveData = async (isManualRefresh = false) => {
    setIsLoadingAPI(true);
    try {
      const matchRes = await fetch('/api/matches');
      if (matchRes.ok) {
        const matchData = await matchRes.json();
        if (matchData.matches && matchData.matches.length > 0) {
          setMatches(matchData.matches);
          setApiSource(matchData.source || 'api.football-data.org');
          setIsRealLiveAPI(!!matchData.isLiveAPI);
          
          // Ensure current selected match remains active or pick the first available match
          const exists = matchData.matches.some((m: Match) => m.id === selectedMatchId);
          if (!exists && matchData.matches[0]) {
            setSelectedMatchId(matchData.matches[0].id);
          }
        }
      }

      const standingsRes = await fetch('/api/standings');
      if (standingsRes.ok) {
        const standsData = await standingsRes.json();
        if (standsData.standings) {
          setStandings(standsData.standings);
        }
      }

      if (isManualRefresh) {
        triggerNotification(
          'INFO',
          'Yoama',
          lang === 'en' ? 'Live match scorecards successfully refreshed!' : 'Natiijooyinka tooska ah waa la cusboonaysiiyay!',
          'Refresh'
        );
      }
    } catch (e) {
      console.warn("Could not query live server endpoints, falling back to local simulation.", e);
    } finally {
      setIsLoadingAPI(false);
    }
  };

  // Run on mount + auto poll from proxy endpoints every 30 seconds
  useEffect(() => {
    fetchLiveData();
    const pollInterval = setInterval(() => {
      fetchLiveData();
    }, 30000);
    return () => clearInterval(pollInterval);
  }, []);

  // AUTOMATIC MATCH SIMULATOR ENGINE (Ticking live matches every 6 seconds)
  useEffect(() => {
    if (!isEngineActive) return;

    const interval = setInterval(() => {
      setMatches((prevMatches) => {
        return prevMatches.map((m) => {
          if (m.status !== 'LIVE') return m;

          // 1. Advance the match timer by 1 Minute
          const nextMinute = m.minute + 1;
          
          if (nextMinute >= 90) {
            // Full-time whistle blows!
            const ftEvent: CommentaryEvent = {
              id: `sim_ft_${m.id}_${Date.now()}`,
              minute: 90,
              type: 'FULLTIME',
              textEn: `The referee blew the full-time whistle in this action-packed tie. Final score: ${m.homeTeam.name} ${m.homeScore} - ${m.awayScore} ${m.awayTeam.name}.`,
              textSo: `Garsooruhu wuxuu afuufay hiriiriga dhamaadka ciyaartaan xiisaha badneyd. Natiijadii: ${m.homeTeam.name} ${m.homeScore} - ${m.awayScore} ${m.awayTeam.name}.`
            };

            triggerNotification(
              'FT',
              m.homeTeam.name,
              lang === 'en' ? `Full-time: ${m.homeTeam.name} ${m.homeScore} - ${m.awayScore} ${m.awayTeam.name}!` : `Dhamaad: ${m.homeTeam.name} ${m.homeScore} - ${m.awayScore} ${m.awayTeam.name}!`,
              `${m.homeScore} - ${m.awayScore}`
            );

            return {
              ...m,
              status: 'FT',
              minute: 90,
              commentary: [ftEvent, ...m.commentary]
            };
          }

          // 2. Random Match Event Generation Chance (15% probability per tick)
          const seed = Math.random();
          if (seed < 0.15) {
            // Pick event types: GOAL (25%), CARD (25%), FOUL (25%), CORNER (25%)
            const eventSeed = Math.random();
            const scoreTeam = Math.random() < 0.52 ? 'HOME' : 'AWAY';
            
            if (eventSeed < 0.25) {
              // Simulate automatic GOAL
              const isHome = scoreTeam === 'HOME';
              const nextHomeScore = isHome ? m.homeScore + 1 : m.homeScore;
              const nextAwayScore = isHome ? m.awayScore : m.awayScore + 1;
              const scorer = isHome ? m.homeTeam : m.awayTeam;

              const commentaryTemplates = COMMENT_TEMPLATES.GOAL;
              const randomTpl = commentaryTemplates[Math.floor(Math.random() * commentaryTemplates.length)];

              const enText = `GOAL! ${scorer.name} scores at ${nextMinute}'! ${randomTpl.en}`;
              const soText = `GOOOL! ${scorer.name} ayaa dhaliyay gool daqiiqadii ${nextMinute}'! ${randomTpl.so}`;

              const goalEvent: CommentaryEvent = {
                id: `sim_goal_${m.id}_${Date.now()}`,
                minute: nextMinute,
                type: 'GOAL',
                textEn: enText,
                textSo: soText
              };

              // Increment attacking stats
              const homeShots = isHome ? m.stats.shots[0] + 1 : m.stats.shots[0];
              const awayShots = isHome ? m.stats.shots[1] : m.stats.shots[1] + 1;
              const homeSOT = isHome ? m.stats.shotsOnTarget[0] + 1 : m.stats.shotsOnTarget[0];
              const awaySOT = isHome ? m.stats.shotsOnTarget[1] : m.stats.shotsOnTarget[1] + 1;

              triggerNotification(
                'GOAL',
                scorer.name,
                lang === 'en' ? `GOAL! ${scorer.name} scores!` : `GOOOOL! ${scorer.name} ayaa gool dhaliyay!`,
                `${nextHomeScore} - ${nextAwayScore}`
              );

              return {
                ...m,
                minute: nextMinute,
                homeScore: nextHomeScore,
                awayScore: nextAwayScore,
                stats: {
                  ...m.stats,
                  shots: [homeShots, awayShots] as [number, number],
                  shotsOnTarget: [homeSOT, awaySOT] as [number, number]
                },
                commentary: [goalEvent, ...m.commentary]
              };
            } else if (eventSeed < 0.50) {
              // Simulate Yellow Card
              const isHome = scoreTeam === 'HOME';
              const bookingTeam = isHome ? m.homeTeam : m.awayTeam;
              
              const commentaryTemplates = COMMENT_TEMPLATES.YELLOW_CARD;
              const randomTpl = commentaryTemplates[Math.floor(Math.random() * commentaryTemplates.length)];

              const cardEvent: CommentaryEvent = {
                id: `sim_yc_${m.id}_${Date.now()}`,
                minute: nextMinute,
                type: 'YELLOW_CARD',
                textEn: `Yellow card for ${bookingTeam.name}! ${randomTpl.en}`,
                textSo: `Jaalle la siiyay ${bookingTeam.name}! ${randomTpl.so}`
              };

              const homeCards = isHome ? m.stats.yellowCards[0] + 1 : m.stats.yellowCards[0];
              const awayCards = isHome ? m.stats.yellowCards[1] : m.stats.yellowCards[1] + 1;

              triggerNotification(
                'CARD',
                bookingTeam.name,
                lang === 'en' ? `${bookingTeam.name} receives a Yellow Card` : `${bookingTeam.name} waxaa la siiyay Jaalle!`,
                `${m.homeScore} - ${m.awayScore}`
              );

              return {
                ...m,
                minute: nextMinute,
                stats: {
                  ...m.stats,
                  yellowCards: [homeCards, awayCards] as [number, number]
                },
                commentary: [cardEvent, ...m.commentary]
              };
            } else if (eventSeed < 0.75) {
              // Simulate Corner
              const isHome = scoreTeam === 'HOME';
              const teamCorner = isHome ? m.homeTeam : m.awayTeam;

              const cornerEvent: CommentaryEvent = {
                id: `sim_corner_${m.id}_${Date.now()}`,
                minute: nextMinute,
                type: 'CORNER',
                textEn: `Corner kick awarded to ${teamCorner.name}. ${COMMENT_TEMPLATES.CORNER.en}`,
                textSo: `Koorno la siiyay kooxda ${teamCorner.name}. ${COMMENT_TEMPLATES.CORNER.so}`
              };

              const homeCorners = isHome ? m.stats.corners[0] + 1 : m.stats.corners[0];
              const awayCorners = isHome ? m.stats.corners[1] : m.stats.corners[1] + 1;

              return {
                ...m,
                minute: nextMinute,
                stats: {
                  ...m.stats,
                  corners: [homeCorners, awayCorners] as [number, number]
                },
                commentary: [cornerEvent, ...m.commentary]
              };
            } else {
              // Simulate simple foul
              const isHome = scoreTeam === 'HOME';
              const foulTeam = isHome ? m.homeTeam : m.awayTeam;

              const foulEvent: CommentaryEvent = {
                id: `sim_foul_${m.id}_${Date.now()}`,
                minute: nextMinute,
                type: 'FOUL',
                textEn: `Foul committed by ${foulTeam.name}. ${COMMENT_TEMPLATES.FOUL.en}`,
                textSo: `Khalad ay gashay kooxda ${foulTeam.name}. ${COMMENT_TEMPLATES.FOUL.so}`
              };

              const homeFouls = isHome ? m.stats.fouls[0] + 1 : m.stats.fouls[0];
              const awayFouls = isHome ? m.stats.fouls[1] : m.stats.fouls[1] + 1;

              return {
                ...m,
                minute: nextMinute,
                stats: {
                  ...m.stats,
                  fouls: [homeFouls, awayFouls] as [number, number]
                },
                commentary: [foulEvent, ...m.commentary]
              };
            }
          }

          // If no event, simply increment match minute
          return {
            ...m,
            minute: nextMinute
          };
        });
      });
    }, 6000); // Trigger every 6 seconds

    return () => clearInterval(interval);
  }, [isEngineActive, lang]);

  // MANUAL CUSTOM SIMULATE MATCH EVENTS (Triggered in Detail card)
  const handleSimulateEvent = (
    matchId: string, 
    eventType: 'GOAL' | 'YELLOW_CARD' | 'RED_CARD' | 'CHANCE' | 'CORNER' | 'FOUL'
  ) => {
    setMatches((prevMatches) => {
      return prevMatches.map((m) => {
        if (m.id !== matchId) return m;

        // Force convert status if it was UPCOMING but they simulated an action!
        const currentMinute = m.status === 'UPCOMING' ? 1 : m.minute;
        const currentStatus = m.status === 'UPCOMING' ? 'LIVE' : m.status;

        const actingTeamSide = Math.random() < 0.5 ? 'HOME' : 'AWAY';
        const isHome = actingTeamSide === 'HOME';
        const actor = isHome ? m.homeTeam : m.awayTeam;

        let nextHomeScore = m.homeScore;
        let nextAwayScore = m.awayScore;
        let statMods = { ...m.stats };
        let newEventTextEn = '';
        let newEventTextSo = '';

        if (eventType === 'GOAL') {
          nextHomeScore = isHome ? m.homeScore + 1 : m.homeScore;
          nextAwayScore = isHome ? m.awayScore : m.awayScore + 1;
          
          const golTemplates = COMMENT_TEMPLATES.GOAL;
          const randomTpl = golTemplates[Math.floor(Math.random() * golTemplates.length)];
          newEventTextEn = `💥 GOAL! Simulated action! ${actor.name} finishes beautifully. ${randomTpl.en}`;
          newEventTextSo = `💥 GOOOL Taariikhi ah! ${actor.name} ayaa kubad qurux badan dabamaryay goolhayaha. ${randomTpl.so}`;
          
          statMods.shots[isHome ? 0 : 1] += 1;
          statMods.shotsOnTarget[isHome ? 0 : 1] += 1;

          triggerNotification(
            'GOAL',
            actor.name,
            lang === 'en' ? `Simulated GOAL for ${actor.name}!` : `Simulate: GOOL waxaa dhaliyey ${actor.name}!`,
            `${nextHomeScore} - ${nextAwayScore}`
          );
        } else if (eventType === 'YELLOW_CARD') {
          const jaalleTemplates = COMMENT_TEMPLATES.YELLOW_CARD;
          const randomTpl = jaalleTemplates[Math.floor(Math.random() * jaalleTemplates.length)];
          newEventTextEn = `🟨 Card Alert! Tactical warning shown to ${actor.name}. ${randomTpl.en}`;
          newEventTextSo = `🟨 Difaac halis ah! Kaadh jaalle ah oo degdeg ah loo taagay ${actor.name}. ${randomTpl.so}`;
          
          statMods.yellowCards[isHome ? 0 : 1] += 1;
          statMods.fouls[isHome ? 0 : 1] += 1;

          triggerNotification(
            'CARD',
            actor.name,
            lang === 'en' ? `Yellow Card for ${actor.name}!` : `Kaadhka Huruuda ah: ${actor.name}!`,
            `${m.homeScore} - ${m.awayScore}`
          );
        } else if (eventType === 'RED_CARD') {
          newEventTextEn = `🟥 RED CARD! Brutal sliding challenge from ${actor.name}! Team sent down to 10 men. ${COMMENT_TEMPLATES.RED_CARD.en}`;
          newEventTextSo = `🟥 KAADHKA CAS! Taakal khatar ah oo ka yimid daafaca ${actor.name}! Waxaa loo diray qolka labiska. ${COMMENT_TEMPLATES.RED_CARD.so}`;
          
          statMods.redCards[isHome ? 0 : 1] += 1;
          statMods.fouls[isHome ? 0 : 1] += 1;

          triggerNotification(
            'CARD',
            actor.name,
            lang === 'en' ? `RED CARD for ${actor.name}!` : `Kaadhka CASAANka ah: ${actor.name}!`,
            `${m.homeScore} - ${m.awayScore}`
          );
        } else if (eventType === 'CHANCE' || eventType === 'CORNER' || eventType === 'FOUL') {
          // General gameplay
          newEventTextEn = `💥 Attacking pressure from ${actor.name}. High excitement inside the stadium!`;
          newEventTextSo = `💥 Weerar dhiiran oo ay dhisayso kooxda ${actor.name}. Taageerayaasha ayaa sawaxan bilaabay!`;
          statMods.possession[isHome ? 0 : 1] = Math.min(80, statMods.possession[isHome ? 0 : 1] + 5);
          statMods.possession[isHome ? 1 : 0] = 100 - statMods.possession[isHome ? 0 : 1];
        }

        const newEvent: CommentaryEvent = {
          id: `manual_sim_${m.id}_${Date.now()}`,
          minute: currentMinute,
          type: eventType,
          textEn: newEventTextEn,
          textSo: newEventTextSo
        };

        return {
          ...m,
          status: currentStatus,
          minute: currentMinute,
          homeScore: nextHomeScore,
          awayScore: nextAwayScore,
          stats: statMods,
          commentary: [newEvent, ...m.commentary]
        };
      });
    });
  };

  // FAST FORWARD MINUTES HANDLER
  const handleFastForward = (matchId: string) => {
    setMatches((prevMatches) => {
      return prevMatches.map((m) => {
        if (m.id !== matchId) return m;

        const isUpcoming = m.status === 'UPCOMING';
        const startMinute = isUpcoming ? 1 : m.minute;
        const newMinute = startMinute + 5;

        // If crosses 90, blow full time whistle
        if (newMinute >= 90) {
          const ftEvent: CommentaryEvent = {
            id: `manual_ft_${m.id}_${Date.now()}`,
            minute: 90,
            type: 'FULLTIME',
            textEn: `The match ends today! Full-time score: ${m.homeTeam.name} ${m.homeScore} - ${m.awayScore} ${m.awayTeam.name}.`,
            textSo: `Ciyaartu way idlaatay maanta! Natiijada rasmiga ah: ${m.homeTeam.name} ${m.homeScore} - ${m.awayScore} ${m.awayTeam.name}.`
          };

          triggerNotification(
            'FT',
            m.homeTeam.name,
            lang === 'en' ? `FT Whistle: ${m.homeTeam.name} wins or ties!` : `Hiriiriga Dhamaadka: Kulamada way idlaadeen!`,
            `${m.homeScore} - ${m.awayScore}`
          );

          return {
            ...m,
            status: 'FT',
            minute: 90,
            commentary: [ftEvent, ...m.commentary]
          };
        }

        return {
          ...m,
          status: 'LIVE',
          minute: newMinute
        };
      });
    });
  };

  // FAVORITES PINNING ACTIONS
  const handleToggleFavorite = (teamId: string) => {
    setFavoritedTeams((prev) => {
      if (prev.includes(teamId)) {
        return prev.filter(id => id !== teamId);
      } else {
        triggerNotification(
          'INFO',
          teamId,
          lang === 'en' ? `Added ${teamId} to your pinned favorites!` : `Waxaad pin-gareysay kooxda ${teamId}!`,
          'Yoama'
        );
        return [...prev, teamId];
      }
    });
  };

  // RESET MATCH SCORES BACK TO HEALTHY INITIAL VALUES
  const handleResetMatches = () => {
    setMatches(INITIAL_MATCHES);
    setSelectedMatchId('m1');
    triggerNotification(
      'INFO',
      'Yoama',
      t.resetDone,
      'Reset'
    );
  };

  // DATA FILTERS CALCULATIONS
  const filteredMatches = matches.filter((match) => {
    // 1. League Filter
    if (currentLeagueFilter !== 'ALL' && match.leagueCode !== currentLeagueFilter) {
      return false;
    }

    // 2. Search Box Query
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const inHome = match.homeTeam.name.toLowerCase().includes(q) || match.homeTeam.shortName.toLowerCase().includes(q);
      const inAway = match.awayTeam.name.toLowerCase().includes(q) || match.awayTeam.shortName.toLowerCase().includes(q);
      const inLeague = match.league.toLowerCase().includes(q);
      if (!inHome && !inAway && !inLeague) {
        return false;
      }
    }

    return true;
  });

  // PIN FAVORITED MATCHES TO TOP (Matches containing at least one favorite team prioritize top placement)
  const sortedMatches = [...filteredMatches].sort((a, b) => {
    const aHasFav = favoritedTeams.includes(a.homeTeam.id) || favoritedTeams.includes(a.awayTeam.id);
    const bHasFav = favoritedTeams.includes(b.homeTeam.id) || favoritedTeams.includes(b.awayTeam.id);
    if (aHasFav && !bHasFav) return -1;
    if (!aHasFav && bHasFav) return 1;
    return 0; // maintain order otherwise
  });

  const selectedMatch = matches.find((m) => m.id === selectedMatchId) || matches[0];
  const liveMatches = matches.filter(m => m.status === 'LIVE');

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col selection:bg-emerald-500 selection:text-zinc-950">
      
      {/* Dynamic Header */}
      <Header
        currentFilter={currentLeagueFilter}
        setFilter={setCurrentLeagueFilter}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        lang={lang}
        setLang={setLang}
        isSimulating={isEngineActive}
        totalLiveMatchesCount={liveMatches.length}
      />

      {/* Main Container Layout */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 md:px-6 py-6 md:py-8 space-y-6">
        
        {/* Welcome Callout Banner */}
        <div className="bg-zinc-900/40 border border-zinc-900 rounded-2xl p-4 md:p-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 text-center md:text-left">
            <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl border border-emerald-500/15 shrink-0">
              <Sparkles className="h-5 w-5 animate-pulse" />
            </div>
            <div>
              <h2 className="text-sm md:text-base font-bold text-zinc-100 font-sans uppercase tracking-tight flex flex-wrap items-center gap-2 justify-center md:justify-start">
                <span>{t.welcomeBanner}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-bold flex items-center gap-1.5 border tracking-normal select-none ${
                  isRealLiveAPI 
                    ? 'bg-emerald-950/80 border-emerald-500/30 text-emerald-400' 
                    : 'bg-amber-950/80 border-amber-500/30 text-amber-400'
                }`}>
                  <span className={`relative flex h-1.5 w-1.5`}>
                    <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isRealLiveAPI ? 'bg-emerald-400' : 'bg-amber-400'}`}></span>
                    <span className={`relative inline-flex rounded-full h-1.5 w-1.5 ${isRealLiveAPI ? 'bg-emerald-500' : 'bg-amber-500'}`}></span>
                  </span>
                  {lang === 'so' ? 'Isha Xogta:' : 'Feed Source:'} {apiSource}
                </span>
              </h2>
              <p className="text-xs text-zinc-400 mt-1 max-w-3xl font-normal leading-relaxed">
                {t.infoText}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0 flex-wrap justify-center">
            {/* REFRESH LIVE DATA BUTTON */}
            <button
              onClick={() => fetchLiveData(true)}
              disabled={isLoadingAPI}
              className={`px-3.5 py-1.5 rounded-xl border font-semibold text-xs transition-all cursor-pointer flex items-center gap-1.5 select-none ${
                isLoadingAPI 
                  ? 'bg-zinc-900 border-zinc-800 text-zinc-500' 
                  : 'bg-emerald-500/10 border-emerald-555/20 text-emerald-400 hover:bg-emerald-500/20 hover:border-emerald-500/40 transition-colors'
              }`}
            >
              <RefreshCw className={`h-3.5 w-3.5 ${isLoadingAPI ? 'animate-spin' : ''}`} />
              <span>{lang === 'so' ? 'Cusboonaysii' : 'Refresh Live'}</span>
            </button>

            {/* RESET BUTTON */}
            <button
              onClick={handleResetMatches}
              className="px-3.5 py-1.5 rounded-xl border border-zinc-800 bg-zinc-950 text-xs font-semibold hover:border-zinc-700 hover:text-white transition-all cursor-pointer flex items-center gap-1.5"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>{t.resetSimulator}</span>
            </button>
          </div>
        </div>

        {/* Favorite Teams Bar */}
        <FavoriteTeams
          favoritedTeams={favoritedTeams}
          onToggleFavorite={handleToggleFavorite}
          lang={lang}
        />

        {/* Two-Column Grid: Left (Listings/Control), Right (Detail stats / commentary) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* LEFT COLUMN: Matches List (7 Cols) */}
          <div className="lg:col-span-7 space-y-5">
            
            {/* List category headers */}
            <div className="flex items-center justify-between">
              <span className="text-xs md:text-sm font-black font-sans uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                <Flame className="h-4.5 w-4.5 text-orange-400 fill-current" />
                {lang === 'en' ? 'Live Matches' : 'Natiijooyinka Live & Kulamada'}
              </span>

              <span className="text-[10px] font-mono text-zinc-500">
                {lang === 'en' ? 'Showing' : 'La helay'} {sortedMatches.length} {lang === 'en' ? 'matches' : 'kulan'}
              </span>
            </div>

            {/* List Layout with dynamic transitions */}
            <div className="space-y-3">
              <AnimatePresence mode="popLayout">
                {sortedMatches.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="p-10 border border-zinc-900 bg-zinc-950 text-center rounded-2xl text-zinc-500 text-sm font-sans"
                  >
                    {t.noMatches}
                  </motion.div>
                ) : (
                  sortedMatches.map((match) => (
                    <MatchCard
                      key={match.id}
                      match={match}
                      isSelected={match.id === selectedMatchId}
                      onSelect={() => setSelectedMatchId(match.id)}
                      onToggleFavorite={handleToggleFavorite}
                      favoritedTeams={favoritedTeams}
                      lang={lang}
                    />
                  ))
                )}
              </AnimatePresence>
            </div>

            {/* LEAGUE STANDINGS TABLE */}
            <StandingsTable
              standings={standings}
              activeLeagueCode={currentLeagueFilter}
              lang={lang}
              onSelectTeam={(teamId) => {
                // Quick filter or highlights
                triggerNotification(
                  'INFO',
                  teamId,
                  lang === 'en' ? `Selected ${teamId} database records!` : `Xogta kooxda ${teamId} waa la baadhay!`,
                  'Table'
                );
              }}
            />

          </div>

          {/* RIGHT COLUMN: Active Selected Match details (5 Cols) */}
          <div className="lg:col-span-12 xl:col-span-5 space-y-6 lg:self-start lg:sticky lg:top-32">
            <MatchDetail
              match={selectedMatch}
              onSimulateEvent={handleSimulateEvent}
              onFastForward={handleFastForward}
              lang={lang}
              isEngineActive={isEngineActive}
              onToggleEngine={() => setIsEngineActive(!isEngineActive)}
            />
          </div>

        </div>

        {/* FOOTBALL REALTIME NEWS PORTAL SECTION BELOW */}
        <div className="border-t border-zinc-900 pt-8 mt-10">
          <NewsSection news={FOOTBALL_NEWS} lang={lang} />
        </div>

      </main>

      {/* Aesthetic athletic footer branding */}
      <footer className="border-t border-zinc-900 bg-zinc-950 mt-16 px-4 py-8 text-center text-xs text-zinc-500 font-mono tracking-wide">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p>© 2026 Yoama Football. {lang === 'en' ? 'All rights reserved.' : 'Xuquuqda oo dhan waa dhowran tahay.'}</p>
          <div className="flex gap-4">
            <span className="text-zinc-500 uppercase">Interactive Soccer Centre</span>
            <span>•</span>
            <span className="text-emerald-500 font-bold">Mogadishu - London - Worldwide</span>
          </div>
        </div>
      </footer>

      {/* FLY-OUT LIVE ALERT TOAST ON SCORINGS OR NOTIFICATION EVENTS */}
      <AnimatePresence>
        {notifications && (
          <motion.div
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 50, scale: 0.9 }}
            className={`fixed bottom-6 right-6 z-50 p-4 rounded-2xl shadow-2xl border flex items-center gap-4 max-w-sm backdrop-blur-md ${
              notifications.type === 'GOAL' 
                ? 'bg-emerald-950/95 border-emerald-500/40 text-emerald-200' 
                : notifications.type === 'CARD'
                ? 'bg-amber-950/95 border-amber-500/40 text-amber-200'
                : 'bg-zinc-900/95 border-zinc-700/40 text-zinc-100'
            }`}
          >
            {/* Visual Icon */}
            <div className="h-10 w-10 shrink-0 rounded-xl bg-black/40 flex items-center justify-center text-lg shadow">
              {notifications.type === 'GOAL' ? '⚽' : notifications.type === 'CARD' ? '🟨' : '📢'}
            </div>

            {/* Notification content */}
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-center mb-0.5">
                <span className="text-[10px] font-mono tracking-widest font-bold uppercase text-zinc-400">
                  {notifications.type} ALERT
                </span>
                {notifications.matchScore !== 'Yoama' && (
                  <span className="text-xs bg-black/40 px-1.5 py-0.5 rounded font-mono font-black text-white">
                    {notifications.matchScore}
                  </span>
                )}
              </div>
              <h4 className="text-xs font-bold leading-snug truncate uppercase">
                {notifications.teamName}
              </h4>
              <p className="text-[11px] font-medium leading-relaxed mt-0.5 opacity-90">
                {notifications.text}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
