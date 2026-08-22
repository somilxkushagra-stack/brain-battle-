import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { 
  Trophy, 
  RotateCcw, 
  LayoutGrid, 
  Home, 
  Sparkles, 
  Bot, 
  Flame, 
  Target, 
  Clock, 
  CheckCircle2, 
  Zap, 
  Copy, 
  Check,
  Award,
  ArrowUpRight
} from 'lucide-react';
import { AIAnalysisResult, Difficulty, GameCategory, GameStats, UserProfile } from '../types/game';
import { CategoryBadge } from './CategoryBadge';
import { LevelUpParticles } from './LevelUpParticles';
import { sound } from '../utils/audio';

interface ResultsScreenProps {
  stats: GameStats;
  aiAnalysis: AIAnalysisResult | null;
  category: GameCategory;
  difficulty: Difficulty;
  playerName: string;
  userProfile?: UserProfile;
  xpGained?: number;
  previousXP?: number;
  previousLevel?: number;
  onPlayAgain: () => void;
  onChangeMode: () => void;
  onMainMenu: () => void;
}

export const ResultsScreen: React.FC<ResultsScreenProps> = ({
  stats,
  aiAnalysis,
  category,
  difficulty,
  playerName,
  userProfile,
  xpGained = Math.max(50, Math.floor(stats.score / 10)),
  previousXP = 0,
  previousLevel = 1,
  onPlayAgain,
  onChangeMode,
  onMainMenu
}) => {
  const [animatedScore, setAnimatedScore] = useState(0);
  const [copied, setCopied] = useState(false);

  // XP & Level Progression Animation State
  const [displayXP, setDisplayXP] = useState(previousXP);
  const [displayLevel, setDisplayLevel] = useState(previousLevel);
  const [showParticleExplosion, setShowParticleExplosion] = useState(false);
  const [didLevelUp, setDidLevelUp] = useState(false);
  const hasFiredLevelUpRef = useRef(false);

  const accuracy = Math.round((stats.correctAnswers / stats.totalRounds) * 100);
  const avgSpeed = stats.responseTimes.length > 0
    ? (stats.responseTimes.reduce((a, b) => a + b, 0) / stats.responseTimes.length).toFixed(2)
    : '2.50';

  // Determine Strongest Category
  const catEntries = Object.entries(stats.categoryStats) as [GameCategory, { correct: number; total: number }][];
  const strongestCategory = catEntries
    .filter(([, data]) => data.total > 0)
    .sort((a, b) => (b[1].correct / b[1].total) - (a[1].correct / a[1].total))[0]?.[0] || category;

  // Trigger celebration sounds & confetti on mount
  useEffect(() => {
    sound.playVictory();

    // Initial Confetti cannon
    try {
      confetti({
        particleCount: 90,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#f472b6', '#fb7185', '#fde047', '#34d399', '#f43f5e']
      });
    } catch {
      // ignore
    }

    // Number ticker animation for score
    const duration = 1100;
    const startTime = performance.now();

    const updateScore = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedScore(Math.floor(eased * stats.score));

      if (progress < 1) {
        requestAnimationFrame(updateScore);
      } else {
        setAnimatedScore(stats.score);
      }
    };

    requestAnimationFrame(updateScore);
  }, [stats.score]);

  // Animate XP Bar Progression & Trigger Level-Up Particle Explosion on Milestone
  useEffect(() => {
    const targetXP = previousXP + xpGained;
    const startXP = previousXP;
    const targetLevel = Math.floor(targetXP / 1000) + 1;
    const isLevelUpExpected = targetLevel > previousLevel;

    // Delay XP count-up slightly so player sees score first
    const delayTimer = setTimeout(() => {
      sound.playXPGain();

      const xpDuration = 1800;
      const xpStartTime = performance.now();

      const updateXP = (now: number) => {
        const elapsed = now - xpStartTime;
        const progress = Math.min(1, elapsed / xpDuration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const currentCalculatedXP = Math.round(startXP + eased * xpGained);

        setDisplayXP(currentCalculatedXP);

        const currentMilestoneLevel = Math.floor(currentCalculatedXP / 1000) + 1;
        setDisplayLevel(currentMilestoneLevel);

        // Check if crossed level milestone threshold
        if (currentMilestoneLevel > previousLevel && !hasFiredLevelUpRef.current) {
          hasFiredLevelUpRef.current = true;
          setDidLevelUp(true);
          setShowParticleExplosion(true);
          sound.playLevelUp();

          try {
            confetti({
              particleCount: 120,
              spread: 90,
              origin: { y: 0.5 },
              colors: ['#ec4899', '#f43f5e', '#f59e0b', '#eab308', '#a855f7']
            });
          } catch {
            // ignore
          }
        }

        if (progress < 1) {
          requestAnimationFrame(updateXP);
        } else {
          setDisplayXP(targetXP);
          setDisplayLevel(targetLevel);
          if (isLevelUpExpected && !hasFiredLevelUpRef.current) {
            hasFiredLevelUpRef.current = true;
            setDidLevelUp(true);
            setShowParticleExplosion(true);
            sound.playLevelUp();
          }
        }
      };

      requestAnimationFrame(updateXP);
    }, 450);

    return () => clearTimeout(delayTimer);
  }, [previousXP, xpGained, previousLevel]);

  // Share scorecard copy
  const handleCopyScorecard = () => {
    const cardText = `🌸 BRAIN BATTLE SCORECARD 🌸\nPlayer: ${playerName}\nArena: ${category.toUpperCase()} (${difficulty.toUpperCase()})\n⭐ Final Score: ${stats.score.toLocaleString()} PTS\n🎯 Accuracy: ${accuracy}% (${stats.correctAnswers}/${stats.totalRounds})\n🔥 Best Streak: ×${stats.maxStreak}\n⚡ Avg Response: ${avgSpeed}s\nRank: ${aiAnalysis?.brainRank || 'Cherry Blossom Master'}\nLevel: L${displayLevel} (${displayXP.toLocaleString()} XP)\nCan you outsmart my brain? Play BRAIN BATTLE!`;

    navigator.clipboard.writeText(cardText).then(() => {
      sound.playSelect();
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  // Trigger manual celebration explosion preview
  const handleTriggerExplosionPreview = () => {
    setShowParticleExplosion(false);
    setTimeout(() => {
      setShowParticleExplosion(true);
      sound.playLevelUp();
      try {
        confetti({
          particleCount: 80,
          spread: 80,
          origin: { y: 0.5 },
          colors: ['#f472b6', '#fb7185', '#fde047', '#34d399', '#f43f5e']
        });
      } catch {
        // ignore
      }
    }, 50);
  };

  const currentLevelProgress = displayXP % 1000;
  const progressPercent = Math.min(100, Math.max(0, (currentLevelProgress / 1000) * 100));

  return (
    <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 py-8 md:py-12 space-y-8 animate-fadeIn">
      
      {/* FULL SCREEN PARTICLE EXPLOSION CANVAS */}
      <LevelUpParticles
        trigger={showParticleExplosion}
        level={displayLevel}
        onComplete={() => setShowParticleExplosion(false)}
      />

      {/* Header Banner */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-100 border border-pink-300 text-pink-700 text-xs font-mono tracking-wider shadow-sm">
          <Trophy className="w-4 h-4 text-amber-500" />
          <span>MATCH COMPLETE</span>
        </div>

        <h1 className="font-cyber font-black text-4xl sm:text-6xl bg-gradient-to-r from-pink-600 via-rose-500 to-amber-600 bg-clip-text text-transparent drop-shadow-sm">
          🏆 BATTLE COMPLETE
        </h1>

        <p className="font-heading text-lg sm:text-xl text-stone-700">
          Rank Earned: <strong className="text-pink-600 font-cyber">{aiAnalysis?.brainRank || 'Blossom Prodigy'}</strong>
        </p>
      </div>

      {/* Large Animated Score Box */}
      <div className="cyber-panel rounded-3xl p-8 sm:p-10 border border-pink-300 text-center relative overflow-hidden shadow-lg">
        <div className="absolute top-0 right-0 w-64 h-64 bg-pink-200/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-rose-200/30 rounded-full blur-3xl pointer-events-none" />

        <span className="font-heading font-semibold text-sm sm:text-base tracking-widest text-stone-500 uppercase">
          Final Battle Score
        </span>

        <div className="font-cyber font-black text-5xl sm:text-7xl lg:text-8xl text-amber-600 my-3 tracking-wider">
          {animatedScore.toLocaleString()}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 font-mono text-xs text-stone-500">
          <span className="flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-pink-500" />
            <span>Difficulty: <strong className="text-stone-700 uppercase font-bold">{difficulty}</strong></span>
          </span>
          <span className="text-stone-300">•</span>
          <span className="flex items-center gap-1.5">
            <span>Arena:</span>
            <CategoryBadge category={category} size="sm" showIcon={true} />
          </span>
        </div>
      </div>

      {/* POST-GAME XP PROGRESSION & MILESTONE LEVEL-UP CARD */}
      <div className={`rounded-3xl p-6 sm:p-8 border transition-all duration-500 relative overflow-hidden shadow-md backdrop-blur-md ${
        didLevelUp 
          ? 'bg-gradient-to-r from-amber-50/95 via-rose-50/90 to-pink-50/95 border-amber-400 ring-2 ring-amber-300/80 shadow-amber-200/60 shadow-xl'
          : 'bg-white/95 border-pink-200/90'
      }`}>
        {/* Glow backdrop on level up */}
        {didLevelUp && (
          <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-amber-300/40 via-pink-300/30 to-transparent rounded-full blur-2xl pointer-events-none animate-pulse" />
        )}

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5 relative z-10">
          
          {/* Level Badge & Title */}
          <div className="flex items-center gap-4">
            <div className={`relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border transition-all duration-300 font-cyber font-black text-xl sm:text-2xl shrink-0 ${
              didLevelUp
                ? 'bg-gradient-to-br from-amber-400 to-rose-500 text-white border-amber-300 ring-4 ring-amber-300/50 shadow-lg scale-105 animate-bounce'
                : 'bg-gradient-to-br from-pink-100 to-rose-200 border-pink-300 text-pink-700 shadow-sm'
            }`}>
              <span>L{displayLevel}</span>
              {didLevelUp && (
                <Sparkles className="absolute -top-2 -right-2 w-5 h-5 text-amber-400 fill-amber-300 animate-spin" />
              )}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-cyber font-black text-lg sm:text-xl text-stone-900 tracking-wide">
                  LEVEL {displayLevel} PROMOTION
                </h3>
                {didLevelUp && (
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-500 text-white font-cyber font-extrabold text-[11px] tracking-wider shadow-sm animate-pulse">
                    🎉 MILESTONE REACHED!
                  </span>
                )}
              </div>
              <p className="text-xs text-stone-500 font-heading font-semibold mt-0.5">
                {didLevelUp
                  ? 'Congratulations! You unlocked a new cognitive tier & prestige rank!'
                  : 'Earn Neural XP from battles and missions to unlock higher rankings.'}
              </p>
            </div>
          </div>

          {/* XP Gained Pill & Explosion Trigger */}
          <div className="flex items-center gap-2.5 self-end md:self-auto">
            <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-pink-500 to-rose-600 text-white font-cyber font-bold text-xs shadow-md shadow-pink-500/20">
              <Sparkles className="w-3.5 h-3.5 animate-spin" />
              <span>+{xpGained} XP EARNED</span>
            </div>

            <button
              onClick={handleTriggerExplosionPreview}
              title="Trigger celebratory level explosion"
              className="p-1.5 rounded-xl bg-stone-100 hover:bg-pink-100 text-stone-500 hover:text-pink-600 border border-stone-200 hover:border-pink-300 transition-all cursor-pointer text-xs"
            >
              ✨
            </button>
          </div>

        </div>

        {/* Milestone Progress Bar */}
        <div className="mt-5 space-y-2 relative z-10">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="flex items-center gap-1 text-stone-600 font-bold">
              <Zap className={`w-3.5 h-3.5 ${didLevelUp ? 'text-amber-500 fill-amber-400' : 'text-pink-500'}`} />
              <span>Level {displayLevel} Progress</span>
            </span>

            <span className="font-bold text-stone-700">
              <strong className="text-pink-600 text-sm font-cyber">{currentLevelProgress.toLocaleString()}</strong>
              <span className="text-stone-400"> / 1,000 XP</span>
              <span className="text-stone-400 ml-1">({Math.round(progressPercent)}%)</span>
            </span>
          </div>

          <div className="w-full h-3 bg-stone-200/90 rounded-full overflow-hidden p-0.5 border border-stone-200 shadow-inner">
            <div
              className={`h-full rounded-full transition-all duration-500 ease-out shadow-xs ${
                didLevelUp
                  ? 'bg-gradient-to-r from-amber-400 via-rose-500 to-pink-500 animate-pulse'
                  : 'bg-gradient-to-r from-pink-500 via-rose-400 to-amber-400'
              }`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

      </div>

      {/* Core Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
        
        {/* Accuracy */}
        <div className="cyber-panel rounded-2xl p-4 sm:p-5 border border-stone-200 text-center shadow-sm">
          <Target className="w-5 h-5 text-pink-600 mx-auto mb-2" />
          <span className="text-[11px] font-mono text-stone-500 uppercase block">
            Accuracy
          </span>
          <span className="font-cyber font-bold text-xl sm:text-2xl text-pink-700 mt-1 block">
            {accuracy}%
          </span>
        </div>

        {/* Correct Answers */}
        <div className="cyber-panel rounded-2xl p-4 sm:p-5 border border-stone-200 text-center shadow-sm">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 mx-auto mb-2" />
          <span className="text-[11px] font-mono text-stone-500 uppercase block">
            Correct
          </span>
          <span className="font-cyber font-bold text-xl sm:text-2xl text-emerald-700 mt-1 block">
            {stats.correctAnswers}/{stats.totalRounds}
          </span>
        </div>

        {/* Best Streak */}
        <div className="cyber-panel rounded-2xl p-4 sm:p-5 border border-stone-200 text-center shadow-sm">
          <Flame className="w-5 h-5 text-rose-500 mx-auto mb-2" />
          <span className="text-[11px] font-mono text-stone-500 uppercase block">
            Best Streak
          </span>
          <span className="font-cyber font-bold text-xl sm:text-2xl text-rose-600 mt-1 block">
            ×{stats.maxStreak}
          </span>
        </div>

        {/* Avg Response Time */}
        <div className="cyber-panel rounded-2xl p-4 sm:p-5 border border-stone-200 text-center shadow-sm">
          <Clock className="w-5 h-5 text-purple-600 mx-auto mb-2" />
          <span className="text-[11px] font-mono text-stone-500 uppercase block">
            Avg Speed
          </span>
          <span className="font-cyber font-bold text-xl sm:text-2xl text-purple-700 mt-1 block">
            {avgSpeed}s
          </span>
        </div>

        {/* Strongest Category */}
        <div className="cyber-panel rounded-2xl p-4 sm:p-5 border border-stone-200 text-center col-span-2 sm:col-span-1 shadow-sm flex flex-col items-center justify-center">
          <span className="text-[11px] font-mono text-stone-500 uppercase block mb-1">
            Strongest Arena
          </span>
          <div className="mt-1">
            <CategoryBadge category={strongestCategory} size="sm" showIcon={true} />
          </div>
        </div>

      </div>

      {/* AI PERFORMANCE DIAGNOSTIC CARD */}
      <div className="cyber-panel rounded-3xl p-6 sm:p-8 border border-pink-300 relative overflow-hidden shadow-md">
        <div className="flex items-start gap-4">
          <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-pink-100 border border-pink-300 text-pink-600 shrink-0">
            <Bot className="w-6 h-6 animate-pulse" />
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="font-cyber font-bold text-base sm:text-lg text-stone-800">
                🤖 AI GAME MASTER EVALUATION
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-pink-100 text-pink-700 border border-pink-300 font-semibold">
                NEURAL DIAGNOSTIC
              </span>
            </div>
            
            {/* Performance Message */}
            <p className="text-sm sm:text-base font-sans text-stone-700 leading-relaxed italic">
              "{aiAnalysis?.summary || "You demonstrated sharp pattern-recognition agility with calm and precise execution."}"
            </p>

            {/* Neural Coaching Tip */}
            {aiAnalysis?.coachingTip && (
              <div className="mt-3 pt-3 border-t border-pink-200/80 flex items-center gap-2 text-xs font-mono text-pink-700">
                <Sparkles className="w-3.5 h-3.5 text-pink-500 shrink-0" />
                <span>Coach Tip: {aiAnalysis.coachingTip}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        
        {/* PLAY AGAIN */}
        <button
          onClick={() => {
            sound.playStart();
            onPlayAgain();
          }}
          onMouseEnter={() => sound.playHover()}
          className="p-4 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-amber-500 hover:from-pink-600 hover:to-rose-600 text-white font-cyber font-black text-sm tracking-wider shadow-md shadow-pink-500/20 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2.5 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>PLAY AGAIN</span>
        </button>

        {/* CHANGE MODE */}
        <button
          onClick={() => {
            sound.playSelect();
            onChangeMode();
          }}
          onMouseEnter={() => sound.playHover()}
          className="p-4 rounded-2xl bg-white hover:bg-pink-50 border border-stone-200 hover:border-pink-300 text-stone-700 hover:text-pink-600 font-cyber font-bold text-sm tracking-wider hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2.5 cursor-pointer shadow-sm"
        >
          <LayoutGrid className="w-4 h-4 text-pink-500" />
          <span>CHANGE ARENA</span>
        </button>

        {/* MAIN MENU */}
        <button
          onClick={() => {
            sound.playSelect();
            onMainMenu();
          }}
          onMouseEnter={() => sound.playHover()}
          className="p-4 rounded-2xl bg-white hover:bg-stone-50 border border-stone-200 hover:border-stone-300 text-stone-700 hover:text-stone-900 font-cyber font-bold text-sm tracking-wider hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2.5 cursor-pointer shadow-sm"
        >
          <Home className="w-4 h-4 text-stone-400" />
          <span>MAIN MENU</span>
        </button>

        {/* SHARE SCORECARD */}
        <button
          onClick={handleCopyScorecard}
          onMouseEnter={() => sound.playHover()}
          className="p-4 rounded-2xl bg-white hover:bg-pink-50 border border-pink-200 hover:border-pink-300 text-pink-700 font-cyber font-bold text-sm tracking-wider hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2.5 cursor-pointer shadow-sm"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 text-pink-500" />}
          <span>{copied ? 'COPIED!' : 'SHARE CARD'}</span>
        </button>

      </div>

    </div>
  );
};
