import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, Zap, Award, ArrowUpRight } from 'lucide-react';

interface AnimatedXPIndicatorProps {
  currentXP: number;
  level: number;
  showLevel?: boolean;
  showProgressBar?: boolean;
  showDeltaFloater?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onLevelUp?: (newLevel: number) => void;
}

export const AnimatedXPIndicator: React.FC<AnimatedXPIndicatorProps> = ({
  currentXP,
  level,
  showLevel = true,
  showProgressBar = true,
  showDeltaFloater = true,
  size = 'md',
  className = ''
}) => {
  const [displayXP, setDisplayXP] = useState(currentXP);
  const [recentDelta, setRecentDelta] = useState<number | null>(null);
  const [isPulsing, setIsPulsing] = useState(false);
  const prevXPRef = useRef(currentXP);

  useEffect(() => {
    const prevXP = prevXPRef.current;
    if (currentXP === prevXP) return;

    const diff = currentXP - prevXP;
    prevXPRef.current = currentXP;

    if (diff > 0) {
      setRecentDelta(diff);
      setIsPulsing(true);

      const timer = setTimeout(() => {
        setRecentDelta(null);
        setIsPulsing(false);
      }, 2600);

      // Smooth count up animation
      const duration = Math.min(1800, Math.max(700, diff * 3));
      const startTime = performance.now();
      const startXP = prevXP;

      let animationFrameId: number;

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        // Ease out cubic
        const ease = 1 - Math.pow(1 - progress, 3);
        const nextVal = Math.round(startXP + ease * diff);

        setDisplayXP(nextVal);

        if (progress < 1) {
          animationFrameId = requestAnimationFrame(step);
        } else {
          setDisplayXP(currentXP);
        }
      };

      animationFrameId = requestAnimationFrame(step);

      return () => {
        cancelAnimationFrame(animationFrameId);
        clearTimeout(timer);
      };
    } else {
      setDisplayXP(currentXP);
    }
  }, [currentXP]);

  const levelProgress = displayXP % 1000;
  const progressPercent = Math.min(100, Math.max(0, (levelProgress / 1000) * 100));

  const sizeStyles = {
    sm: {
      container: 'px-2.5 py-1 text-xs',
      avatar: 'w-6 h-6 text-[11px]',
      font: 'text-xs',
      bar: 'w-20 h-1.5'
    },
    md: {
      container: 'px-3.5 py-1.5 text-xs',
      avatar: 'w-8 h-8 text-sm',
      font: 'text-xs',
      bar: 'w-28 h-2'
    },
    lg: {
      container: 'px-5 py-3 text-sm',
      avatar: 'w-11 h-11 text-base',
      font: 'text-sm',
      bar: 'w-44 h-2.5'
    }
  }[size];

  return (
    <div className={`relative inline-flex items-center gap-3 rounded-2xl bg-white/90 border transition-all duration-300 shadow-sm backdrop-blur-md ${
      isPulsing ? 'border-amber-400 ring-2 ring-amber-300/60 shadow-amber-200/50 shadow-md scale-[1.02]' : 'border-pink-200/90'
    } ${sizeStyles.container} ${className}`}>
      
      {/* Floating XP Gain Badge Animation */}
      {showDeltaFloater && recentDelta !== null && (
        <div className="absolute -top-7 right-2 flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-rose-500 text-white font-cyber font-black text-xs shadow-lg animate-bounce z-30 pointer-events-none">
          <Sparkles className="w-3 h-3 animate-spin" />
          <span>+{recentDelta} XP</span>
        </div>
      )}

      {/* Level Avatar Badge */}
      {showLevel && (
        <div className={`relative flex items-center justify-center rounded-xl bg-gradient-to-br from-pink-100 to-rose-200 border border-pink-300 text-pink-700 font-cyber font-black shrink-0 ${sizeStyles.avatar} ${
          isPulsing ? 'animate-pulse' : ''
        }`}>
          <span>L{level}</span>
          <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-amber-400 ring-1 ring-white" />
        </div>
      )}

      {/* XP Counters & Bar */}
      <div className="flex flex-col justify-center min-w-0">
        <div className="flex items-center justify-between gap-3 font-heading font-bold text-stone-700 leading-tight">
          <span className="flex items-center gap-1 text-stone-500 font-mono text-[11px]">
            <Zap className={`w-3 h-3 ${isPulsing ? 'text-amber-500 fill-amber-400' : 'text-pink-500'}`} />
            <span>LEVEL {level}</span>
          </span>

          <span className="font-mono text-pink-600 font-bold text-[11px]">
            <strong className="font-cyber font-extrabold text-stone-900 text-xs">
              {levelProgress.toLocaleString()}
            </strong>
            <span className="text-stone-400 font-normal"> / 1,000 XP</span>
          </span>
        </div>

        {/* Smooth Animated Progress Bar */}
        {showProgressBar && (
          <div className={`mt-1 bg-stone-200/90 rounded-full overflow-hidden p-0.5 border border-stone-200/60 ${sizeStyles.bar}`}>
            <div
              className="h-full bg-gradient-to-r from-pink-400 via-rose-400 to-amber-500 rounded-full transition-all duration-300 ease-out shadow-xs"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        )}
      </div>

    </div>
  );
};
