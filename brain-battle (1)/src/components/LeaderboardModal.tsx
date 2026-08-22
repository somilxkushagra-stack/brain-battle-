import React, { useState } from 'react';
import { Trophy, X } from 'lucide-react';
import { LeaderboardEntry } from '../types/game';
import { sound } from '../utils/audio';

interface LeaderboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  entries: LeaderboardEntry[];
  currentPlayerName: string;
}

export const LeaderboardModal: React.FC<LeaderboardModalProps> = ({
  isOpen,
  onClose,
  entries,
  currentPlayerName
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'weekly' | 'today'>('all');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/40 backdrop-blur-md animate-fadeIn">
      
      {/* Modal Container */}
      <div className="relative w-full max-w-2xl cyber-panel rounded-3xl p-6 sm:p-8 border border-pink-300 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Ambient Glows */}
        <div className="absolute -top-20 -left-20 w-56 h-56 bg-pink-200/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -right-20 w-56 h-56 bg-amber-200/30 rounded-full blur-3xl pointer-events-none" />

        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-pink-200/80 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-pink-100 text-pink-600 border border-pink-300">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-cyber font-black text-xl sm:text-2xl text-stone-800 tracking-wider">
                🏆 GLOBAL LEADERBOARD
              </h2>
              <p className="text-xs text-stone-500 font-heading">
                Top synaptic champions across the Neural Arena.
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              sound.playSelect();
              onClose();
            }}
            className="p-2 rounded-xl bg-white border border-stone-200 text-stone-400 hover:text-stone-700 hover:border-stone-300 transition-all cursor-pointer shadow-sm"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Filters */}
        <div className="flex items-center gap-2 my-4">
          {(['all', 'weekly', 'today'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => {
                sound.playSelect();
                setActiveTab(tab);
              }}
              className={`px-4 py-1.5 rounded-xl font-mono text-xs font-bold uppercase transition-all cursor-pointer ${
                activeTab === tab
                  ? 'bg-pink-500 text-white shadow-md shadow-pink-400/30'
                  : 'bg-white text-stone-600 border border-stone-200 hover:border-pink-300'
              }`}
            >
              {tab === 'all' ? 'All-Time' : tab === 'weekly' ? 'This Week' : 'Today'}
            </button>
          ))}
        </div>

        {/* Table Content */}
        <div className="overflow-y-auto flex-1 pr-1 space-y-2.5">
          {entries.map((entry, index) => {
            const isTop3 = index < 3;
            const isCurrentUser = entry.isUser || entry.name.toLowerCase() === currentPlayerName.toLowerCase();

            return (
              <div
                key={entry.id}
                className={`flex items-center justify-between p-3.5 sm:p-4 rounded-2xl border transition-all ${
                  isCurrentUser
                    ? 'bg-pink-50 border-pink-400 ring-1 ring-pink-400/50 shadow-sm'
                    : isTop3
                    ? 'bg-white border-pink-200 hover:border-pink-300 shadow-sm'
                    : 'bg-stone-50/80 border-stone-200/80 hover:border-stone-300'
                }`}
              >
                {/* Left: Rank & Avatar & Name */}
                <div className="flex items-center gap-3.5">
                  {/* Rank Badge */}
                  <div
                    className={`flex items-center justify-center w-8 h-8 rounded-xl font-cyber font-black text-sm ${
                      index === 0
                        ? 'bg-amber-400 text-stone-900 shadow-md shadow-amber-400/40'
                        : index === 1
                        ? 'bg-stone-300 text-stone-900'
                        : index === 2
                        ? 'bg-amber-200 text-amber-900'
                        : 'bg-white border border-stone-200 text-stone-600'
                    }`}
                  >
                    {index + 1}
                  </div>

                  {/* Avatar Icon */}
                  <div className="text-xl sm:text-2xl">{entry.avatar}</div>

                  {/* Player Name */}
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-heading font-bold text-base sm:text-lg text-stone-800">
                        {entry.name}
                      </span>
                      {isCurrentUser && (
                        <span className="text-[10px] font-mono font-bold px-2 py-0.2 rounded-full bg-pink-500 text-white">
                          YOU
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] font-mono text-stone-500">
                      {entry.category.toUpperCase()} • {entry.difficulty.toUpperCase()}
                    </span>
                  </div>
                </div>

                {/* Right: Score */}
                <div className="text-right">
                  <div className="font-cyber font-black text-lg sm:text-xl text-amber-700">
                    {entry.score.toLocaleString()}
                  </div>
                  <span className="text-[10px] font-mono text-stone-400">POINTS</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal Footer */}
        <div className="mt-4 pt-3 border-t border-pink-200 flex items-center justify-between text-xs font-mono text-stone-500">
          <span>Updates automatically after every battle</span>
          <button
            onClick={() => {
              sound.playSelect();
              onClose();
            }}
            className="px-4 py-1.5 rounded-xl bg-white border border-stone-200 text-stone-700 hover:text-pink-600 cursor-pointer shadow-sm"
          >
            CLOSE
          </button>
        </div>

      </div>
    </div>
  );
};
