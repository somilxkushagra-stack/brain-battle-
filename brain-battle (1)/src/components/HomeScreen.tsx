import React, { useState } from 'react';
import { 
  Calculator, 
  Brain, 
  Binary, 
  Eye, 
  Zap, 
  Dices, 
  Flame, 
  Trophy, 
  Gamepad2, 
  ArrowRight, 
  Sparkles, 
  Bot, 
  ChevronRight,
  Sliders,
  Award
} from 'lucide-react';
import { DailyMission, GameCategory, UserProfile } from '../types/game';
import { DailyMissionsCard } from './DailyMissionsCard';
import { CategoryBadge, DashboardCategoryBar, CATEGORY_META_MAP } from './CategoryBadge';
import { AnimatedXPIndicator } from './AnimatedXPIndicator';
import { sound } from '../utils/audio';

interface HomeScreenProps {
  selectedCategory: GameCategory;
  onSelectCategory: (cat: GameCategory) => void;
  onStartClick: () => void;
  userProfile: UserProfile;
  onUpdatePlayerName: (name: string) => void;
  dailyMissions: DailyMission[];
  onClaimMission: (missionId: string) => void;
  onRerollMission: (missionId: string) => void;
  onOpenSoundSettings: () => void;
  onOpenAuthModal?: (view?: 'login' | 'signup' | 'profile_setup') => void;
}

interface ModeCardInfo {
  id: GameCategory;
  icon: React.ReactNode;
  emoji: string;
  title: string;
  description: string;
  badge: string;
  badgeColor: string;
}

const MODES: ModeCardInfo[] = [
  {
    id: 'math',
    icon: <Calculator className="w-6 h-6 text-pink-500" />,
    emoji: '🧮',
    title: 'Mental Math',
    description: 'Speed arithmetic, percentage hacks & rapid calculations under pressure.',
    badge: 'RAPID CALC',
    badgeColor: 'bg-pink-100 text-pink-700 border-pink-300'
  },
  {
    id: 'logic',
    icon: <Brain className="w-6 h-6 text-rose-500" />,
    emoji: '🧠',
    title: 'Logic',
    description: 'Deductive reasoning, paradoxes, truth tables & spatial deductions.',
    badge: 'REASONING',
    badgeColor: 'bg-rose-100 text-rose-700 border-rose-300'
  },
  {
    id: 'pattern',
    icon: <Binary className="w-6 h-6 text-emerald-600" />,
    emoji: '🔢',
    title: 'Pattern Recognition',
    description: 'Identify sequence progressions, Fibonacci variants & number codes.',
    badge: 'SEQUENCES',
    badgeColor: 'bg-emerald-100 text-emerald-700 border-emerald-300'
  },
  {
    id: 'memory',
    icon: <Eye className="w-6 h-6 text-amber-600" />,
    emoji: '👀',
    title: 'Memory',
    description: 'Flash retention matrices, sequence recall & symbol positioning.',
    badge: 'RECALL',
    badgeColor: 'bg-amber-100 text-amber-700 border-amber-300'
  },
  {
    id: 'reaction',
    icon: <Zap className="w-6 h-6 text-rose-600" />,
    emoji: '⚡',
    title: 'Reaction',
    description: 'Stroop reflex tests, speed incongruence & split-second precision.',
    badge: 'REFLEX',
    badgeColor: 'bg-rose-100 text-rose-700 border-rose-300'
  },
  {
    id: 'random',
    icon: <Dices className="w-6 h-6 text-pink-600" />,
    emoji: '🎲',
    title: 'Random Challenge',
    description: 'Dynamic gauntlet of all categories shifting round by round.',
    badge: 'ALL-STAR',
    badgeColor: 'bg-purple-100 text-purple-700 border-purple-300'
  }
];

