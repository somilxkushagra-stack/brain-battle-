import React from 'react';
import { HelpCircle, X, Flame, Clock, Target, Zap } from 'lucide-react';
import { sound } from '../utils/audio';

interface HowToPlayModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HowToPlayModal: React.FC<HowToPlayModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/40 backdrop-blur-md animate-fadeIn">
      
      <div className="relative w-full max-w-2xl cyber-panel rounded-3xl p-6 sm:p-8 border border-pink-300 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-pink-200/80 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-pink-100 text-pink-600 border border-pink-300">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-cyber font-black text-xl sm:text-2xl text-stone-800 tracking-wider">
                TACTICAL GUIDE
              </h2>
              <p className="text-xs text-stone-500 font-heading">
                Rules of engagement & scoring mechanics.
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              sound.playSelect();
              onClose();
            }}
            className="p-2 rounded-xl bg-white border border-stone-200 text-stone-400 hover:text-stone-700 transition-all cursor-pointer shadow-sm"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto flex-1 pr-1 space-y-4 my-4 font-sans text-sm text-stone-700">
          
          {/* Rule 1: 10 Rounds Battle */}
          <div className="p-4 rounded-2xl bg-white border border-stone-200 shadow-sm space-y-1.5">
            <div className="flex items-center gap-2 text-pink-700 font-cyber font-bold text-sm">
              <Target className="w-4 h-4 text-pink-500" />
              <span>1. 10 ROUNDS OF SPEED & ACCURACY</span>
            </div>
            <p className="text-xs text-stone-600 leading-relaxed">
              Every battle consists of 10 rapid-fire cognitive questions. You have 3 minutes (180 seconds) per round to solve each challenge.
            </p>
          </div>

          {/* Rule 2: Multiplier & Streaks */}
          <div className="p-4 rounded-2xl bg-white border border-stone-200 shadow-sm space-y-1.5">
            <div className="flex items-center gap-2 text-rose-700 font-cyber font-bold text-sm">
              <Flame className="w-4 h-4 text-rose-500" />
              <span>2. STREAK MULTIPLIERS (UP TO 5X)</span>
            </div>
            <p className="text-xs text-stone-600 leading-relaxed">
              Consecutive correct answers build your Streak multiplier (×1.25, ×1.5, ×2.0+). A single mistake resets your streak multiplier back to 1.
            </p>
          </div>

          {/* Rule 3: Speed Bonus */}
          <div className="p-4 rounded-2xl bg-white border border-stone-200 shadow-sm space-y-1.5">
            <div className="flex items-center gap-2 text-amber-700 font-cyber font-bold text-sm">
              <Clock className="w-4 h-4 text-amber-500" />
              <span>3. SPEED BONUS POINTS</span>
            </div>
            <p className="text-xs text-stone-600 leading-relaxed">
              Answering rapidly with time remaining grants bonus points (up to +150 pts). Take your time or solve quickly for extra glory.
            </p>
          </div>

          {/* Rule 4: Keyboard Hotkeys */}
          <div className="p-4 rounded-2xl bg-white border border-stone-200 shadow-sm space-y-1.5">
            <div className="flex items-center gap-2 text-purple-700 font-cyber font-bold text-sm">
              <Zap className="w-4 h-4 text-purple-500" />
              <span>4. INSTANT KEYBOARD HOTKEYS</span>
            </div>
            <p className="text-xs text-stone-600 leading-relaxed">
              Use keys <kbd className="px-1.5 py-0.5 rounded bg-stone-100 border border-stone-300 text-stone-800 font-mono text-[11px]">1</kbd> <kbd className="px-1.5 py-0.5 rounded bg-stone-100 border border-stone-300 text-stone-800 font-mono text-[11px]">2</kbd> <kbd className="px-1.5 py-0.5 rounded bg-stone-100 border border-stone-300 text-stone-800 font-mono text-[11px]">3</kbd> <kbd className="px-1.5 py-0.5 rounded bg-stone-100 border border-stone-300 text-stone-800 font-mono text-[11px]">4</kbd> or <kbd className="px-1.5 py-0.5 rounded bg-stone-100 border border-stone-300 text-stone-800 font-mono text-[11px]">A</kbd> <kbd className="px-1.5 py-0.5 rounded bg-stone-100 border border-stone-300 text-stone-800 font-mono text-[11px]">B</kbd> <kbd className="px-1.5 py-0.5 rounded bg-stone-100 border border-stone-300 text-stone-800 font-mono text-[11px]">C</kbd> <kbd className="px-1.5 py-0.5 rounded bg-stone-100 border border-stone-300 text-stone-800 font-mono text-[11px]">D</kbd> for quick responses.
            </p>
          </div>

        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-pink-200 flex justify-end">
          <button
            onClick={() => {
              sound.playSelect();
              onClose();
            }}
            className="px-6 py-2 rounded-xl bg-pink-500 hover:bg-pink-600 text-white font-cyber font-bold text-xs tracking-wider cursor-pointer shadow-md shadow-pink-500/20"
          >
            UNDERSTOOD
          </button>
        </div>

      </div>
    </div>
  );
};
