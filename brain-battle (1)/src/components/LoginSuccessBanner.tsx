import React, { useEffect } from 'react';
import { Sparkles, Trophy, Flame, Zap, ArrowRight, Brain, X } from 'lucide-react';
import { UserProfile } from '../types/game';
import { sound } from '../utils/audio';

interface LoginSuccessBannerProps {
  userProfile: UserProfile;
  onDismiss: () => void;
}

export const LoginSuccessBanner: React.FC<LoginSuccessBannerProps> = ({
  userProfile,
  onDismiss
}) => {
  useEffect(() => {
    sound.playSelect();
    const timer = setTimeout(() => {
      onDismiss();
    }, 6000);
    return () => clearTimeout(timer);
  }, [onDismiss]);

  return (
    <div className="fixed top-20 left-1/2 -translate-x-1/2 z-40 w-full max-w-xl px-4 animate-fadeIn">
      <div className="relative rounded-3xl p-5 sm:p-6 bg-slate-900/95 border border-pink-500/50 backdrop-blur-2xl text-white shadow-2xl shadow-pink-500/20 overflow-hidden">
        
        {/* Top gradient edge */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-pink-500 via-rose-400 to-amber-400" />
        
        {/* Close Button */}
        <button
          onClick={onDismiss}
          className="absolute top-4 right-4 p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-start gap-4">
          
          {/* Avatar Icon */}
          <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-500/20 to-purple-500/20 border border-pink-400/60 text-2xl shrink-0 shadow-md">
            {userProfile.avatar || '🧠'}
          </div>

          <div className="flex-1 space-y-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-cyber font-black text-lg sm:text-xl text-white tracking-wide">
                  WELCOME BACK, {userProfile.playerName.toUpperCase()} 👋
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                  ONLINE
                </span>
              </div>
              <p className="text-xs font-heading font-semibold text-pink-300">
                Neural systems synced. Your battle stats are loaded.
              </p>
            </div>

            {/* Stats Dashboard Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
              
              {/* Level */}
              <div className="p-2 rounded-xl bg-slate-800/80 border border-slate-700 text-center">
                <span className="text-[10px] font-mono text-slate-400 uppercase block">
                  Level
                </span>
                <span className="font-cyber font-bold text-sm text-pink-400 mt-0.5 block">
                  Lvl {userProfile.level}
                </span>
              </div>

              {/* XP */}
              <div className="p-2 rounded-xl bg-slate-800/80 border border-slate-700 text-center">
                <span className="text-[10px] font-mono text-slate-400 uppercase block">
                  Total XP
                </span>
                <span className="font-cyber font-bold text-sm text-purple-400 mt-0.5 block">
                  {userProfile.xp.toLocaleString()}
                </span>
              </div>

              {/* Streak */}
              <div className="p-2 rounded-xl bg-slate-800/80 border border-slate-700 text-center">
                <span className="text-[10px] font-mono text-slate-400 uppercase block">
                  Streak
                </span>
                <span className="font-cyber font-bold text-sm text-rose-400 mt-0.5 block">
                  ×{userProfile.currentStreak}
                </span>
              </div>

              {/* Best Score */}
              <div className="p-2 rounded-xl bg-slate-800/80 border border-slate-700 text-center">
                <span className="text-[10px] font-mono text-slate-400 uppercase block">
                  Best Score
                </span>
                <span className="font-cyber font-bold text-sm text-amber-400 mt-0.5 block">
                  {userProfile.bestScore.toLocaleString()}
                </span>
              </div>

            </div>

            <div className="flex justify-end pt-1">
              <button
                onClick={onDismiss}
                className="inline-flex items-center gap-1.5 text-xs font-cyber font-bold text-pink-400 hover:text-pink-300 transition-colors cursor-pointer"
              >
                <span>ENTER ARENA</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
