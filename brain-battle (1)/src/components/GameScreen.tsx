import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  Flame, 
  Sparkles, 
  Bot, 
  Clock, 
  Zap, 
  CheckCircle2, 
  XCircle, 
  HelpCircle, 
  Swords,
  Eye
} from 'lucide-react';
import { Difficulty, GameCategory, GameStats, Question, RoundRecord } from '../types/game';
import { CategoryBadge } from './CategoryBadge';
import { StreakFire } from './StreakFire';
import { sound } from '../utils/audio';

interface GameScreenProps {
  category: GameCategory;
  difficulty: Difficulty;
  questions: Question[];
  onGameComplete: (finalStats: GameStats) => void;
  onAbortGame: () => void;
  playerName: string;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export const GameScreen: React.FC<GameScreenProps> = ({
  category,
  difficulty,
  questions,
  onGameComplete,
  onAbortGame,
  playerName
}) => {
  const totalRounds = 10;
  // 3 minutes (180 seconds) per round
  const initialTimeLimit = 180;
  const basePointsPerRound = difficulty === 'easy' ? 100 : difficulty === 'medium' ? 250 : 500;

  // Game state
  const [currentRoundIndex, setCurrentRoundIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [responseTimes, setResponseTimes] = useState<number[]>([]);
  const [categoryStats, setCategoryStats] = useState<Record<GameCategory, { correct: number; total: number }>>({
    math: { correct: 0, total: 0 },
    logic: { correct: 0, total: 0 },
    pattern: { correct: 0, total: 0 },
    memory: { correct: 0, total: 0 },
    reaction: { correct: 0, total: 0 },
    random: { correct: 0, total: 0 }
  });
  const [history, setHistory] = useState<RoundRecord[]>([]);

  // Rival AI Bot score simulation
  const [rivalScore, setRivalScore] = useState(0);
  const rivalName = difficulty === 'hard' ? 'QuantumKid' : difficulty === 'medium' ? 'NeuralNinja' : 'ByteBot';

  // Current Question State
  const [timeLeft, setTimeLeft] = useState(initialTimeLimit);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number | null>(null);
  const [isAnswerLocked, setIsAnswerLocked] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [floatingScore, setFloatingScore] = useState<{ text: string; id: number } | null>(null);
  
  // AI Game Master Status
  const [aiStatus, setAiStatus] = useState<'idle' | 'generating' | 'evaluating'>('idle');
  const [aiStatusText, setAiStatusText] = useState('Syncing neural challenge matrix...');

  // Memory Mode flash preview state
  const [isMemoryPreviewing, setIsMemoryPreviewing] = useState(false);
  const [memoryCountdown, setMemoryCountdown] = useState(3);

  // Time tracking
  const roundStartTimeRef = useRef<number>(Date.now());
  const timerIntervalRef = useRef<number | null>(null);

  const currentQuestion = questions[currentRoundIndex] || questions[0];

  // Helper to handle round completion / transition
  const handleNextRound = useCallback(() => {
    if (currentRoundIndex + 1 >= totalRounds) {
      const finalStats: GameStats = {
        score,
        streak,
        maxStreak,
        currentRound: totalRounds,
        totalRounds,
        correctAnswers,
        responseTimes,
        categoryStats,
        history
      };
      onGameComplete(finalStats);
    } else {
      setAiStatus('generating');
      setAiStatusText('Generating your next challenge...');

      setTimeout(() => {
        setCurrentRoundIndex(prev => prev + 1);
        setSelectedOptionIndex(null);
        setIsAnswerLocked(false);
        setShowExplanation(false);
        setTimeLeft(initialTimeLimit);
        setAiStatus('idle');
        roundStartTimeRef.current = Date.now();
      }, 700);
    }
  }, [currentRoundIndex, totalRounds, score, streak, maxStreak, correctAnswers, responseTimes, categoryStats, history, onGameComplete, initialTimeLimit]);

  // Handle Answer Selection
  const handleSelectAnswer = useCallback((optionIndex: number) => {
    if (isAnswerLocked || isMemoryPreviewing) return;

    // Immediate tactile sound feedback on answer submission
    sound.playAnswerSubmitted();

    setIsAnswerLocked(true);
    setSelectedOptionIndex(optionIndex);
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
    }

    const timeSpentSeconds = Number(Math.max(0.2, (Date.now() - roundStartTimeRef.current) / 1000).toFixed(2));
    const isCorrect = optionIndex === currentQuestion.correctIndex;

    // Calculate Points
    let pointsEarned = 0;
    if (isCorrect) {
      const speedBonus = Math.max(0, Math.floor((timeLeft / initialTimeLimit) * 150));
      const currentMultiplier = 1 + streak * 0.25;
      pointsEarned = Math.round((basePointsPerRound + speedBonus) * currentMultiplier);

      const newScore = score + pointsEarned;
      const newStreak = streak + 1;
      const newMaxStreak = Math.max(maxStreak, newStreak);

      setScore(newScore);
      setStreak(newStreak);
      setMaxStreak(newMaxStreak);
      setCorrectAnswers(prev => prev + 1);

      // Trigger floating score popup
      setFloatingScore({ text: `+${pointsEarned}`, id: Date.now() });
      sound.playCorrect(newStreak);

      // Rival bot score update
      const rivalGain = Math.round(basePointsPerRound * (Math.random() > 0.3 ? (0.8 + Math.random() * 0.4) : 0));
      setRivalScore(prev => prev + rivalGain);
    } else {
      setStreak(0);
      sound.playIncorrect();
      const rivalGain = Math.round(basePointsPerRound * (Math.random() > 0.4 ? 0.9 : 0));
      setRivalScore(prev => prev + rivalGain);
    }

    // Update response times & category stats
    setResponseTimes(prev => [...prev, timeSpentSeconds]);
    const cat = currentQuestion.category;
    setCategoryStats(prev => ({
      ...prev,
      [cat]: {
        correct: (prev[cat]?.correct || 0) + (isCorrect ? 1 : 0),
        total: (prev[cat]?.total || 0) + 1
      }
    }));

    // Save history
    const record: RoundRecord = {
      questionNumber: currentRoundIndex + 1,
      question: currentQuestion,
      selectedIndex: optionIndex,
      isCorrect,
      timeSpentSeconds,
      pointsEarned
    };
    setHistory(prev => [...prev, record]);
    setShowExplanation(true);

    // Auto advance after 1.8s
    setTimeout(() => {
      handleNextRound();
    }, 1800);
  }, [isAnswerLocked, isMemoryPreviewing, currentQuestion, timeLeft, initialTimeLimit, streak, basePointsPerRound, score, maxStreak, currentRoundIndex, handleNextRound]);

  // Timeout handler
  const handleTimeout = useCallback(() => {
    if (isAnswerLocked || isMemoryPreviewing) return;
    handleSelectAnswer(-1);
  }, [isAnswerLocked, isMemoryPreviewing, handleSelectAnswer]);

  // Handle Memory Preview countdown
  useEffect(() => {
    if (currentQuestion?.category === 'memory' && currentQuestion?.memoryPayload) {
      setIsMemoryPreviewing(true);
      setMemoryCountdown(Math.ceil((currentQuestion.memoryPayload.displayTimeMs || 2500) / 1000));

      const memTimer = setInterval(() => {
        setMemoryCountdown(prev => {
          if (prev <= 1) {
            clearInterval(memTimer);
            setIsMemoryPreviewing(false);
            roundStartTimeRef.current = Date.now();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(memTimer);
    } else {
      setIsMemoryPreviewing(false);
      roundStartTimeRef.current = Date.now();
    }
  }, [currentRoundIndex, currentQuestion]);

  // Main countdown timer loop
  useEffect(() => {
    if (isAnswerLocked || isMemoryPreviewing) return;

    setTimeLeft(initialTimeLimit);
    roundStartTimeRef.current = Date.now();

    timerIntervalRef.current = window.setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerIntervalRef.current!);
          handleTimeout();
          return 0;
        }
        if (prev <= 10) {
          if (prev <= 5) sound.playUrgentTick(); else sound.playTick();
        } else {
          sound.playTick();
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    };
  }, [currentRoundIndex, isAnswerLocked, isMemoryPreviewing, initialTimeLimit, handleTimeout]);

  // Keyboard Shortcuts (1-4 or A-D)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isAnswerLocked || isMemoryPreviewing) return;

      const key = e.key.toUpperCase();
      if (['1', 'A'].includes(key)) handleSelectAnswer(0);
      else if (['2', 'B'].includes(key)) handleSelectAnswer(1);
      else if (['3', 'C'].includes(key)) handleSelectAnswer(2);
      else if (['4', 'D'].includes(key)) handleSelectAnswer(3);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAnswerLocked, isMemoryPreviewing, handleSelectAnswer]);

  // Visual calculations
  const progressPercent = ((currentRoundIndex + 1) / totalRounds) * 100;
  const isUrgent = timeLeft <= 10;

  const formatTimerDisplay = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m < 10 ? `0${m}` : m}:${s < 10 ? `0${s}` : s}`;
  };

  return (
    <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 py-6 md:py-10 space-y-6">
      
      {/* TOP SECTION: HUD Header */}
      <div className="cyber-panel rounded-3xl p-5 sm:p-6 border border-pink-200 shadow-md relative overflow-hidden">
        
        <div className="flex flex-wrap items-center justify-between gap-4">
          
          {/* ROUND INFO & Progress */}
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="font-cyber font-black text-xl sm:text-2xl text-stone-800 tracking-wider">
                ROUND {currentRoundIndex + 1} / {totalRounds}
              </span>
              <CategoryBadge
                category={currentQuestion.category}
                size="sm"
                showIcon={true}
                showDot={true}
              />
            </div>
            <p className="text-xs text-stone-500 font-heading font-semibold">
              Difficulty: <span className="font-bold text-stone-700 uppercase">{difficulty}</span>
            </p>
          </div>

          {/* RIGHT: SCORE & STREAK MULTIPLIER */}
          <div className="flex items-center gap-4 sm:gap-6">
            
            {/* ANIMATED STREAK FIRE COMPONENT */}
            <StreakFire streak={streak} maxStreak={maxStreak} />

            {/* SCORE DISPLAY */}
            <div className="relative text-right">
              <div className="flex items-center gap-1.5 font-cyber font-extrabold text-2xl sm:text-3xl text-amber-600">
                <span>⭐</span>
                <span>{score.toLocaleString()}</span>
              </div>
              <span className="text-[10px] font-mono text-amber-700/80 uppercase font-bold">
                POINTS
              </span>

              {/* Floating score bonus animation */}
              {floatingScore && (
                <div
                  key={floatingScore.id}
                  className="absolute -top-7 right-0 text-emerald-600 font-cyber font-black text-lg animate-bounce drop-shadow-sm pointer-events-none"
                >
                  {floatingScore.text}
                </div>
              )}
            </div>

          </div>

        </div>

        {/* Glowing Progress Bar */}
        <div className="mt-4 w-full h-2 bg-stone-200 rounded-full overflow-hidden p-0.5 border border-stone-200">
          <div
            className="h-full bg-gradient-to-r from-pink-500 via-rose-400 to-amber-500 rounded-full transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Rival Ghost HUD Bar */}
        <div className="mt-3 pt-2.5 border-t border-pink-100 flex items-center justify-between text-xs font-mono text-stone-500">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-pink-500" />
            <span>{playerName || 'YOU'}: <strong className="text-pink-700">{score} pts</strong></span>
          </div>
          <div className="flex items-center gap-1.5 text-stone-400">
            <Swords className="w-3.5 h-3.5 text-rose-500" />
            <span>VS</span>
          </div>
          <div className="flex items-center gap-2">
            <span>🤖 {rivalName}: <strong className="text-rose-700">{rivalScore} pts</strong></span>
            <span className="w-2 h-2 rounded-full bg-rose-400" />
          </div>
        </div>

      </div>

      {/* AI GAME MASTER STATUS INDICATOR */}
      <div className="flex items-center justify-between px-4 py-2 rounded-2xl bg-white/90 border border-pink-200 shadow-sm backdrop-blur-md">
        <div className="flex items-center gap-2.5">
          <div className="relative flex items-center justify-center w-6 h-6 rounded-lg bg-pink-100 text-pink-600 border border-pink-300">
            <Bot className="w-3.5 h-3.5 animate-pulse" />
          </div>
          <div>
            <span className="font-cyber font-bold text-xs text-pink-700 tracking-wider">
              🤖 AI GAME MASTER
            </span>
            <span className="text-stone-300 text-xs mx-2">|</span>
            <span className="text-xs text-stone-600 font-sans font-medium">
              {aiStatus === 'generating' ? 'Generating your next challenge...' : aiStatusText}
            </span>
          </div>
        </div>

        <button
          onClick={() => {
            sound.playSelect();
            onAbortGame();
          }}
          className="text-xs font-mono text-stone-400 hover:text-rose-600 transition-colors cursor-pointer"
        >
          ABORT [ESC]
        </button>
      </div>

      {/* COUNTDOWN TIMER & MAIN QUESTION CARD */}
      <div className="relative">
        
        {/* Countdown Timer Badge */}
        <div className="flex justify-center -mb-7 relative z-20">
          <div className={`flex items-center gap-2 px-5 py-2 rounded-2xl border backdrop-blur-xl shadow-lg transition-all ${
            isUrgent
              ? 'bg-rose-100 border-rose-400 text-rose-700 scale-110 animate-bounce'
              : 'bg-white/95 border-pink-300 text-pink-700'
          }`}>
            <Clock className={`w-5 h-5 ${isUrgent ? 'text-rose-500 animate-spin' : 'text-pink-500'}`} />
            <span className="font-cyber font-black text-2xl tracking-wider">
              ⏱ {formatTimerDisplay(timeLeft)}
            </span>
          </div>
        </div>

        {/* MAIN QUESTION CONTAINER */}
        <div className="cyber-panel rounded-3xl p-6 sm:p-9 pt-10 border border-pink-300 relative overflow-hidden shadow-lg">
          
          {/* Ambient Glows */}
          <div className="absolute -top-16 -left-16 w-48 h-48 bg-pink-200/40 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-16 -right-16 w-48 h-48 bg-rose-200/30 rounded-full blur-3xl pointer-events-none" />

          {/* If Memory Preview is active */}
          {isMemoryPreviewing && currentQuestion.memoryPayload ? (
            <div className="py-8 text-center space-y-6 animate-pulse">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 border border-amber-300 text-amber-800 text-xs font-mono">
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span>{currentQuestion.memoryPayload.previewText || 'MEMORIZE THIS FLASH SEQUENCE'}</span>
              </div>
              
              <div className="flex flex-wrap items-center justify-center gap-4 py-4">
                {currentQuestion.memoryPayload.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white border-2 border-amber-400 text-2xl sm:text-3xl font-cyber font-black text-amber-700 shadow-md"
                  >
                    {item}
                  </div>
                ))}
              </div>

              <div className="text-sm font-mono text-stone-600">
                Disappearing in <span className="text-amber-600 font-bold text-lg">{memoryCountdown}s</span>...
              </div>
            </div>
          ) : (
            <>
              {/* Question Text */}
              <div className="text-center space-y-4">
                <h2 className="font-cyber font-bold text-xl sm:text-3xl text-stone-800 tracking-wide leading-snug">
                  {currentQuestion.question}
                </h2>

                {/* Formatted Code / Formula / Sequence box */}
                {currentQuestion.codeOrFormula && (
                  <div className="inline-block max-w-full my-3 px-6 py-4 rounded-2xl bg-stone-50 border border-pink-300 shadow-sm">
                    <code className="font-mono font-black text-xl sm:text-2xl lg:text-3xl text-pink-700 tracking-wider whitespace-pre-wrap">
                      {currentQuestion.codeOrFormula}
                    </code>
                  </div>
                )}

                {/* STROOP REACTION REFLEX WORD DISPLAY */}
                {currentQuestion.reactionPayload && (
                  <div className="my-6 flex flex-col items-center justify-center animate-fadeIn">
                    <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-mono font-bold shadow-xs mb-3">
                      <Zap className="w-3.5 h-3.5 text-rose-500 fill-rose-400" />
                      <span>STROOP REFLEX WORD TARGET</span>
                    </div>

                    <div
                      className="relative px-12 sm:px-20 py-6 sm:py-8 rounded-3xl bg-white border-2 border-stone-300/80 shadow-xl flex flex-col items-center justify-center transition-all duration-300 transform hover:scale-105"
                      style={{
                        boxShadow: `0 12px 35px -5px ${currentQuestion.reactionPayload.displayColor}45`
                      }}
                    >
                      <span
                        className="font-cyber font-black text-5xl sm:text-7xl tracking-widest uppercase select-none drop-shadow-sm transition-transform duration-200"
                        style={{ color: currentQuestion.reactionPayload.displayColor }}
                      >
                        {currentQuestion.reactionPayload.targetWord}
                      </span>
                    </div>

                    <p className="text-xs font-mono text-stone-500 mt-2.5">
                      Target Text: <strong className="text-stone-700 font-bold">{currentQuestion.reactionPayload.targetWord}</strong> • Ink Color: <span className="font-bold" style={{ color: currentQuestion.reactionPayload.displayColor }}>● {currentQuestion.reactionPayload.displayColor}</span>
                    </p>
                  </div>
                )}
              </div>

              {/* 4 Large Answer Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                {currentQuestion.options.map((optionText, idx) => {
                  const letter = OPTION_LETTERS[idx];
                  const isSelected = selectedOptionIndex === idx;
                  const isCorrect = idx === currentQuestion.correctIndex;
                  const showResult = isAnswerLocked;

                  let buttonStyle = 'bg-white hover:bg-pink-50/70 border-stone-200 hover:border-pink-300 text-stone-800 hover:scale-[1.01] shadow-sm';

                  if (showResult) {
                    if (isCorrect) {
                      buttonStyle = 'bg-emerald-50 border-emerald-400 text-emerald-900 scale-[1.02] ring-2 ring-emerald-400 shadow-md';
                    } else if (isSelected && !isCorrect) {
                      buttonStyle = 'bg-rose-50 border-rose-400 text-rose-900 ring-2 ring-rose-400 shadow-md';
                    } else {
                      buttonStyle = 'bg-stone-100/70 border-stone-200 text-stone-400 opacity-60';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      disabled={isAnswerLocked}
                      onClick={() => handleSelectAnswer(idx)}
                      onMouseEnter={() => !isAnswerLocked && sound.playHover()}
                      className={`group relative text-left p-5 sm:p-6 rounded-2xl border transition-all duration-200 cursor-pointer flex items-center justify-between gap-4 font-sans ${buttonStyle}`}
                    >
                      <div className="flex items-center gap-3.5">
                        {/* Option Letter Badge */}
                        <div
                          className={`flex items-center justify-center w-9 h-9 rounded-xl font-cyber font-black text-sm transition-all ${
                            showResult && isCorrect
                              ? 'bg-emerald-500 text-white'
                              : showResult && isSelected && !isCorrect
                              ? 'bg-rose-500 text-white'
                              : 'bg-pink-100 border border-pink-200 text-pink-700 group-hover:border-pink-300'
                          }`}
                        >
                          {letter}
                        </div>

                        {/* Option Content */}
                        <span className="font-heading font-bold text-lg sm:text-xl text-stone-800 group-hover:text-pink-700">
                          {optionText}
                        </span>
                      </div>

                      {/* Icon / Key Hint */}
                      <div className="flex items-center gap-2">
                        {showResult && isCorrect && (
                          <CheckCircle2 className="w-6 h-6 text-emerald-600 animate-bounce" />
                        )}
                        {showResult && isSelected && !isCorrect && (
                          <XCircle className="w-6 h-6 text-rose-600 animate-pulse" />
                        )}
                        {!showResult && (
                          <span className="hidden sm:inline-block text-[11px] font-mono px-2 py-0.5 rounded bg-stone-100 border border-stone-200 text-stone-500 group-hover:text-pink-600 group-hover:border-pink-300">
                            [{idx + 1}]
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Explanation Reveal Panel */}
              {showExplanation && (
                <div className={`mt-6 p-4 rounded-2xl border transition-all duration-300 animate-fadeIn ${
                  selectedOptionIndex === currentQuestion.correctIndex
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-900 shadow-sm'
                    : 'bg-rose-50 border-rose-300 text-rose-900 shadow-sm'
                }`}>
                  <div className="flex items-start gap-3">
                    <HelpCircle className="w-5 h-5 mt-0.5 shrink-0" />
                    <div>
                      <div className="font-cyber font-bold text-sm tracking-wider uppercase mb-1">
                        {selectedOptionIndex === currentQuestion.correctIndex
                          ? '✓ SYNAPSE VERIFIED (+POINTS)'
                          : `✗ INCORRECT (ANSWER WAS ${OPTION_LETTERS[currentQuestion.correctIndex]})`}
                      </div>
                      <p className="text-xs sm:text-sm font-sans leading-relaxed text-stone-700">
                        {currentQuestion.explanation}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}

        </div>
      </div>

    </div>
  );
};