export const HomeScreen: React.FC<HomeScreenProps> = ({
  selectedCategory,
  onSelectCategory,
  onStartClick,
  userProfile,
  onUpdatePlayerName,
  dailyMissions,
  onClaimMission,
  onRerollMission,
  onOpenSoundSettings,
  onOpenAuthModal
}) => {
  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState(userProfile.playerName);

  const handleSaveName = () => {
    if (tempName.trim()) {
      onUpdatePlayerName(tempName.trim());
    }
    setIsEditingName(false);
  };

  return (
    <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-12">
      
      {/* Centered Hero Section */}
      <section className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-pink-300/80 text-pink-700 text-xs font-mono tracking-wider shadow-sm animate-pulse-slow">
          <Sparkles className="w-3.5 h-3.5 text-pink-500" />
          <span>🌸 CHERRY BLOSSOM NEURAL ARENA</span>
          <span className="w-1.5 h-1.5 rounded-full bg-pink-400" />
          <span>SOFT LINEN SUITE</span>
        </div>

        <h1 className="font-cyber font-black text-4xl sm:text-6xl lg:text-7xl tracking-wider bg-gradient-to-r from-pink-600 via-rose-500 to-amber-700 bg-clip-text text-transparent drop-shadow-sm">
          🌸 BRAIN BATTLE
        </h1>

        <p className="font-heading text-lg sm:text-2xl text-stone-700 font-semibold tracking-wide">
          "Think fast. Outsmart your opponent."
        </p>

        {/* Player Profile Quick Action Bar with Animated XP */}
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-stone-500">
          <div className="flex items-center gap-2 bg-white/80 px-3 py-1.5 rounded-xl border border-pink-200 shadow-sm">
            <span className="text-stone-400 font-bold">OPERATOR:</span>
            {isEditingName ? (
              <div className="flex items-center gap-1.5">
                <input
                  type="text"
                  value={tempName}
                  onChange={(e) => setTempName(e.target.value)}
                  maxLength={16}
                  autoFocus
                  className="px-2 py-0.5 rounded-lg bg-white border border-pink-400 text-pink-700 text-xs focus:outline-none shadow-sm"
                />
                <button
                  onClick={handleSaveName}
                  className="px-2.5 py-0.5 rounded-lg bg-pink-500 text-white text-xs font-bold hover:bg-pink-600 cursor-pointer shadow-sm"
                >
                  SAVE
                </button>
              </div>
            ) : (
              <button
                onClick={() => setIsEditingName(true)}
                className="flex items-center gap-1.5 text-pink-600 hover:text-pink-700 font-semibold underline underline-offset-4 decoration-pink-300 cursor-pointer"
              >
                <span>{userProfile.playerName}</span>
                <span className="text-[10px] text-stone-400">(edit)</span>
              </button>
            )}
          </div>

          {/* Smooth Counting Animated XP Counter Widget */}
          <AnimatedXPIndicator
            currentXP={userProfile.xp}
            level={userProfile.level}
            size="sm"
            showLevel={true}
            showProgressBar={true}
          />

          {/* Sound Settings Quick Shortcut */}
          <button
            onClick={() => {
              sound.playSelect();
              onOpenSoundSettings();
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/80 hover:bg-pink-50 border border-pink-200 hover:border-pink-300 text-stone-700 hover:text-pink-600 transition-all cursor-pointer shadow-sm font-semibold"
          >
            <Sliders className="w-3.5 h-3.5 text-pink-500" />
            <span>SOUND SETTINGS</span>
          </button>
        </div>

        {/* Small Color-Coded Visual Badges Dashboard Strip */}
        <div className="pt-2">
          <DashboardCategoryBar
            selectedCategory={selectedCategory}
            onSelectCategory={(cat) => {
              sound.playSelect();
              onSelectCategory(cat);
            }}
          />
        </div>
      </section>

      {/* Stats Summary Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
        
        {/* Best Score */}
        <div className="cyber-panel rounded-2xl p-5 border border-amber-200 relative overflow-hidden group hover:border-amber-300 transition-all shadow-sm bg-white/80">
          <div className="absolute top-0 right-0 w-24 h-24 bg-amber-200/20 rounded-full blur-xl pointer-events-none" />
          <div className="flex items-center justify-between">
            <span className="font-heading font-semibold text-xs tracking-wider uppercase text-stone-500">
              Best Score
            </span>
            <Trophy className="w-5 h-5 text-amber-500 group-hover:scale-110 transition-transform" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-cyber text-2xl sm:text-3xl font-extrabold text-amber-700">
              {userProfile.bestScore.toLocaleString()}
            </span>
            <span className="text-xs text-amber-600/80 font-mono">PTS</span>
          </div>
        </div>

        {/* Current Streak */}
        <div className="cyber-panel rounded-2xl p-5 border border-rose-200 relative overflow-hidden group hover:border-rose-300 transition-all shadow-sm bg-white/80">
          <div className="absolute top-0 right-0 w-24 h-24 bg-rose-200/20 rounded-full blur-xl pointer-events-none" />
          <div className="flex items-center justify-between">
            <span className="font-heading font-semibold text-xs tracking-wider uppercase text-stone-500">
              Current Streak
            </span>
            <Flame className="w-5 h-5 text-rose-500 group-hover:scale-110 transition-transform" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-cyber text-2xl sm:text-3xl font-extrabold text-rose-600">
              ×{userProfile.currentStreak}
            </span>
            <span className="text-xs text-rose-500 font-mono">WINS</span>
          </div>
        </div>

        {/* Games Played */}
        <div className="cyber-panel rounded-2xl p-5 border border-pink-200 relative overflow-hidden group hover:border-pink-300 transition-all shadow-sm bg-white/80">
          <div className="absolute top-0 right-0 w-24 h-24 bg-pink-200/20 rounded-full blur-xl pointer-events-none" />
          <div className="flex items-center justify-between">
            <span className="font-heading font-semibold text-xs tracking-wider uppercase text-stone-500">
              Games Played
            </span>
            <Gamepad2 className="w-5 h-5 text-pink-500 group-hover:scale-110 transition-transform" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-cyber text-2xl sm:text-3xl font-extrabold text-pink-700">
              {userProfile.gamesPlayed}
            </span>
            <span className="text-xs text-pink-600 font-mono">MATCHES</span>
          </div>
        </div>

      </section>

      {/* DAILY MISSIONS SYSTEM (Integrated on Home Screen) */}
      <DailyMissionsCard
        missions={dailyMissions}
        onClaimMission={onClaimMission}
        onRerollMission={onRerollMission}
        userStreak={userProfile.currentStreak}
      />

      {/* Mode Selector Section */}
      <section className="space-y-6">
        <div className="text-center space-y-1">
          <h2 className="font-cyber font-bold text-2xl sm:text-3xl text-stone-900 tracking-wider">
            CHOOSE YOUR CHALLENGE
          </h2>
          <p className="text-stone-600 font-heading text-sm">
            Select a cognitive discipline or tackle the shifting Random Challenge gauntlet
          </p>
        </div>

        {/* Modes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {MODES.map((mode) => {
            const isSelected = selectedCategory === mode.id;
            const meta = CATEGORY_META_MAP[mode.id] || CATEGORY_META_MAP.random;

            return (
              <div
                key={mode.id}
                onClick={() => {
                  sound.playSelect();
                  onSelectCategory(mode.id);
                }}
                onMouseEnter={() => sound.playHover()}
                className={`relative group rounded-3xl p-6 transition-all duration-300 cursor-pointer overflow-hidden border ${
                  isSelected
                    ? `bg-gradient-to-b from-white to-pink-50/80 ${meta.borderColor} ring-2 ring-pink-300 shadow-lg scale-[1.02]`
                    : 'bg-white/85 border-pink-200 hover:border-pink-300 hover:shadow-md hover:scale-[1.01]'
                }`}
              >
                {/* Glow pill */}
                {isSelected && (
                  <div className={`absolute top-0 right-0 -mr-8 -mt-8 w-28 h-28 bg-pink-300/30 rounded-full blur-xl pointer-events-none`} />
                )}

                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-2xl border transition-colors ${
                      isSelected 
                        ? `${meta.bgLight} ${meta.borderColor} ${meta.textColor}` 
                        : 'bg-stone-100/70 border-stone-200 text-stone-600 group-hover:bg-pink-50 group-hover:text-pink-600'
                    }`}>
                      {mode.icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xl">{mode.emoji}</span>
                        <h3 className="font-cyber font-bold text-lg text-stone-800 group-hover:text-pink-600 transition-colors">
                          {mode.title}
                        </h3>
                      </div>
                      <div className="mt-1">
                        <CategoryBadge
                          category={mode.id}
                          size="sm"
                          showIcon={false}
                          showDot={true}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-xs font-sans text-stone-600 leading-relaxed min-h-[38px]">
                  {mode.description}
                </p>

                {/* Selection state footer */}
                <div className="mt-5 pt-3 border-t border-pink-100 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-stone-400 group-hover:text-pink-600 transition-colors">
                    {isSelected ? 'SELECTED CHALLENGE' : 'CLICK TO SELECT'}
                  </span>
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-transform ${
                    isSelected ? 'bg-pink-500 text-white' : 'bg-stone-100 text-stone-400 group-hover:translate-x-1 group-hover:text-pink-600'
                  }`}>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Main Start Battle Action Bar */}
      <section className="text-center pt-4 max-w-md mx-auto space-y-3">
        <button
          onClick={() => {
            sound.playStart();
            onStartClick();
          }}
          onMouseEnter={() => sound.playHover()}
          className="group relative w-full py-4 px-8 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-amber-600 hover:from-pink-600 hover:to-amber-700 text-white font-cyber font-black text-lg tracking-wider transition-all duration-300 shadow-lg shadow-pink-500/25 hover:shadow-xl hover:shadow-pink-500/35 hover:scale-[1.02] active:scale-[0.98] cursor-pointer flex items-center justify-center gap-3 overflow-hidden"
        >
          <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-out pointer-events-none" />
          <span>START BATTLE</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>

        <p className="text-xs text-stone-500 font-mono">
          Timed 3-Minute Sessions • Dynamic AI Questions Every Round
        </p>
      </section>

    </div>
  );
};
