import React, { useEffect, useState } from 'react';
import { Flame, Sparkles, Zap } from 'lucide-react';

interface StreakFireProps {
  streak: number;
  maxStreak?: number;
  className?: string;
}

export const StreakFire: React.FC<StreakFireProps> = ({
  streak,
  maxStreak,
  className = ''
}) => {
  const [isBumping, setIsBumping] = useState(false);

  // Trigger brief bounce animation whenever streak increases
  useEffect(() => {
    if (streak > 0) {
      setIsBumping(true);
      const t = setTimeout(() => setIsBumping(false), 600);
      return () => clearTimeout(t);
    }
  }, [streak]);

  // Determine intensity tier
  // Tier 0: 0-1 (Dormant)
  // Tier 1: 2 (Warming Up)
  // Tier 2: 3-4 (On Fire)
  // Tier 3: 5-6 (Inferno / Supercharged)
  // Tier 4: 7+ (Godlike / Hyper Plasma)
  const getTier = (s: number) => {
    if (s <= 1) return 0;
    if (s === 2) return 1;
    if (s <= 4) return 2;
    if (s <= 6) return 3;
    return 4;
  };

  const tier = getTier(streak);

  // Visual styling configurations based on flame intensity
  const tierConfig = [
    {
      label: 'STREAK',
      bg: 'bg-white/90 border-stone-200 text-stone-500 shadow-xs',
      flameColor: 'text-stone-400',
      glow: '',
      multiplier: '1.0x',
      flameScale: 'scale-90',
      flameAnim: '',
      sparkles: false,
      tagBg: 'bg-stone-100 text-stone-600 border-stone-200'
    },
    {
      label: 'WARMING UP',
      bg: 'bg-gradient-to-r from-amber-50 to-orange-50/90 border-amber-300 text-amber-800 shadow-sm ring-1 ring-amber-300/40',
      flameColor: 'text-amber-500 fill-amber-400',
      glow: 'shadow-[0_0_12px_rgba(245,158,11,0.35)]',
      multiplier: '1.5x',
      flameScale: 'scale-105',
      flameAnim: 'animate-pulse',
      sparkles: false,
      tagBg: 'bg-amber-100/90 text-amber-800 border-amber-300'
    },
    {
      label: 'ON FIRE',
      bg: 'bg-gradient-to-r from-orange-50 via-rose-50 to-pink-50 border-orange-400 text-rose-800 shadow-md ring-2 ring-orange-300/60',
      flameColor: 'text-orange-500 fill-orange-400',
      glow: 'shadow-[0_0_20px_rgba(249,115,22,0.45)]',
      multiplier: `${1 + streak * 0.25}x`,
      flameScale: 'scale-125',
      flameAnim: 'animate-bounce',
      sparkles: true,
      tagBg: 'bg-gradient-to-r from-orange-100 to-rose-100 text-rose-800 border-orange-300'
    },
    {
      label: 'INFERNO',
      bg: 'bg-gradient-to-r from-rose-100 via-pink-100 to-amber-100 border-rose-500 text-rose-900 shadow-lg ring-2 ring-rose-400/80',
      flameColor: 'text-rose-600 fill-rose-500',
      glow: 'shadow-[0_0_28px_rgba(225,29,72,0.55)]',
      multiplier: `${1 + streak * 0.25}x`,
      flameScale: 'scale-135',
      flameAnim: 'animate-bounce',
      sparkles: true,
      tagBg: 'bg-gradient-to-r from-rose-500 to-amber-500 text-white border-rose-400'
    },
    {
      label: 'UNSTOPPABLE',
      bg: 'bg-gradient-to-r from-purple-100 via-pink-100 to-amber-100 border-purple-500 text-purple-950 shadow-xl ring-2 ring-pink-400',
      flameColor: 'text-purple-600 fill-pink-500',
      glow: 'shadow-[0_0_36px_rgba(168,85,247,0.65)]',
      multiplier: `${1 + streak * 0.25}x`,
      flameScale: 'scale-150',
      flameAnim: 'animate-bounce',
      sparkles: true,
      tagBg: 'bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 text-white border-purple-400'
    }
  ][tier];

  return (
    <div
      className={`relative inline-flex items-center gap-2.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-2xl border transition-all duration-300 select-none backdrop-blur-md ${tierConfig.bg} ${tierConfig.glow} ${
        isBumping ? 'scale-110 -translate-y-0.5' : 'scale-100'
      } ${className}`}
    >
      {/* Dynamic Animated Flame Core */}
      <div className="relative flex items-center justify-center">
        {/* Radiant flame ambient back-halo for high streaks */}
        {tier >= 2 && (
          <div
            className={`absolute -inset-2 rounded-full blur-md opacity-75 pointer-events-none transition-all duration-300 ${
              tier === 2
                ? 'bg-orange-400/40 animate-pulse'
                : tier === 3
                ? 'bg-rose-500/50 animate-ping'
                : 'bg-gradient-to-r from-purple-500 via-pink-500 to-amber-400 opacity-80 blur-lg animate-pulse'
            }`}
          />
        )}

        {/* Multi-layered Custom SVG Flame Animation */}
        <div className={`relative transition-transform duration-300 ${tierConfig.flameScale} ${tierConfig.flameAnim}`}>
          <svg
            viewBox="0 0 24 24"
            className={`w-6 h-6 sm:w-7 sm:h-7 transition-all duration-300 ${
              tier === 0
                ? 'text-stone-400 fill-stone-200'
                : tier === 1
                ? 'text-amber-500 fill-amber-400 drop-shadow-[0_2px_4px_rgba(245,158,11,0.4)]'
                : tier === 2
                ? 'text-orange-500 fill-amber-300 drop-shadow-[0_2px_8px_rgba(249,115,22,0.6)]'
                : tier === 3
                ? 'text-rose-600 fill-amber-300 drop-shadow-[0_2px_12px_rgba(225,29,72,0.8)]'
                : 'text-purple-600 fill-pink-300 drop-shadow-[0_2px_16px_rgba(168,85,247,0.9)]'
            }`}
          >
            {/* Outer Flame Path */}
            <path
              d="M12 2C8.5 7.5 7 9.5 7 13.5C7 16.54 9.46 19 12.5 19C15.54 19 18 16.54 18 13.5C18 9 15.5 5 12 2Z"
              className={tier >= 2 ? 'animate-pulse' : ''}
            />
            {/* Inner Core Flame */}
            {tier >= 1 && (
              <path
                d="M12 9C10.5 11.5 10 13 10 14.5C10 16 11 17 12 17C13 17 14 16 14 14.5C14 12.5 13 10.5 12 9Z"
                fill={tier >= 3 ? '#ffffff' : '#fef08a'}
                opacity={0.9}
              />
            )}
          </svg>

          {/* Floating Sparkles & Lightning for high streaks */}
          {tierConfig.sparkles && (
            <>
              <Sparkles className="absolute -top-2 -right-2 w-3.5 h-3.5 text-amber-400 animate-spin pointer-events-none" />
              {tier >= 3 && (
                <Zap className="absolute -bottom-1 -left-2 w-3.5 h-3.5 text-yellow-400 fill-yellow-300 animate-bounce pointer-events-none" />
              )}
            </>
          )}
        </div>
      </div>

      {/* Text Info */}
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5 leading-none">
          <span className="font-cyber font-black text-sm sm:text-base tracking-wide">
            STREAK ×{Math.max(1, streak)}
          </span>
          {tier >= 2 && (
            <span className={`px-1.5 py-0.5 rounded-md text-[9px] font-cyber font-extrabold tracking-wider border uppercase shadow-xs ${tierConfig.tagBg}`}>
              {tierConfig.label}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 mt-0.5 text-[10px] font-mono font-bold leading-tight">
          <span className={tier >= 1 ? 'text-amber-700' : 'text-stone-400'}>
            Multiplier: <strong className="font-extrabold">{tierConfig.multiplier}</strong>
          </span>
        </div>
      </div>

      {/* Floating combo milestone popover */}
      {isBumping && streak >= 3 && (
        <div className="absolute -top-7 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-gradient-to-r from-rose-600 via-pink-600 to-amber-500 text-white font-cyber text-[10px] font-black tracking-widest shadow-lg animate-bounce pointer-events-none whitespace-nowrap z-30">
          🔥 {tierConfig.label}!
        </div>
      )}
    </div>
  );
};
