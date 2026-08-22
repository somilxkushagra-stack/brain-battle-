import { DailyMission, Difficulty, GameCategory, GameStats } from '../types/game';

const MISSIONS_STORAGE_KEY = 'brain_battle_daily_missions_v2';
const REROLL_STORAGE_KEY = 'brain_battle_mission_reroll_date';

export const MISSION_TEMPLATES: Omit<DailyMission, 'id' | 'currentCount' | 'completed' | 'claimed'>[] = [
  {
    title: 'Logic Operative',
    description: 'Answer 5 Logic questions correctly in any battle.',
    category: 'logic',
    targetCount: 5,
    xpReward: 175,
    icon: '🧠',
    type: 'correct_category'
  },
  {
    title: 'Synaptic Streak',
    description: 'Achieve a 3-question correct answer streak.',
    targetCount: 3,
    xpReward: 200,
    icon: '🔥',
    type: 'streak'
  },
  {
    title: 'Math Accelerator',
    description: 'Answer 5 Mental Math questions correctly.',
    category: 'math',
    targetCount: 5,
    xpReward: 175,
    icon: '🧮',
    type: 'correct_category'
  },
  {
    title: 'Pattern Decoder',
    description: 'Answer 5 Pattern Recognition questions correctly.',
    category: 'pattern',
    targetCount: 5,
    xpReward: 175,
    icon: '🔢',
    type: 'correct_category'
  },
  {
    title: 'Neural Endurance',
    description: 'Complete 2 full battle matches.',
    targetCount: 2,
    xpReward: 150,
    icon: '⚔️',
    type: 'play_matches'
  },
  {
    title: 'High Score Titan',
    description: 'Score 3,500 points or more in a single match.',
    targetCount: 3500,
    xpReward: 250,
    icon: '🏆',
    type: 'score'
  },
  {
    title: 'Lightning Reflexes',
    description: 'Answer 3 questions in under 3.5 seconds each.',
    targetCount: 3,
    xpReward: 200,
    icon: '⚡',
    type: 'speed'
  },
  {
    title: 'Hardcore Precision',
    description: 'Complete a Hard difficulty match with ≥70% accuracy.',
    targetCount: 1,
    xpReward: 300,
    icon: '🛡️',
    type: 'hard_accuracy'
  }
];

