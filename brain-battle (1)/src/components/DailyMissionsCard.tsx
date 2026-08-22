import React, { useState, useEffect } from 'react';
import { 
  Target, 
  Clock, 
  Sparkles, 
  CheckCircle2, 
  Flame, 
  RotateCw, 
  Gift, 
  Award,
  ChevronRight,
  Zap
} from 'lucide-react';
import { DailyMission } from '../types/game';
import { missionsService } from '../services/missionsService';
import { sound } from '../utils/audio';

interface DailyMissionsCardProps {
  missions: DailyMission[];
  onClaimMission: (missionId: string) => void;
  onRerollMission?: (missionId: string) => void;
  userStreak: number;
}

export const DailyMissionsCard: React.FC<DailyMissionsCardProps> = ({
  missions,
  onClaimMission,
  onRerollMission,
  userStreak
}) => {
  const [timeLeft, setTimeLeft] = useState(missionsService.getTimeUntilMidnight());
  const [claimingId, setClaimingId] = useState<string | null>(null);
  const [canReroll, setCanReroll] = useState(missionsService.canReroll());

  // Countdown timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(missionsService.getTimeUntilMidnight());
      setCanReroll(missionsService.canReroll());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  const handleClaim = (missionId: string) => {
    setClaimingId(missionId);
    sound.playMissionComplete();
    setTimeout(() => {
      onClaimMission(missionId);
      setClaimingId(null);
    }, 400);
  };

  const handleReroll = (missionId: string) => {
    sound.playSelect();
    if (onRerollMission) {
      onRerollMission(missionId);
    }
  };

  const completedCount = missions.filter(m => m.completed || m.claimed).length;
  const allCompleted = completedCount === missions.length && missions.length > 0;
  const allClaimed = missions.every(m => m.claimed);

  return (
    <section className="w-full max-w-4xl mx-auto rounded-3xl bg-white/90 border border-pink-200/90 shadow-sm p-6 sm:p-8 space-y-6 relative overflow-hidden backdrop-blur-md">
      
      {/* Decorative Glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-pink-200/40 via-rose-100/20 to-transparent rounded-full blur-2xl pointer-events-none" />

      {/* Card Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-pink-100 pb-5">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-100 to-rose-200 border border-pink-300 text-pink-600 shadow-sm">
            <Target className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-cyber font-black text-xl text-stone-900 tracking-wider">
                DAILY MISSIONS
              </h3>
              <span className="px-2 py-0.5 rounded-full bg-pink-100 border border-pink-300 text-pink-700 text-[10px] font-mono font-bold">
                +{missions.reduce((acc, m) => acc + m.xpReward, 0)} XP TOTAL
              </span>
            </div>
            <p className="text-xs text-stone-500 font-heading font-semibold">
              Complete daily challenges to earn bonus Neural XP and rank up faster!
            </p>
          </div>
        </div>

        {/* Status Badges */}
        <div className="flex items-center gap-2.5">
          {/* Daily Streak */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 font-mono text-xs font-bold shadow-sm">
            <Flame className="w-3.5 h-3.5 text-rose-500" />
            <span>{Math.max(1, userStreak)} DAY STREAK</span>
          </div>

          {/* Reset Timer */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-100 border border-stone-200 text-stone-600 font-mono text-xs shadow-sm">
            <Clock className="w-3.5 h-3.5 text-stone-400" />
            <span>
              {String(timeLeft.hours).padStart(2, '0')}h {String(timeLeft.minutes).padStart(2, '0')}m
            </span>
          </div>
        </div>
      </div>

      {/* Missions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {missions.map((mission) => {
          const progressPercent = Math.min(100, Math.round((mission.currentCount / Math.max(1, mission.targetCount)) * 100));
          const isReadyToClaim = mission.completed && !mission.claimed;

          return (
            <div
              key={mission.id}
              className={`relative rounded-2xl p-4.5 border transition-all duration-300 flex flex-col justify-between ${
                mission.claimed
                  ? 'bg-stone-50/80 border-stone-200 opacity-80'
                  : isReadyToClaim
                  ? 'bg-gradient-to-b from-pink-50/90 to-rose-50/90 border-pink-400 shadow-md ring-2 ring-pink-300/50 animate-pulse-slow'
                  : 'bg-white border-pink-200 hover:border-pink-300 shadow-sm'
              }`}
            >
              <div>
                {/* Header of Item */}
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{mission.icon}</span>
                    <div>
                      <h4 className="font-heading font-bold text-sm text-stone-800 leading-snug">
                        {mission.title}
                      </h4>
                      <span className="font-mono text-[10px] font-bold text-pink-600">
                        +{mission.xpReward} XP
                      </span>
                    </div>
                  </div>

                  {/* Reroll button if not completed */}
                  {!mission.completed && canReroll && (
                    <button
                      onClick={() => handleReroll(mission.id)}
                      title="Reroll this mission (1 free/day)"
                      className="p-1 rounded-lg hover:bg-stone-100 text-stone-400 hover:text-stone-600 transition-colors cursor-pointer"
                    >
                      <RotateCw className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Description */}
                <p className="text-xs text-stone-600 font-sans line-clamp-2 mb-4">
                  {mission.description}
                </p>
              </div>

              {/* Progress Bar & Action */}
              <div className="space-y-3 pt-2 border-t border-stone-100">
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-mono">
                    <span className="text-stone-500">Progress</span>
                    <span className="font-bold text-stone-700">
                      {mission.currentCount} / {mission.targetCount} ({progressPercent}%)
                    </span>
                  </div>
                  <div className="w-full h-2 bg-stone-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        mission.claimed
                          ? 'bg-emerald-500'
                          : isReadyToClaim
                          ? 'bg-gradient-to-r from-pink-500 to-rose-500'
                          : 'bg-pink-400'
                      }`}
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>

                {/* Claim / Status Button */}
                {mission.claimed ? (
                  <div className="flex items-center justify-center gap-1.5 py-1.5 text-xs font-mono font-bold text-emerald-600 bg-emerald-50 rounded-xl border border-emerald-200">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>CLAIMED (+{mission.xpReward} XP)</span>
                  </div>
                ) : isReadyToClaim ? (
                  <button
                    onClick={() => handleClaim(mission.id)}
                    disabled={claimingId === mission.id}
                    className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 text-white text-xs font-mono font-bold shadow-md shadow-pink-500/20 cursor-pointer transform hover:scale-[1.02] active:scale-[0.98] transition-all"
                  >
                    <Sparkles className="w-3.5 h-3.5 animate-spin" />
                    <span>CLAIM +{mission.xpReward} XP</span>
                  </button>
                ) : (
                  <div className="flex items-center justify-center gap-1 py-1.5 text-[11px] font-mono text-stone-400 bg-stone-50 rounded-xl border border-stone-200">
                    <span>IN PROGRESS</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Completion Bonus Chest Banner */}
      <div className={`p-4 rounded-2xl border flex flex-col sm:flex-row items-center justify-between gap-3 transition-all ${
        allClaimed
          ? 'bg-emerald-50/90 border-emerald-300 text-emerald-800'
          : allCompleted
          ? 'bg-amber-50/90 border-amber-300 text-amber-800'
          : 'bg-pink-50/70 border-pink-200 text-stone-700'
      }`}>
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white text-pink-600 shadow-sm">
            <Gift className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-heading font-bold text-xs sm:text-sm">
              {allClaimed 
                ? '🌟 ALL DAILY MISSIONS COMPLETED!' 
                : 'Grand Master Daily Bonus'}
            </h4>
            <p className="text-[11px] text-stone-500">
              {allClaimed
                ? 'Great job! Fresh missions will unlock in the next neural cycle.'
                : `Complete all ${missions.length} missions today to claim daily prestige & level bonuses.`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-mono text-xs font-bold text-pink-700 px-3 py-1.5 bg-white rounded-xl border border-pink-300 shadow-sm">
            {completedCount}/{missions.length} COMPLETE
          </span>
        </div>
      </div>

    </section>
  );
};
