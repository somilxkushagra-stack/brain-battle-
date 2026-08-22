import React from 'react';
import { ArrowLeft, ArrowRight, Sparkles, Clock, Target } from 'lucide-react';
import { Difficulty, GameCategory } from '../types/game';
import { sound } from '../utils/audio';

interface DifficultyScreenProps {
  category: GameCategory;
  selectedDifficulty: Difficulty;
  onSelectDifficulty: (diff: Difficulty) => void;
  onContinue: () => void;
  onBack: () => void;
}

interface DifficultyCard {
  id: Difficulty;
  title: string;
  badge: string;
  subtitle: string;
  tagline: string;
  timeSeconds: number;
  basePoints: number;
  multiplier: string;
  emoji: string;
  colorBorder: string;
  colorBg: string;
  textColor: string;
  badgeStyle: string;
}

const DIFFICULTIES: DifficultyCard[] = [
  {
    id: 'easy',
    title: 'EASY',
    badge: 'BEGINNER',
    subtitle: 'For beginners',
    tagline: 'Foundational calculations, relaxed pacing & clear pattern sequences.',
    timeSeconds: 180,
    basePoints: 100,
    multiplier: '1.0×',
    emoji: '🌸',
    colorBorder: 'border-emerald-300 hover:border-emerald-400',
    colorBg: 'from-emerald-50/90 to-stone-50/80',
    textColor: 'text-emerald-700',
    badgeStyle: 'bg-emerald-100 text-emerald-800 border-emerald-300'
  },
  {
    id: 'medium',
    title: 'MEDIUM',
    badge: 'EXPERIENCED',
    subtitle: 'For experienced players',
    tagline: 'Multi-step logic, rapid algebraic manipulations & tighter questions.',
    timeSeconds: 180,
    basePoints: 250,
    multiplier: '1.5×',
    emoji: '🌺',
    colorBorder: 'border-pink-300 hover:border-pink-400',
    colorBg: 'from-pink-50/90 to-stone-50/80',
    textColor: 'text-pink-700',
    badgeStyle: 'bg-pink-100 text-pink-800 border-pink-300'
  },
  {
    id: 'hard',
    title: 'HARD',
    badge: 'BRAIN WARRIOR',
    subtitle: 'For brain warriors',
    tagline: 'High-entropy ciphers, modular arithmetic & intense precision tests.',
    timeSeconds: 180,
    basePoints: 500,
    multiplier: '2.5×',
    emoji: '💮',
    colorBorder: 'border-rose-300 hover:border-rose-400',
    colorBg: 'from-rose-50/90 to-stone-50/80',
    textColor: 'text-rose-700',
    badgeStyle: 'bg-rose-100 text-rose-800 border-rose-300'
  }
];

