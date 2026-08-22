/**
 * BRAIN BATTLE — AI-Powered Futuristic Brain Challenge Arena
 * Featuring:
 * - Multi-Channel Audio Matrix (Master, Music BGM, SFX, Voice Announcer)
 * - Daily Neural Missions System with XP Rewards and Claim Fanfares
 * - Dynamic & Diverse Question Engine generating varied challenges every time
 * - Soft Linen / Cherry Blossom UI theme
 */

import React, { useState, useEffect } from 'react';
import { CyberBackground } from './components/CyberBackground';
import { Navbar } from './components/Navbar';
import { HomeScreen } from './components/HomeScreen';
import { DifficultyScreen } from './components/DifficultyScreen';
import { GameScreen } from './components/GameScreen';
import { ResultsScreen } from './components/ResultsScreen';
import { LeaderboardModal } from './components/LeaderboardModal';
import { HowToPlayModal } from './components/HowToPlayModal';
import { AuthModal, AuthView } from './components/AuthModal';
import { LoginSuccessBanner } from './components/LoginSuccessBanner';
import { SoundSettingsModal } from './components/SoundSettingsModal';
import { 
  AIAnalysisResult, 
  AuthUser,
  DailyMission,
  Difficulty, 
  GameCategory, 
  GameStats, 
  LeaderboardEntry, 
  Question, 
  SoundSettings, 
  UserProfile 
} from './types/game';
import { getUniqueMatchQuestions } from './services/questionService';
import { fetchAIAnalysis, fetchAIQuestion } from './services/geminiService';
import { authService } from './services/authService';
import { missionsService } from './services/missionsService';
import { sound, DEFAULT_SOUND_SETTINGS } from './utils/audio';

const DEFAULT_PROFILE: UserProfile = {
  playerName: 'CyberWarrior',
  avatar: '🧠',
  bestScore: 0,
  currentStreak: 0,
  gamesPlayed: 0,
  totalWins: 0,
  xp: 450,
  level: 1,
  soundEnabled: true,
  soundSettings: DEFAULT_SOUND_SETTINGS,
  isLoggedIn: false
};

const INITIAL_LEADERBOARD: LeaderboardEntry[] = [
  { id: 'lb-1', rank: 1, name: 'BrainMaster', score: 12450, category: 'MATH', difficulty: 'hard', avatar: '👑', date: 'Today' },
  { id: 'lb-2', rank: 2, name: 'QuantumKid', score: 11820, category: 'PATTERN', difficulty: 'hard', avatar: '⚡', date: 'Today' },
  { id: 'lb-3', rank: 3, name: 'CyberSage', score: 10950, category: 'LOGIC', difficulty: 'medium', avatar: '🧠', date: 'Yesterday' },
  { id: 'lb-4', rank: 4, name: 'NeuralNinja', score: 9840, category: 'REACTION', difficulty: 'hard', avatar: '🥷', date: '2d ago' },
  { id: 'lb-5', rank: 5, name: 'MatrixMind', score: 8920, category: 'MEMORY', difficulty: 'medium', avatar: '👁️', date: '3d ago' }
];