export const missionsService = {
  getTodayDateKey(): string {
    const d = new Date();
    return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${String(d.getUTCDate()).padStart(2, '0')}`;
  },

  getTimeUntilMidnight(): { hours: number; minutes: number } {
    const now = new Date();
    const midnight = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1, 0, 0, 0));
    const diffMs = Math.max(0, midnight.getTime() - now.getTime());
    const hours = Math.floor(diffMs / (1000 * 60 * 60));
    const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    return { hours, minutes };
  },

  getDailyMissions(): DailyMission[] {
    const today = this.getTodayDateKey();
    try {
      const stored = localStorage.getItem(MISSIONS_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed.date === today && Array.isArray(parsed.missions) && parsed.missions.length > 0) {
          return parsed.missions;
        }
      }
    } catch {
      // ignore
    }

    // Generate fresh daily missions for today
    const freshMissions = this.generateMissionsForDate(today);
    this.saveDailyMissions(today, freshMissions);
    return freshMissions;
  },

  saveDailyMissions(dateKey: string, missions: DailyMission[]) {
    try {
      localStorage.setItem(MISSIONS_STORAGE_KEY, JSON.stringify({ date: dateKey, missions }));
    } catch {
      // ignore
    }
  },

  generateMissionsForDate(dateKey: string): DailyMission[] {
    // Seeded random pick based on date string so everyone gets consistent daily challenges
    let seed = 0;
    for (let i = 0; i < dateKey.length; i++) {
      seed = (seed * 31 + dateKey.charCodeAt(i)) % 10000;
    }

    const available = [...MISSION_TEMPLATES];
    const picked: DailyMission[] = [];

    // Guarantee: 1 Category challenge, 1 Streak/Score challenge, 1 Endurance/Speed challenge
    const categoryChallenges = available.filter(m => m.type === 'correct_category');
    const skillChallenges = available.filter(m => m.type === 'streak' || m.type === 'score' || m.type === 'speed');
    const enduranceChallenges = available.filter(m => m.type === 'play_matches' || m.type === 'hard_accuracy');

    const p1 = categoryChallenges[(seed % categoryChallenges.length)];
    const p2 = skillChallenges[((seed + 3) % skillChallenges.length)];
    const p3 = enduranceChallenges[((seed + 7) % enduranceChallenges.length)];

    const chosenTemplates = [p1, p2, p3];

    chosenTemplates.forEach((tpl, idx) => {
      picked.push({
        id: `mission-${dateKey}-${idx}-${tpl.type}`,
        ...tpl,
        currentCount: 0,
        completed: false,
        claimed: false
      });
    });

    return picked;
  },

  canReroll(): boolean {
    const today = this.getTodayDateKey();
    const lastReroll = localStorage.getItem(REROLL_STORAGE_KEY);
    return lastReroll !== today;
  },

  rerollMission(missionId: string): DailyMission[] {
    const missions = this.getDailyMissions();
    const today = this.getTodayDateKey();
    const targetIdx = missions.findIndex(m => m.id === missionId);

    if (targetIdx === -1) return missions;

    const usedTypes = new Set(missions.map(m => m.type));
    const available = MISSION_TEMPLATES.filter(tpl => !usedTypes.has(tpl.type));
    const replacement = available[Math.floor(Math.random() * available.length)] || MISSION_TEMPLATES[0];

    missions[targetIdx] = {
      id: `mission-${today}-${targetIdx}-${Date.now()}`,
      ...replacement,
      currentCount: 0,
      completed: false,
      claimed: false
    };

    localStorage.setItem(REROLL_STORAGE_KEY, today);
    this.saveDailyMissions(today, missions);
    return missions;
  },

  updateMissionsProgress(
    stats: GameStats, 
    difficulty: Difficulty, 
    category: GameCategory
  ): { updatedMissions: DailyMission[]; newlyCompleted: DailyMission[] } {
    const missions = this.getDailyMissions();
    const newlyCompleted: DailyMission[] = [];
    const today = this.getTodayDateKey();

    const fastAnswersCount = stats.responseTimes.filter(t => t <= 3.5).length;
    const accuracy = (stats.correctAnswers / Math.max(1, stats.totalRounds)) * 100;

    const nextMissions = missions.map(mission => {
      if (mission.completed) return mission;

      let nextCount = mission.currentCount;

      switch (mission.type) {
        case 'correct_category': {
          if (mission.category && stats.categoryStats[mission.category]) {
            nextCount += stats.categoryStats[mission.category].correct;
          }
          break;
        }
        case 'streak': {
          nextCount = Math.max(nextCount, stats.maxStreak);
          break;
        }
        case 'play_matches': {
          nextCount += 1;
          break;
        }
        case 'score': {
          nextCount = Math.max(nextCount, stats.score);
          break;
        }
        case 'speed': {
          nextCount += fastAnswersCount;
          break;
        }
        case 'hard_accuracy': {
          if (difficulty === 'hard' && accuracy >= 70) {
            nextCount = 1;
          }
          break;
        }
      }

      const isCompleted = nextCount >= mission.targetCount;
      if (isCompleted && !mission.completed) {
        newlyCompleted.push({ ...mission, currentCount: nextCount, completed: true });
      }

      return {
        ...mission,
        currentCount: Math.min(mission.targetCount, nextCount),
        completed: isCompleted
      };
    });

    this.saveDailyMissions(today, nextMissions);
    return { updatedMissions: nextMissions, newlyCompleted };
  },

  claimMission(missionId: string): { success: boolean; xpAwarded: number; updatedMissions: DailyMission[] } {
    const missions = this.getDailyMissions();
    const today = this.getTodayDateKey();
    let xpAwarded = 0;

    const nextMissions = missions.map(m => {
      if (m.id === missionId && m.completed && !m.claimed) {
        xpAwarded = m.xpReward;
        return { ...m, claimed: true };
      }
      return m;
    });

    this.saveDailyMissions(today, nextMissions);
    return { success: xpAwarded > 0, xpAwarded, updatedMissions: nextMissions };
  }
};
