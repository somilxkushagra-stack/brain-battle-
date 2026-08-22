import React, { useState, useEffect } from 'react';
import { 
  Brain, 
  Sparkles, 
  Eye, 
  EyeOff, 
  Lock, 
  Mail, 
  User, 
  Zap, 
  ArrowRight, 
  Check, 
  AlertCircle, 
  X, 
  ShieldCheck, 
  ChevronRight,
  Calculator,
  Binary,
  Dices
} from 'lucide-react';
import { AuthUser, GameCategory } from '../types/game';
import { authService, PasswordCriteria, PasswordStrength } from '../services/authService';
import { sound } from '../utils/audio';

export type AuthView = 'login' | 'signup' | 'profile_setup' | 'forgot_password' | 'signup_success';

interface AuthModalProps {
  isOpen: boolean;
  initialView?: AuthView;
  onClose: () => void;
  onAuthSuccess: (user: AuthUser, isNewAccount?: boolean) => void;
}

const AVATAR_OPTIONS = ['🧠', '⚡', '👑', '🥷', '👁️', '🤖', '🌸', '🐺', '🛡️', '🚀', '🔮', '💎'];

const CHALLENGE_OPTIONS: { id: GameCategory; label: string; icon: React.ReactNode; emoji: string }[] = [
  { id: 'math', label: 'Math', emoji: '🧮', icon: <Calculator className="w-4 h-4 text-pink-400" /> },
  { id: 'logic', label: 'Logic', emoji: '🧠', icon: <Brain className="w-4 h-4 text-rose-400" /> },
  { id: 'memory', label: 'Memory', emoji: '👀', icon: <Eye className="w-4 h-4 text-amber-400" /> },
  { id: 'pattern', label: 'Patterns', emoji: '🔢', icon: <Binary className="w-4 h-4 text-emerald-400" /> },
  { id: 'reaction', label: 'Reaction', emoji: '⚡', icon: <Zap className="w-4 h-4 text-rose-400" /> },
  { id: 'random', label: 'Random', emoji: '🎲', icon: <Dices className="w-4 h-4 text-purple-400" /> }
];

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  initialView = 'login',
  onClose,
  onAuthSuccess
}) => {
  const [view, setView] = useState<AuthView>(initialView);

  // Form Fields
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  const [signupUsername, setSignupUsername] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupConfirmPassword, setSignupConfirmPassword] = useState('');
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [showSignupConfirmPassword, setShowSignupConfirmPassword] = useState(false);

  // Profile Setup fields
  const [profileUser, setProfileUser] = useState<AuthUser | null>(null);
  const [profileUsername, setProfileUsername] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState('⚡');
  const [favoriteChallenge, setFavoriteChallenge] = useState<GameCategory>('logic');

  // Forgot Password
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSuccess, setForgotSuccess] = useState(false);

  // Loading & Error States
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Password requirements calculation
  const { criteria, strength, score: strengthScore } = authService.checkPasswordStrength(signupPassword);

  useEffect(() => {
    if (isOpen) {
      setView(initialView);
      setErrorMessage(null);
    }
  }, [isOpen, initialView]);

  if (!isOpen) return null;

  // Clear errors when typing
  const clearError = () => {
    if (errorMessage) setErrorMessage(null);
  };

  // Handle Login
  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();

    if (!loginEmail.trim() || !loginPassword) {
      setErrorMessage('⚠ Please complete this field.');
      sound.playIncorrect();
      return;
    }

    if (!authService.isValidEmail(loginEmail)) {
      setErrorMessage('⚠ Please enter a valid email address.');
      sound.playIncorrect();
      return;
    }

    setIsLoading(true);
    try {
      const res = await authService.login(loginEmail, loginPassword);
      if (res.success && res.user) {
        sound.playSelect();
        onAuthSuccess(res.user, false);
      } else {
        setErrorMessage(res.error || '⚠ Email or password is incorrect.');
        sound.playIncorrect();
      }
    } catch {
      setErrorMessage('⚠ Authentication failed. Please try again.');
      sound.playIncorrect();
    } finally {
      setIsLoading(false);
    }
  };

  // Handle Sign Up
  const handleSignupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();

    if (!signupUsername.trim() || !signupEmail.trim() || !signupPassword || !signupConfirmPassword) {
      setErrorMessage('⚠ Please complete this field.');
      sound.playIncorrect();
      return;
    }

    if (!authService.isValidEmail(signupEmail)) {
      setErrorMessage('⚠ Please enter a valid email address.');
      sound.playIncorrect();
      return;
    }

    if (signupPassword !== signupConfirmPassword) {
      setErrorMessage("⚠ Passwords don't match.");
      sound.playIncorrect();
      return;
    }

    if (!criteria.minLength || !criteria.hasNumber || !criteria.hasUppercase) {
      setErrorMessage('⚠ Please meet all password requirements.');
      sound.playIncorrect();
      return;
    }

    setIsLoading(true);
    try {
      const res = await authService.register(signupUsername, signupEmail, signupPassword, signupConfirmPassword);
      if (res.success && res.user) {
        sound.playStart();
        setProfileUser(res.user);
        setProfileUsername(res.user.username);
        setSelectedAvatar(res.user.avatar || '⚡');
        setView('signup_success');
        
        // Auto transition to profile setup after 1.4s
        setTimeout(() => {
          setView('profile_setup');
        }, 1400);
      } else {
        setErrorMessage(res.error || '⚠ Registration could not be completed.');
        sound.playIncorrect();
      }
    } catch {
      setErrorMessage('⚠ Registration error. Please try again.');
      sound.playIncorrect();
    } finally {
      setIsLoading(false);
    }
  };

  // Handle Social Login
  const handleSocialLogin = async (provider: 'google' | 'github') => {
    clearError();
    setIsLoading(true);
    try {
      const res = await authService.socialLogin(provider);
      sound.playSelect();
      onAuthSuccess(res.user, false);
    } catch {
      setErrorMessage('⚠ Social authentication failed.');
      sound.playIncorrect();
    } finally {
      setIsLoading(false);
    }
  };

  // Handle Profile Setup Submit
  const handleProfileSetupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profileUser) return;

    const finalUsername = profileUsername.trim() || profileUser.username;
    setIsLoading(true);
    try {
      const updated = await authService.updateProfile(profileUser, {
        username: finalUsername,
        avatar: selectedAvatar,
        favoriteChallenge: favoriteChallenge
      });
      sound.playStart();
      onAuthSuccess(updated, true);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle Forgot Password
  const handleForgotSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();

    if (!forgotEmail.trim()) {
      setErrorMessage('⚠ Please complete this field.');
      sound.playIncorrect();
      return;
    }

    if (!authService.isValidEmail(forgotEmail)) {
      setErrorMessage('⚠ Please enter a valid email address.');
      sound.playIncorrect();
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setForgotSuccess(true);
      sound.playSelect();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto bg-slate-950/80 backdrop-blur-xl animate-fadeIn">
      
      {/* Dark Futuristic Background Accents with Glowing Nodes */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-pink-600/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/25 rounded-full blur-[130px] animate-pulse" />
        <div className="absolute top-1/2 right-1/3 w-80 h-80 bg-rose-500/15 rounded-full blur-[100px]" />
      </div>

      {/* Main Glassmorphism Authentication Card */}
      <div className="relative w-full max-w-md sm:max-w-lg my-8 rounded-3xl border border-pink-500/30 bg-slate-900/90 backdrop-blur-2xl p-6 sm:p-9 shadow-2xl shadow-pink-500/10 text-slate-100 overflow-hidden">
        
        {/* Subtle Top Glowing Cyber Edge */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-pink-500 via-rose-400 to-purple-500" />
        <div className="scanline" />

        {/* Close Button */}
        <button
          onClick={() => {
            sound.playSelect();
            onClose();
          }}
          aria-label="Close"
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-slate-400 hover:text-white transition-all cursor-pointer shadow-sm z-20"
        >
          <X className="w-4 h-4" />
        </button>

        {/* ============================================================ */}
        {/* 1. LOGIN SCREEN                                              */}
        {/* ============================================================ */}
        {view === 'login' && (
          <div className="space-y-6">
            
            {/* Header */}
            <div className="text-center space-y-2">
              <div className="inline-flex items-center justify-center gap-2 px-3.5 py-1 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-400 text-xs font-mono tracking-wider">
                <Brain className="w-3.5 h-3.5 text-pink-400" />
                <span>NEURAL AUTH PORTAL</span>
              </div>

              <h2 className="font-cyber font-black text-2xl sm:text-3xl text-white tracking-wider flex items-center justify-center gap-2">
                <span>🧠 BRAIN BATTLE</span>
              </h2>

              <p className="font-heading font-bold text-lg text-pink-300">
                Welcome back, Brain Warrior
              </p>
              
              <p className="text-xs sm:text-sm text-slate-400 font-sans italic">
                "Ready to beat your high score?"
              </p>
            </div>

            {/* Error Message */}
            {errorMessage && (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-300 text-xs font-mono animate-fadeIn">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              
              {/* Email Input */}
              <div className="space-y-1.5 text-left">
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-300 font-semibold">
                  EMAIL
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="email"
                    value={loginEmail}
                    onChange={(e) => {
                      setLoginEmail(e.target.value);
                      clearError();
                    }}
                    placeholder="Enter your email"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-800/80 border border-slate-700/80 focus:border-pink-400 focus:bg-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500/20 transition-all font-sans"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="space-y-1.5 text-left">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-mono uppercase tracking-wider text-slate-300 font-semibold">
                    PASSWORD
                  </label>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type={showLoginPassword ? 'text' : 'password'}
                    value={loginPassword}
                    onChange={(e) => {
                      setLoginPassword(e.target.value);
                      clearError();
                    }}
                    placeholder="Enter your password"
                    className="w-full pl-10 pr-12 py-3 rounded-xl bg-slate-800/80 border border-slate-700/80 focus:border-pink-400 focus:bg-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500/20 transition-all font-sans"
                  />
                  <button
                    type="button"
                    onClick={() => setShowLoginPassword(!showLoginPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-pink-300 p-1 text-xs font-mono flex items-center gap-1 transition-colors cursor-pointer"
                    title={showLoginPassword ? 'Hide password' : 'Show password'}
                  >
                    {showLoginPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>

                {/* Forgot Password Link */}
                <div className="text-right pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      sound.playSelect();
                      setView('forgot_password');
                    }}
                    className="text-xs font-mono text-pink-400 hover:text-pink-300 underline underline-offset-2 transition-colors cursor-pointer"
                  >
                    Forgot password?
                  </button>
                </div>
              </div>

              {/* Large Primary Login Button */}
              <button
                type="submit"
                disabled={isLoading}
                onMouseEnter={() => sound.playHover()}
                className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-cyber font-black text-base tracking-wider shadow-lg shadow-pink-500/30 hover:shadow-pink-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>AUTHENTICATING...</span>
                  </div>
                ) : (
                  <>
                    <Zap className="w-4 h-4 fill-white" />
                    <span>⚡ LOGIN</span>
                  </>
                )}
              </button>
            </form>

            {/* Social Login Divider */}
            <div className="relative flex items-center justify-center">
              <div className="border-t border-slate-800 w-full" />
              <span className="bg-slate-900 px-3 text-[10px] font-mono tracking-wider text-slate-400 uppercase shrink-0">
                OR CONTINUE WITH
              </span>
              <div className="border-t border-slate-800 w-full" />
            </div>

            {/* Social Login Buttons (Responsive stacked / grid) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Google */}
              <button
                type="button"
                onClick={() => handleSocialLogin('google')}
                disabled={isLoading}
                className="flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl bg-slate-800/90 hover:bg-slate-750 border border-slate-700 hover:border-pink-400 text-slate-200 text-xs font-mono font-bold transition-all cursor-pointer shadow-sm hover:scale-[1.01]"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                  <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.4 9 5 12 5z" />
                  <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z" />
                  <path fill="#FBBC05" d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3 0-.8.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 12.4 0 15.2s.7 5.5 1.9 7.9l3.7-2.9z" />
                  <path fill="#34A853" d="M12 23.5c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.4-6.4-5.2L1.9 16.5C3.7 20.2 7.5 23.5 12 23.5z" />
                </svg>
                <span>Continue with Google</span>
              </button>

              {/* GitHub */}
              <button
                type="button"
                onClick={() => handleSocialLogin('github')}
                disabled={isLoading}
                className="flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl bg-slate-800/90 hover:bg-slate-750 border border-slate-700 hover:border-pink-400 text-slate-200 text-xs font-mono font-bold transition-all cursor-pointer shadow-sm hover:scale-[1.01]"
              >
                <svg className="w-4 h-4 fill-white shrink-0" viewBox="0 0 24 24">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
                <span>Continue with GitHub</span>
              </button>
            </div>

            {/* Switch to Sign Up */}
            <div className="pt-2 text-center text-xs text-slate-400 font-sans border-t border-slate-800/80">
              Don't have an account?{' '}
              <button
                type="button"
                onClick={() => {
                  sound.playSelect();
                  clearError();
                  setView('signup');
                }}
                className="font-bold text-pink-400 hover:text-pink-300 underline underline-offset-4 cursor-pointer ml-1"
              >
                Create one
              </button>
            </div>

          </div>
        )}

        {/* ============================================================ */}
        {/* 2. SIGN-UP SCREEN                                            */}
        {/* ============================================================ */}
        {view === 'signup' && (
          <div className="space-y-5">
            
            {/* Header */}
            <div className="text-center space-y-1.5">
              <div className="inline-flex items-center justify-center gap-1.5 px-3 py-0.5 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-400 text-xs font-mono">
                <Sparkles className="w-3.5 h-3.5" />
                <span>NEW WARRIOR ENLISTMENT</span>
              </div>

              <h2 className="font-cyber font-black text-xl sm:text-2xl text-white tracking-wider">
                CREATE YOUR BRAIN BATTLE ACCOUNT
              </h2>

              <p className="text-xs sm:text-sm text-slate-400 font-sans italic">
                "Build your profile. Track your progress. Challenge your friends."
              </p>
            </div>

            {/* Error Message */}
            {errorMessage && (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-300 text-xs font-mono animate-fadeIn">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Signup Form */}
            <form onSubmit={handleSignupSubmit} className="space-y-3.5">
              
              {/* Username */}
              <div className="space-y-1 text-left">
                <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-300 font-semibold">
                  USERNAME
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    value={signupUsername}
                    onChange={(e) => {
                      setSignupUsername(e.target.value);
                      clearError();
                    }}
                    maxLength={18}
                    placeholder="Choose a username"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700/80 focus:border-pink-400 focus:bg-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500/20 transition-all font-sans"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-1 text-left">
                <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-300 font-semibold">
                  EMAIL
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="email"
                    value={signupEmail}
                    onChange={(e) => {
                      setSignupEmail(e.target.value);
                      clearError();
                    }}
                    placeholder="Enter your email"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700/80 focus:border-pink-400 focus:bg-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500/20 transition-all font-sans"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1 text-left">
                <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-300 font-semibold">
                  PASSWORD
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type={showSignupPassword ? 'text' : 'password'}
                    value={signupPassword}
                    onChange={(e) => {
                      setSignupPassword(e.target.value);
                      clearError();
                    }}
                    placeholder="Create a password"
                    className="w-full pl-10 pr-12 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700/80 focus:border-pink-400 focus:bg-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500/20 transition-all font-sans"
                  />
                  <button
                    type="button"
                    onClick={() => setShowSignupPassword(!showSignupPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-pink-300 p-1 transition-colors cursor-pointer"
                  >
                    {showSignupPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>

                {/* Password Strength Indicator */}
                {signupPassword && (
                  <div className="space-y-1.5 pt-1">
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span className="text-slate-400">Password strength:</span>
                      <span className={`font-bold ${
                        strength === 'Strong' ? 'text-emerald-400' : strength === 'Medium' ? 'text-amber-400' : 'text-rose-400'
                      }`}>
                        {strength}
                      </span>
                    </div>

                    {/* Progress multi-segment bar */}
                    <div className="grid grid-cols-3 gap-1.5 h-1.5">
                      <div className={`rounded-full transition-all ${
                        strengthScore >= 1 ? (strength === 'Strong' ? 'bg-emerald-400' : strength === 'Medium' ? 'bg-amber-400' : 'bg-rose-400') : 'bg-slate-700'
                      }`} />
                      <div className={`rounded-full transition-all ${
                        strengthScore >= 2 ? (strength === 'Strong' ? 'bg-emerald-400' : 'bg-amber-400') : 'bg-slate-700'
                      }`} />
                      <div className={`rounded-full transition-all ${
                        strengthScore >= 3 ? 'bg-emerald-400' : 'bg-slate-700'
                      }`} />
                    </div>

                    {/* Checklist Requirements */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 pt-1 text-[10px] font-mono">
                      <div className={`flex items-center gap-1 ${criteria.minLength ? 'text-emerald-400' : 'text-slate-500'}`}>
                        <Check className="w-3 h-3" />
                        <span>≥8 chars</span>
                      </div>
                      <div className={`flex items-center gap-1 ${criteria.hasNumber ? 'text-emerald-400' : 'text-slate-500'}`}>
                        <Check className="w-3 h-3" />
                        <span>1+ number</span>
                      </div>
                      <div className={`flex items-center gap-1 ${criteria.hasUppercase ? 'text-emerald-400' : 'text-slate-500'}`}>
                        <Check className="w-3 h-3" />
                        <span>1+ uppercase</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Confirm Password */}
              <div className="space-y-1 text-left">
                <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-300 font-semibold">
                  CONFIRM PASSWORD
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type={showSignupConfirmPassword ? 'text' : 'password'}
                    value={signupConfirmPassword}
                    onChange={(e) => {
                      setSignupConfirmPassword(e.target.value);
                      clearError();
                    }}
                    placeholder="Confirm your password"
                    className="w-full pl-10 pr-12 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700/80 focus:border-pink-400 focus:bg-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500/20 transition-all font-sans"
                  />
                  <button
                    type="button"
                    onClick={() => setShowSignupConfirmPassword(!showSignupConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-pink-300 p-1 transition-colors cursor-pointer"
                  >
                    {showSignupConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Create Account Primary Button */}
              <button
                type="submit"
                disabled={isLoading}
                onMouseEnter={() => sound.playHover()}
                className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-cyber font-black text-sm sm:text-base tracking-wider shadow-lg shadow-pink-500/30 hover:shadow-pink-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed mt-2"
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>REGISTERING NEURAL ID...</span>
                  </div>
                ) : (
                  <>
                    <span>🚀 CREATE ACCOUNT</span>
                  </>
                )}
              </button>
            </form>

            {/* Back to Login */}
            <div className="pt-2 text-center text-xs text-slate-400 font-sans border-t border-slate-800/80">
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => {
                  sound.playSelect();
                  clearError();
                  setView('login');
                }}
                className="font-bold text-pink-400 hover:text-pink-300 underline underline-offset-4 cursor-pointer ml-1"
              >
                Login
              </button>
            </div>

          </div>
        )}

        {/* ============================================================ */}
        {/* 3. SIGNUP SUCCESS INTERMEDIATE ANIMATION                     */}
        {/* ============================================================ */}
        {view === 'signup_success' && (
          <div className="py-10 text-center space-y-4 animate-fadeIn">
            <div className="flex items-center justify-center w-16 h-16 mx-auto rounded-3xl bg-emerald-500/20 border border-emerald-400 text-emerald-400 animate-bounce shadow-lg shadow-emerald-500/30">
              <ShieldCheck className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <h3 className="font-cyber font-black text-2xl text-emerald-300 tracking-wider">
                ✓ ACCOUNT CREATED
              </h3>
              <p className="font-heading text-lg font-bold text-white">
                Welcome to Brain Battle!
              </p>
              <p className="text-xs font-mono text-slate-400 pt-2">
                Calibrating your neural player profile...
              </p>
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* 4. PROFILE SETUP SCREEN                                      */}
        {/* ============================================================ */}
        {view === 'profile_setup' && (
          <div className="space-y-5 animate-fadeIn">
            
            {/* Header */}
            <div className="text-center space-y-1">
              <div className="inline-flex items-center justify-center gap-1.5 px-3 py-0.5 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-400 text-xs font-mono">
                <Sparkles className="w-3.5 h-3.5" />
                <span>STEP 2 OF 2</span>
              </div>

              <h2 className="font-cyber font-black text-xl sm:text-2xl text-white tracking-wider">
                BUILD YOUR PLAYER PROFILE
              </h2>

              <p className="text-xs text-slate-400 font-sans">
                Choose your avatar and preferred cognitive discipline.
              </p>
            </div>

            <form onSubmit={handleProfileSetupSubmit} className="space-y-4">
              
              {/* USERNAME */}
              <div className="space-y-1 text-left">
                <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-300 font-semibold">
                  USERNAME
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    value={profileUsername}
                    onChange={(e) => setProfileUsername(e.target.value)}
                    maxLength={18}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700/80 focus:border-pink-400 focus:bg-slate-800 text-white text-sm focus:outline-none focus:ring-2 focus:ring-pink-500/20 transition-all font-sans"
                  />
                </div>
              </div>

              {/* CHOOSE AVATAR */}
              <div className="space-y-2 text-left">
                <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-300 font-semibold">
                  CHOOSE AVATAR
                </label>
                <div className="grid grid-cols-6 gap-2">
                  {AVATAR_OPTIONS.map((emoji) => {
                    const isSelected = selectedAvatar === emoji;
                    return (
                      <button
                        key={emoji}
                        type="button"
                        onClick={() => {
                          sound.playSelect();
                          setSelectedAvatar(emoji);
                        }}
                        className={`flex items-center justify-center text-xl sm:text-2xl h-11 rounded-xl transition-all cursor-pointer border ${
                          isSelected
                            ? 'bg-pink-500/30 border-pink-400 ring-2 ring-pink-400 shadow-md scale-105'
                            : 'bg-slate-800/80 border-slate-700 hover:border-pink-500/50 hover:bg-slate-700/80'
                        }`}
                      >
                        {emoji}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* FAVORITE CHALLENGE */}
              <div className="space-y-2 text-left">
                <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-300 font-semibold">
                  FAVORITE CHALLENGE
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {CHALLENGE_OPTIONS.map((opt) => {
                    const isSelected = favoriteChallenge === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          sound.playSelect();
                          setFavoriteChallenge(opt.id);
                        }}
                        className={`p-2.5 rounded-xl border text-left flex items-center gap-2 transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-gradient-to-r from-pink-500/20 to-purple-500/20 border-pink-400 ring-1 ring-pink-400 text-white shadow-sm'
                            : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:border-slate-500'
                        }`}
                      >
                        <span className="text-lg">{opt.emoji}</span>
                        <span className="font-heading font-bold text-xs truncate">{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* ENTER THE BATTLE BUTTON */}
              <button
                type="submit"
                disabled={isLoading}
                onMouseEnter={() => sound.playHover()}
                className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-amber-500 hover:from-pink-600 hover:to-amber-600 text-white font-cyber font-black text-sm sm:text-base tracking-wider shadow-lg shadow-pink-500/30 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer mt-3"
              >
                <span>ENTER THE BATTLE →</span>
              </button>
            </form>

          </div>
        )}

        {/* ============================================================ */}
        {/* 5. FORGOT PASSWORD SCREEN                                    */}
        {/* ============================================================ */}
        {view === 'forgot_password' && (
          <div className="space-y-5 animate-fadeIn">
            
            {/* Header */}
            <div className="text-center space-y-1.5">
              <div className="inline-flex items-center justify-center gap-1.5 px-3 py-0.5 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-400 text-xs font-mono">
                <Lock className="w-3.5 h-3.5" />
                <span>SECURITY RECOVERY</span>
              </div>

              <h2 className="font-cyber font-black text-xl sm:text-2xl text-white tracking-wider">
                FORGOT PASSWORD?
              </h2>

              <p className="text-xs sm:text-sm text-slate-400 font-sans">
                Enter your email address to receive password reset instructions.
              </p>
            </div>

            {forgotSuccess ? (
              <div className="p-4 rounded-2xl bg-emerald-500/15 border border-emerald-400 text-center space-y-3">
                <Check className="w-8 h-8 text-emerald-400 mx-auto" />
                <p className="text-sm font-sans text-emerald-200">
                  A reset link has been dispatched to <strong>{forgotEmail}</strong>. Please check your inbox.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    sound.playSelect();
                    setView('login');
                    setForgotSuccess(false);
                  }}
                  className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-mono text-xs font-bold hover:bg-emerald-400 transition-colors cursor-pointer"
                >
                  RETURN TO LOGIN
                </button>
              </div>
            ) : (
              <form onSubmit={handleForgotSubmit} className="space-y-4">
                {errorMessage && (
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-300 text-xs font-mono animate-fadeIn">
                    <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="space-y-1 text-left">
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-300 font-semibold">
                    YOUR ACCOUNT EMAIL
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="email"
                      value={forgotEmail}
                      onChange={(e) => {
                        setForgotEmail(e.target.value);
                        clearError();
                      }}
                      placeholder="Enter your email"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700/80 focus:border-pink-400 focus:bg-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500/20 transition-all font-sans"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  onMouseEnter={() => sound.playHover()}
                  className="w-full py-3 px-6 rounded-2xl bg-pink-500 hover:bg-pink-600 text-white font-cyber font-bold text-sm tracking-wider shadow-lg shadow-pink-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  {isLoading ? 'SENDING...' : 'SEND RESET LINK'}
                </button>

                <div className="pt-2 text-center">
                  <button
                    type="button"
                    onClick={() => {
                      sound.playSelect();
                      clearError();
                      setView('login');
                    }}
                    className="text-xs font-mono text-slate-400 hover:text-pink-300 transition-colors cursor-pointer"
                  >
                    ← Back to Login
                  </button>
                </div>
              </form>
            )}

          </div>
        )}

      </div>
    </div>
  );
};
