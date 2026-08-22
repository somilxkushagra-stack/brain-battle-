import React, { useState, useRef, useEffect } from 'react';
import { 
  Volume2, 
  VolumeX, 
  Trophy, 
  HelpCircle, 
  Brain, 
  Sparkles, 
  User, 
  LogOut, 
  LogIn, 
  UserPlus, 
  ChevronDown,
  Shield,
  Zap,
  Sliders
} from 'lucide-react';
import { SoundSettings, UserProfile } from '../types/game';
import { AnimatedXPIndicator } from './AnimatedXPIndicator';
import { sound } from '../utils/audio';

interface NavbarProps {
  userProfile: UserProfile;
  soundEnabled: boolean;
  onOpenSoundSettings: () => void;
  onOpenLeaderboard: () => void;
  onOpenHowToPlay: () => void;
  onNavigateHome: () => void;
  onOpenAuthModal: (view?: 'login' | 'signup' | 'profile_setup') => void;
  onLogout: () => void;
  isGameActive?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  userProfile,
  soundEnabled,
  onOpenSoundSettings,
  onOpenLeaderboard,
  onOpenHowToPlay,
  onNavigateHome,
  onOpenAuthModal,
  onLogout,
  isGameActive
}) => {
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  // Close menu on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsProfileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="relative z-30 w-full border-b border-pink-200/70 bg-[#faf5f0]/90 backdrop-blur-xl px-4 lg:px-8 py-3.5 transition-all shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Brand Logo */}
        <button
          onClick={() => {
            sound.playSelect();
            onNavigateHome();
          }}
          className="group flex items-center gap-3 cursor-pointer text-left focus:outline-none"
        >
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-pink-100 to-rose-200 border border-pink-300 group-hover:border-pink-400 group-hover:shadow-md transition-all">
            <Brain className="w-5 h-5 text-pink-600 group-hover:scale-110 transition-transform" />
            <div className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-rose-400 animate-ping" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-cyber font-extrabold text-xl tracking-wider bg-gradient-to-r from-pink-600 via-rose-500 to-amber-600 bg-clip-text text-transparent group-hover:opacity-90 transition-all">
                BRAIN BATTLE
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full bg-pink-100/80 border border-pink-300/80 text-pink-700 font-semibold">
                <Sparkles className="w-2.5 h-2.5 text-pink-500" />
                BLOSSOM ARENA
              </span>
            </div>
            <p className="text-[11px] font-heading font-semibold tracking-wide text-stone-500 hidden sm:block">
              NEURAL ARENA • SOFT LINEN EDITION
            </p>
          </div>
        </button>

        {/* Smooth Counting Animated Level & XP Widget */}
        <div className="hidden md:flex items-center">
          <AnimatedXPIndicator
            currentXP={userProfile.xp}
            level={userProfile.level}
            size="md"
          />
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* User Account / Auth Button */}
          {userProfile.isLoggedIn ? (
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white hover:bg-pink-50 border border-pink-300 text-stone-700 hover:text-pink-700 text-xs font-mono font-bold transition-all cursor-pointer shadow-sm"
              >
                <span className="text-base">{userProfile.avatar || '🧠'}</span>
                <span className="hidden sm:inline max-w-[100px] truncate">{userProfile.playerName}</span>
                <ChevronDown className="w-3.5 h-3.5 text-pink-500" />
              </button>

              {/* Account Dropdown */}
              {isProfileMenuOpen && (
                <div className="absolute right-0 mt-2 w-60 rounded-2xl bg-white/95 border border-pink-300 shadow-xl backdrop-blur-xl p-2 z-50 text-xs font-sans animate-fadeIn">
                  <div className="p-2 border-b border-pink-100 mb-1">
                    <div className="font-heading font-bold text-sm text-stone-800 flex items-center gap-1.5">
                      <span>{userProfile.avatar}</span>
                      <span>{userProfile.playerName}</span>
                    </div>
                    <span className="text-[10px] font-mono text-stone-500 block truncate">
                      {userProfile.email || 'Warrior Profile'}
                    </span>
                    <div className="mt-1 flex items-center justify-between text-[11px] font-mono text-pink-600">
                      <span>Level {userProfile.level}</span>
                      <span>{userProfile.xp} XP</span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      sound.playSelect();
                      setIsProfileMenuOpen(false);
                      onOpenAuthModal('profile_setup');
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-stone-700 hover:bg-pink-50 hover:text-pink-700 transition-colors text-left cursor-pointer"
                  >
                    <User className="w-4 h-4 text-pink-500" />
                    <span>Customize Profile</span>
                  </button>

                  {/* Sound Settings in Profile Section */}
                  <button
                    onClick={() => {
                      sound.playSelect();
                      setIsProfileMenuOpen(false);
                      onOpenSoundSettings();
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-stone-700 hover:bg-pink-50 hover:text-pink-700 transition-colors text-left cursor-pointer"
                  >
                    <Sliders className="w-4 h-4 text-pink-500" />
                    <span>Audio & Sound Matrix</span>
                  </button>

                  <button
                    onClick={() => {
                      sound.playSelect();
                      setIsProfileMenuOpen(false);
                      onLogout();
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-rose-600 hover:bg-rose-50 transition-colors text-left cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out / Switch</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => {
                  sound.playSelect();
                  onOpenAuthModal('login');
                }}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-pink-50 border border-stone-200 hover:border-pink-300 text-stone-700 hover:text-pink-600 text-xs font-mono font-bold transition-all cursor-pointer shadow-sm"
              >
                <LogIn className="w-3.5 h-3.5 text-pink-500" />
                <span className="hidden sm:inline">⚡ LOGIN</span>
              </button>

              <button
                onClick={() => {
                  sound.playSelect();
                  onOpenAuthModal('signup');
                }}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white text-xs font-mono font-bold transition-all cursor-pointer shadow-md shadow-pink-500/20"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>REGISTER</span>
              </button>
            </div>
          )}

          {/* Leaderboard Button */}
          <button
            onClick={() => {
              sound.playSelect();
              onOpenLeaderboard();
            }}
            disabled={isGameActive}
            title="Global Leaderboard"
            className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/90 hover:bg-pink-50 border border-stone-200 hover:border-pink-300 text-stone-700 hover:text-pink-600 transition-all font-heading text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer shadow-sm"
          >
            <Trophy className="w-4 h-4 text-amber-500" />
            <span className="hidden sm:inline">Leaderboard</span>
          </button>

          {/* How to play Button */}
          <button
            onClick={() => {
              sound.playSelect();
              onOpenHowToPlay();
            }}
            title="Tactical Guide"
            className="p-2 rounded-xl bg-white/90 hover:bg-pink-50 border border-stone-200 hover:border-pink-300 text-stone-700 hover:text-pink-600 transition-all cursor-pointer shadow-sm"
          >
            <HelpCircle className="w-4 h-4" />
          </button>

          {/* Visual Sound Settings Modal Launcher */}
          <button
            onClick={() => {
              sound.playSelect();
              onOpenSoundSettings();
            }}
            title="Open Audio & Sound Settings"
            className={`p-2 rounded-xl border transition-all cursor-pointer shadow-sm flex items-center gap-1 ${
              soundEnabled
                ? 'bg-pink-100/90 border-pink-300 text-pink-600 hover:bg-pink-200'
                : 'bg-white border-stone-200 text-stone-400 hover:text-stone-600'
            }`}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
        </div>

      </div>
    </header>
  );
};
