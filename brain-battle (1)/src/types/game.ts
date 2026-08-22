export type GameCategory = 'math' | 'logic' | 'pattern' | 'memory' | 'reaction' | 'random';

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface Question {
  id: string;
  category: GameCategory;
  difficulty: Difficulty;
  question: string;
  codeOrFormula?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  // Memory or Reaction specific attributes
  memoryPayload?: {
    previewText?: string;
    items: string[];
    displayTimeMs: number;
    questionPrompt?: string;
  };
  reactionPayload?: {
    targetColor?: string;
    targetWord?: string;
    displayColor?: string;
    isMatch?: boolean;
  };
}

export interface RoundRecord {
  questionNumber: number;
  question: Question;
  selectedIndex: number;
  isCorrect: boolean;
  timeSpentSeconds: number;
  pointsEarned: number;
}

export interface GameStats {
  score: number;
  streak: number;
  maxStreak: number;
  currentRound: number;
  totalRounds: number;
  correctAnswers: number;
  responseTimes: number[];
  categoryStats: Record<GameCategory, { correct: number; total: number }>;
  history: RoundRecord[];
}

export interface AuthUser {
  id: string;
  username: string;
  email: string;
  avatar: string;
  favoriteChallenge?: GameCategory;
  createdAt: string;
  isGuest?: boolean;
}

export interface SoundSettings {
  master: boolean;
  masterVolume: number; // 0 to 100
  music: boolean;
  musicVolume: number; // 0 to 100
  sfx: boolean;
  sfxVolume: number; // 0 to 100
  voice: boolean;
  voiceVolume: number; // 0 to 100
}

export interface DailyMission {
  id: string;
  title: string;
  description: string;
  category?: GameCategory | 'any';
  targetCount: number;
  currentCount: number;
  xpReward: number;
  completed: boolean;
  claimed: boolean;
  icon: string;
  type: 'correct_category' | 'streak' | 'play_matches' | 'score' | 'speed' | 'hard_accuracy';
}

export interface UserProfile {
  bestScore: number;
  currentStreak: number;
  gamesPlayed: number;
  totalWins: number;
  xp: number;
  level: number;
  soundEnabled: boolean;
  soundSettings: SoundSettings;
  playerName: string;
  avatar?: string;
  email?: string;
  favoriteCategory?: GameCategory;
  isLoggedIn?: boolean;
}

export interface LeaderboardEntry {
  id: string;
  rank: number;
  name: string;
  score: number;
  category: string;
  difficulty: Difficulty;
  avatar: string;
  date: string;
  isUser?: boolean;
}

export interface AIAnalysisResult {
  summary: string;
  strongestSkill: string;
  weakestSkill: string;
  coachingTip: string;
  brainRank: string;
}