export default function App() {
  // Screen management: 'home' | 'difficulty' | 'game' | 'results'
  const [currentScreen, setCurrentScreen] = useState<'home' | 'difficulty' | 'game' | 'results'>('home');
  
  // Game Setup
  const [selectedCategory, setSelectedCategory] = useState<GameCategory>('pattern');
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>('medium');
  const [activeQuestions, setActiveQuestions] = useState<Question[]>([]);
  
  // Results State
  const [gameStats, setGameStats] = useState<GameStats | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<AIAnalysisResult | null>(null);
  const [lastMatchXP, setLastMatchXP] = useState<{
    xpGained: number;
    previousXP: number;
    previousLevel: number;
    newXP: number;
    newLevel: number;
  } | null>(null);

  // Modals & Auth State
  const [isLeaderboardOpen, setIsLeaderboardOpen] = useState(false);
  const [isHowToPlayOpen, setIsHowToPlayOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalInitialView, setAuthModalInitialView] = useState<AuthView>('login');
  const [showLoginSuccess, setShowLoginSuccess] = useState(false);
  const [isSoundSettingsOpen, setIsSoundSettingsOpen] = useState(false);

  // Daily Missions State
  const [dailyMissions, setDailyMissions] = useState<DailyMission[]>(() => missionsService.getDailyMissions());

  // Sound Settings & Engine Sync
  const [soundSettings, setSoundSettings] = useState<SoundSettings>(() => sound.getSettings());

  // User Profile
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem('brain_battle_profile');
      const base = saved ? JSON.parse(saved) : DEFAULT_PROFILE;
      const activeSession = authService.getCurrentUser();
      if (activeSession) {
        return {
          ...base,
          playerName: activeSession.username,
          avatar: activeSession.avatar,
          email: activeSession.email,
          favoriteCategory: activeSession.favoriteChallenge,
          isLoggedIn: true
        };
      }
      return base;
    } catch {
      return DEFAULT_PROFILE;
    }
  });

  // Global Leaderboard
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(() => {
    try {
      const saved = localStorage.getItem('brain_battle_leaderboard');
      return saved ? JSON.parse(saved) : INITIAL_LEADERBOARD;
    } catch {
      return INITIAL_LEADERBOARD;
    }
  });

  // Save profile changes
  useEffect(() => {
    localStorage.setItem('brain_battle_profile', JSON.stringify(userProfile));
  }, [userProfile]);

  // Save leaderboard changes
  useEffect(() => {
    localStorage.setItem('brain_battle_leaderboard', JSON.stringify(leaderboard));
  }, [leaderboard]);

  // Handle Sound Settings Update
  const handleUpdateSoundSettings = (updated: SoundSettings) => {
    setSoundSettings(updated);
    setUserProfile(prev => ({
      ...prev,
      soundEnabled: updated.master,
      soundSettings: updated
    }));
  };

  const handleUpdatePlayerName = (name: string) => {
    setUserProfile(prev => ({ ...prev, playerName: name }));
  };

  // Launch Auth Modal
  const handleOpenAuthModal = (view: AuthView = 'login') => {
    setAuthModalInitialView(view);
    setIsAuthModalOpen(true);
  };

  // Auth Success Handler
  const handleAuthSuccess = (user: AuthUser, isNewAccount = false) => {
    setUserProfile(prev => ({
      ...prev,
      playerName: user.username,
      avatar: user.avatar,
      email: user.email,
      favoriteCategory: user.favoriteChallenge,
      isLoggedIn: true
    }));

    if (user.favoriteChallenge) {
      setSelectedCategory(user.favoriteChallenge);
    }

    setIsAuthModalOpen(false);

    if (!isNewAccount) {
      setShowLoginSuccess(true);
    }
  };

  // Logout Handler
  const handleLogout = () => {
    authService.logout();
    setUserProfile(prev => ({
      ...prev,
      isLoggedIn: false,
      playerName: 'CyberWarrior',
      avatar: '🧠',
      email: undefined
    }));
  };

  // Daily Missions Handlers
  const handleClaimMission = (missionId: string) => {
    const { success, xpAwarded, updatedMissions } = missionsService.claimMission(missionId);
    if (success && xpAwarded > 0) {
      setDailyMissions(updatedMissions);
      setUserProfile(prev => {
        const nextXP = prev.xp + xpAwarded;
        const nextLevel = Math.floor(nextXP / 1000) + 1;
        return {
          ...prev,
          xp: nextXP,
          level: nextLevel
        };
      });
    }
  };

  const handleRerollMission = (missionId: string) => {
    const updated = missionsService.rerollMission(missionId);
    setDailyMissions([...updated]);
  };

  // Launch Difficulty Screen
  const handleStartBattleClick = () => {
    setCurrentScreen('difficulty');
  };

  // Start actual game match with freshly generated dynamic non-repeating questions
  const handleStartGame = async () => {
    // Generates 10 guaranteed unique, non-repeating procedural/varied questions
    const questions = getUniqueMatchQuestions(selectedCategory, selectedDifficulty, 10);
    setActiveQuestions(questions);
    setCurrentScreen('game');

    // Asynchronously fetch AI question to seamlessly mix in if unique
    try {
      fetchAIQuestion(selectedCategory, selectedDifficulty, 1).then(aiQ => {
        if (aiQ) {
          setActiveQuestions(prev => [aiQ, ...prev.slice(1)]);
        }
      });
    } catch {
      // procedural fallback is robust and active
    }
  };

  // Game Completed Handler
  const handleGameComplete = async (finalStats: GameStats) => {
    setGameStats(finalStats);

    const xpGained = Math.max(50, Math.floor(finalStats.score / 10));
    const previousXP = userProfile.xp;
    const previousLevel = userProfile.level;
    const newBest = Math.max(userProfile.bestScore, finalStats.score);
    const newStreak = finalStats.score > 3000 ? userProfile.currentStreak + 1 : 0;
    const newXP = userProfile.xp + xpGained;
    const newLevel = Math.floor(newXP / 1000) + 1;

    setLastMatchXP({
      xpGained,
      previousXP,
      previousLevel,
      newXP,
      newLevel
    });

    setUserProfile(prev => ({
      ...prev,
      bestScore: newBest,
      currentStreak: newStreak,
      gamesPlayed: prev.gamesPlayed + 1,
      totalWins: finalStats.score > 3000 ? prev.totalWins + 1 : prev.totalWins,
      xp: newXP,
      level: newLevel
    }));

    // Update Daily Missions Progress with game performance
    const { updatedMissions } = missionsService.updateMissionsProgress(
      finalStats,
      selectedDifficulty,
      selectedCategory
    );
    setDailyMissions(updatedMissions);

    // Update Leaderboard entry if score is high
    const userEntry: LeaderboardEntry = {
      id: `user-${Date.now()}`,
      rank: 0,
      name: userProfile.playerName,
      score: finalStats.score,
      category: selectedCategory.toUpperCase(),
      difficulty: selectedDifficulty,
      avatar: userProfile.avatar || '⚡',
      date: 'Just now',
      isUser: true
    };

    setLeaderboard(prev => {
      const merged = [...prev.filter(e => !e.isUser), userEntry]
        .sort((a, b) => b.score - a.score)
        .slice(0, 10)
        .map((entry, idx) => ({ ...entry, rank: idx + 1 }));
      return merged;
    });

    setCurrentScreen('results');

    // Request AI Performance Diagnostic
    try {
      const analysis = await fetchAIAnalysis(finalStats);
      setAiAnalysis(analysis);
    } catch {
      // handled
    }
  };

  const handleAbortGame = () => {
    setCurrentScreen('home');
  };

  return (
    <div className="relative min-h-screen bg-[#faf5f0] text-stone-800 flex flex-col font-sans selection:bg-pink-300 selection:text-stone-900">
      
      {/* Interactive Cyber Neural Canvas & Grids */}
      <CyberBackground />

      {/* Futuristic Navbar with Auth & Sound state */}
      <Navbar
        userProfile={userProfile}
        soundEnabled={soundSettings.master}
        onOpenSoundSettings={() => setIsSoundSettingsOpen(true)}
        onOpenLeaderboard={() => setIsLeaderboardOpen(true)}
        onOpenHowToPlay={() => setIsHowToPlayOpen(true)}
        onNavigateHome={() => setCurrentScreen('home')}
        onOpenAuthModal={(v) => handleOpenAuthModal(v || 'login')}
        onLogout={handleLogout}
        isGameActive={currentScreen === 'game'}
      />

      {/* Welcome Back Notification Toast on Login */}
      {showLoginSuccess && (
        <LoginSuccessBanner
          userProfile={userProfile}
          onDismiss={() => setShowLoginSuccess(false)}
        />
      )}

      {/* Main Screen Router */}
      <main className="flex-1 flex flex-col justify-center pb-12">
        {currentScreen === 'home' && (
          <HomeScreen
            selectedCategory={selectedCategory}
            onSelectCategory={(cat) => setSelectedCategory(cat)}
            onStartClick={handleStartBattleClick}
            userProfile={userProfile}
            onUpdatePlayerName={handleUpdatePlayerName}
            dailyMissions={dailyMissions}
            onClaimMission={handleClaimMission}
            onRerollMission={handleRerollMission}
            onOpenSoundSettings={() => setIsSoundSettingsOpen(true)}
            onOpenAuthModal={handleOpenAuthModal}
          />
        )}

        {currentScreen === 'difficulty' && (
          <DifficultyScreen
            category={selectedCategory}
            selectedDifficulty={selectedDifficulty}
            onSelectDifficulty={(diff) => setSelectedDifficulty(diff)}
            onContinue={handleStartGame}
            onBack={() => setCurrentScreen('home')}
          />
        )}

        {currentScreen === 'game' && activeQuestions.length > 0 && (
          <GameScreen
            category={selectedCategory}
            difficulty={selectedDifficulty}
            questions={activeQuestions}
            onGameComplete={handleGameComplete}
            onAbortGame={handleAbortGame}
            playerName={userProfile.playerName}
          />
        )}

        {currentScreen === 'results' && gameStats && (
          <ResultsScreen
            stats={gameStats}
            aiAnalysis={aiAnalysis}
            category={selectedCategory}
            difficulty={selectedDifficulty}
            playerName={userProfile.playerName}
            userProfile={userProfile}
            xpGained={lastMatchXP?.xpGained ?? Math.max(50, Math.floor(gameStats.score / 10))}
            previousXP={lastMatchXP?.previousXP ?? Math.max(0, userProfile.xp - Math.max(50, Math.floor(gameStats.score / 10)))}
            previousLevel={lastMatchXP?.previousLevel ?? userProfile.level}
            onPlayAgain={handleStartGame}
            onChangeMode={() => setCurrentScreen('difficulty')}
            onMainMenu={() => setCurrentScreen('home')}
          />
        )}
      </main>

      {/* Multi-Channel Audio Matrix Modal */}
      <SoundSettingsModal
        isOpen={isSoundSettingsOpen}
        onClose={() => setIsSoundSettingsOpen(false)}
        soundSettings={soundSettings}
        onUpdateSoundSettings={handleUpdateSoundSettings}
      />

      {/* Global Leaderboard Modal */}
      <LeaderboardModal
        isOpen={isLeaderboardOpen}
        onClose={() => setIsLeaderboardOpen(false)}
        entries={leaderboard}
        currentPlayerName={userProfile.playerName}
      />

      {/* Tactical How To Play Modal */}
      <HowToPlayModal
        isOpen={isHowToPlayOpen}
        onClose={() => setIsHowToPlayOpen(false)}
      />

      {/* Futuristic Authentication Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        initialView={authModalInitialView}
        onClose={() => setIsAuthModalOpen(false)}
        onAuthSuccess={handleAuthSuccess}
      />

    </div>
  );
}