export const DifficultyScreen: React.FC<DifficultyScreenProps> = ({
  category,
  selectedDifficulty,
  onSelectDifficulty,
  onContinue,
  onBack
}) => {
  const currentDiffCard = DIFFICULTIES.find(d => d.id === selectedDifficulty) || DIFFICULTIES[1];

  return (
    <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-10">
      
      {/* Top Navigation */}
      <div className="flex items-center justify-between border-b border-pink-200/80 pb-4">
        <button
          onClick={() => {
            sound.playSelect();
            onBack();
          }}
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white hover:bg-pink-50 border border-stone-200 text-stone-600 hover:text-pink-600 text-sm font-heading font-semibold transition-all cursor-pointer shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>CHANGE ARENA</span>
        </button>

        <div className="flex items-center gap-2 font-mono text-xs text-stone-500">
          <span>SELECTED ARENA:</span>
          <span className="px-2.5 py-0.5 rounded-full bg-pink-100 border border-pink-300 text-pink-700 font-bold uppercase tracking-wider">
            {category}
          </span>
        </div>
      </div>

      {/* Screen Title */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-pink-700 bg-pink-100 border border-pink-300 px-3 py-1 rounded-full shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-pink-500" />
          <span>DIFFICULTY CALIBRATION</span>
        </div>
        <h2 className="font-cyber font-black text-3xl sm:text-5xl text-stone-800 tracking-wider">
          SELECT DIFFICULTY
        </h2>
        <p className="text-sm sm:text-base text-stone-600 font-heading">
          Adjust the neural complexity for this 10-round cognitive battle.
        </p>
      </div>

      {/* 3 Large Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
        {DIFFICULTIES.map((diff) => {
          const isSelected = selectedDifficulty === diff.id;

          return (
            <button
              key={diff.id}
              onClick={() => {
                sound.playSelect();
                onSelectDifficulty(diff.id);
              }}
              onMouseEnter={() => sound.playHover()}
              className={`group relative text-left p-6 sm:p-7 rounded-3xl transition-all duration-300 cursor-pointer overflow-hidden border bg-gradient-to-b ${diff.colorBg} ${
                isSelected
                  ? `ring-2 ring-pink-400 ${diff.colorBorder} shadow-xl scale-[1.03]`
                  : `border-stone-200/90 hover:border-pink-300 hover:scale-[1.01] opacity-85 hover:opacity-100 shadow-sm`
              }`}
            >
              {/* Active indicator bar */}
              {isSelected && (
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-pink-400 via-rose-400 to-amber-400" />
              )}

              {/* Header with Emoji & Badge */}
              <div className="flex items-start justify-between">
                <div className="text-3xl sm:text-4xl">{diff.emoji}</div>
                <span
                  className={`text-[10px] font-mono tracking-wider px-2.5 py-1 rounded-full font-bold uppercase border ${diff.badgeStyle}`}
                >
                  {diff.badge}
                </span>
              </div>

              {/* Card Title & Subtitle */}
              <div className="mt-5">
                <h3 className={`font-cyber font-black text-2xl tracking-wider ${diff.textColor}`}>
                  {diff.title}
                </h3>
                <p className="font-heading font-bold text-base text-stone-800 mt-1">
                  {diff.subtitle}
                </p>
                <p className="text-xs text-stone-600 mt-2 font-sans leading-relaxed">
                  {diff.tagline}
                </p>
              </div>

              {/* Tactical Metrics Grid */}
              <div className="mt-6 pt-5 border-t border-stone-200/80 grid grid-cols-2 gap-3 text-xs font-mono">
                
                <div className="p-2.5 rounded-xl bg-white/90 border border-stone-200 shadow-sm">
                  <span className="text-[10px] text-stone-500 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-pink-500" /> TIME LIMIT
                  </span>
                  <span className="text-sm font-bold text-stone-800 mt-0.5 block">
                    3 mins / round
                  </span>
                </div>

                <div className="p-2.5 rounded-xl bg-white/90 border border-stone-200 shadow-sm">
                  <span className="text-[10px] text-stone-500 flex items-center gap-1">
                    <Target className="w-3 h-3 text-amber-500" /> BASE SCORE
                  </span>
                  <span className="text-sm font-bold text-amber-700 mt-0.5 block">
                    +{diff.basePoints} pts
                  </span>
                </div>

              </div>

              {/* Selection Radio Footer */}
              <div className="mt-5 flex items-center justify-between text-xs font-heading font-semibold text-stone-600">
                <span className={isSelected ? diff.textColor : ''}>
                  {isSelected ? '● ACTIVE LEVEL' : '○ CLICK TO SELECT'}
                </span>
                <span className="font-mono text-xs font-bold text-stone-700">
                  {diff.multiplier} MULTIPLIER
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected difficulty brief & CONTINUE Button */}
      <div className="cyber-panel rounded-3xl p-6 sm:p-8 border border-pink-300 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md">
        
        <div className="space-y-1 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <span className="text-xl">{currentDiffCard.emoji}</span>
            <span className="font-cyber font-bold text-lg text-stone-800">
              {currentDiffCard.title} ARENA CALIBRATED
            </span>
          </div>
          <p className="text-xs sm:text-sm text-stone-600 font-sans">
            Timer: <span className="text-pink-600 font-mono font-bold">3 mins (180s)</span> | Base: <span className="text-amber-700 font-mono font-bold">+{currentDiffCard.basePoints} pts</span> | Total: <span className="text-rose-600 font-mono font-bold">10 Rounds</span>
          </p>
        </div>

        {/* CONTINUE BUTTON */}
        <button
          onClick={() => {
            sound.playStart();
            onContinue();
          }}
          onMouseEnter={() => sound.playHover()}
          className="w-full sm:w-auto px-10 py-4 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-amber-500 hover:from-pink-600 hover:to-rose-600 text-white font-cyber font-black text-lg tracking-wider shadow-lg shadow-pink-500/25 hover:shadow-pink-500/40 hover:scale-105 active:scale-95 transition-all duration-200 flex items-center justify-center gap-3 cursor-pointer group"
        >
          <span>CONTINUE</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
        </button>

      </div>

    </div>
  );
};
