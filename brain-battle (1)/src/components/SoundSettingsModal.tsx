import React, { useEffect } from 'react';
import { 
  X, 
  Volume2, 
  VolumeX, 
  Music, 
  Zap, 
  Mic, 
  RotateCcw, 
  Sparkles,
  Sliders,
  Play,
  CornerDownLeft
} from 'lucide-react';
import { SoundSettings } from '../types/game';
import { sound, DEFAULT_SOUND_SETTINGS } from '../utils/audio';

interface SoundSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  soundSettings: SoundSettings;
  onUpdateSoundSettings: (settings: SoundSettings) => void;
}

export const SoundSettingsModal: React.FC<SoundSettingsModalProps> = ({
  isOpen,
  onClose,
  soundSettings,
  onUpdateSoundSettings
}) => {
  // Listen for Escape key press to close modal seamlessly
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        sound.playSelect();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleChange = (partial: Partial<SoundSettings>) => {
    const updated = { ...soundSettings, ...partial };
    sound.updateSettings(partial);
    onUpdateSoundSettings(updated);
  };

  const handleReset = () => {
    sound.updateSettings(DEFAULT_SOUND_SETTINGS);
    onUpdateSoundSettings(DEFAULT_SOUND_SETTINGS);
    sound.playSelect();
  };

  const handleTestMusic = () => {
    sound.testMusic();
  };

  const handleTestSFX = () => {
    sound.testSFX();
  };

  const handleTestVoice = () => {
    sound.testVoice();
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      sound.playSelect();
      onClose();
    }
  };

  return (
    <div 
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-md animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="audio-matrix-title"
    >
      <div className="relative w-full max-w-lg rounded-3xl bg-[#faf5f0] border border-pink-300 shadow-2xl p-6 sm:p-8 space-y-6 text-stone-800 animate-scaleUp">
        
        {/* Top-Right Escape / Close Button */}
        <button
          onClick={() => {
            sound.playSelect();
            onClose();
          }}
          title="Close (Escape)"
          aria-label="Close sound settings"
          className="absolute top-5 right-5 flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white/90 border border-stone-200 text-stone-500 hover:text-pink-600 hover:border-pink-300 transition-all cursor-pointer shadow-sm group"
        >
          <span className="text-[10px] font-mono font-bold text-stone-400 group-hover:text-pink-500 hidden sm:inline">
            ESC
          </span>
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 border-b border-pink-200/80 pb-4 pr-16">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-100 to-rose-200 border border-pink-300 flex items-center justify-center text-pink-600 shadow-sm shrink-0">
            <Sliders className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 id="audio-matrix-title" className="font-cyber font-extrabold text-lg sm:text-xl text-stone-900 tracking-wider">
                AUDIO CONTROL MATRIX
              </h2>
              <span className="px-2 py-0.5 rounded-full bg-pink-100 text-[10px] font-mono text-pink-700 border border-pink-200">
                PRO SOUND
              </span>
            </div>
            <p className="text-xs text-stone-500 font-heading font-medium">
              Configure multi-channel audio: Music, Tactical SFX & Voice Announcer
            </p>
          </div>
        </div>

        {/* Channels List */}
        <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
          
          {/* 1. Master Audio Control */}
          <div className="p-4 rounded-2xl bg-white/90 border border-pink-200 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-xl ${soundSettings.master ? 'bg-pink-100 text-pink-600' : 'bg-stone-100 text-stone-400'}`}>
                  {soundSettings.master ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sm text-stone-800">Master Audio</h4>
                  <p className="text-[11px] text-stone-500">Main volume & global mute toggle</p>
                </div>
              </div>

              {/* Master Switch */}
              <button
                onClick={() => handleChange({ master: !soundSettings.master })}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                  soundSettings.master ? 'bg-pink-500' : 'bg-stone-300'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    soundSettings.master ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {/* Master Volume Slider */}
            {soundSettings.master && (
              <div className="pt-2 space-y-1">
                <div className="flex justify-between text-[11px] font-mono text-stone-500">
                  <span>Volume</span>
                  <span className="font-bold text-pink-600">{soundSettings.masterVolume}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={soundSettings.masterVolume}
                  onChange={(e) => handleChange({ masterVolume: Number(e.target.value) })}
                  className="w-full accent-pink-500 cursor-pointer h-1.5 bg-pink-100 rounded-lg"
                />
              </div>
            )}
          </div>

          {/* Sub Channels Grid */}
          <div className="grid grid-cols-1 gap-3">
            
            {/* 2. Background Music (BGM) */}
            <div className={`p-4 rounded-2xl bg-white/80 border transition-all ${
              soundSettings.master && soundSettings.music ? 'border-pink-300 shadow-sm' : 'border-stone-200 opacity-70'
            }`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-purple-100 text-purple-600">
                    <Music className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-heading font-bold text-sm text-stone-800">Background Music (BGM)</h4>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-purple-50 text-purple-700 border border-purple-200">
                        SYNTH AMBIENT
                      </span>
                    </div>
                    <p className="text-[11px] text-stone-500">Futuristic synth arpeggio soundtrack</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleTestMusic}
                    disabled={!soundSettings.master || !soundSettings.music}
                    title="Preview Music Track"
                    className="p-1.5 rounded-lg bg-purple-50 hover:bg-purple-100 text-purple-600 border border-purple-200 disabled:opacity-30 cursor-pointer text-xs font-mono flex items-center gap-1"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span className="hidden sm:inline text-[10px]">PREVIEW</span>
                  </button>

                  <button
                    onClick={() => handleChange({ music: !soundSettings.music })}
                    disabled={!soundSettings.master}
                    className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors cursor-pointer disabled:opacity-40 ${
                      soundSettings.music && soundSettings.master ? 'bg-purple-500' : 'bg-stone-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                        soundSettings.music && soundSettings.master ? 'translate-x-4.5' : 'translate-x-0.5'
                      }`}
                    />
                  </button>
                </div>
              </div>

              {soundSettings.master && soundSettings.music && (
                <div className="pt-3 space-y-1">
                  <div className="flex justify-between text-[10px] font-mono text-stone-500">
                    <span>Music Level</span>
                    <span className="font-bold text-purple-600">{soundSettings.musicVolume}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={soundSettings.musicVolume}
                    onChange={(e) => handleChange({ musicVolume: Number(e.target.value) })}
                    className="w-full accent-purple-500 cursor-pointer h-1.5 bg-purple-100 rounded-lg"
                  />
                </div>
              )}
            </div>

            {/* 3. Sound Effects (SFX) */}
            <div className={`p-4 rounded-2xl bg-white/80 border transition-all ${
              soundSettings.master && soundSettings.sfx ? 'border-pink-300 shadow-sm' : 'border-stone-200 opacity-70'
            }`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-amber-100 text-amber-600">
                    <Zap className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-heading font-bold text-sm text-stone-800">Sound Effects (SFX)</h4>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200">
                        TACTICAL FX
                      </span>
                    </div>
                    <p className="text-[11px] text-stone-500">Buttons, correct chimes, buzzer & victory</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleTestSFX}
                    disabled={!soundSettings.master || !soundSettings.sfx}
                    title="Preview SFX"
                    className="p-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-600 border border-amber-200 disabled:opacity-30 cursor-pointer text-xs font-mono flex items-center gap-1"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span className="hidden sm:inline text-[10px]">PREVIEW</span>
                  </button>

                  <button
                    onClick={() => handleChange({ sfx: !soundSettings.sfx })}
                    disabled={!soundSettings.master}
                    className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors cursor-pointer disabled:opacity-40 ${
                      soundSettings.sfx && soundSettings.master ? 'bg-amber-500' : 'bg-stone-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                        soundSettings.sfx && soundSettings.master ? 'translate-x-4.5' : 'translate-x-0.5'
                      }`}
                    />
                  </button>
                </div>
              </div>

              {soundSettings.master && soundSettings.sfx && (
                <div className="pt-3 space-y-1">
                  <div className="flex justify-between text-[10px] font-mono text-stone-500">
                    <span>SFX Level</span>
                    <span className="font-bold text-amber-600">{soundSettings.sfxVolume}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={soundSettings.sfxVolume}
                    onChange={(e) => handleChange({ sfxVolume: Number(e.target.value) })}
                    className="w-full accent-amber-500 cursor-pointer h-1.5 bg-amber-100 rounded-lg"
                  />
                </div>
              )}
            </div>

            {/* 4. Voice / Announcer */}
            <div className={`p-4 rounded-2xl bg-white/80 border transition-all ${
              soundSettings.master && soundSettings.voice ? 'border-pink-300 shadow-sm' : 'border-stone-200 opacity-70'
            }`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-rose-100 text-rose-600">
                    <Mic className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-heading font-bold text-sm text-stone-800">Voice / Announcer</h4>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200">
                        AI MASTER
                      </span>
                    </div>
                    <p className="text-[11px] text-stone-500">Combo callouts, timer warnings & match victory</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleTestVoice}
                    disabled={!soundSettings.master || !soundSettings.voice}
                    title="Preview Voice"
                    className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 disabled:opacity-30 cursor-pointer text-xs font-mono flex items-center gap-1"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span className="hidden sm:inline text-[10px]">PREVIEW</span>
                  </button>

                  <button
                    onClick={() => handleChange({ voice: !soundSettings.voice })}
                    disabled={!soundSettings.master}
                    className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors cursor-pointer disabled:opacity-40 ${
                      soundSettings.voice && soundSettings.master ? 'bg-rose-500' : 'bg-stone-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                        soundSettings.voice && soundSettings.master ? 'translate-x-4.5' : 'translate-x-0.5'
                      }`}
                    />
                  </button>
                </div>
              </div>

              {soundSettings.master && soundSettings.voice && (
                <div className="pt-3 space-y-1">
                  <div className="flex justify-between text-[10px] font-mono text-stone-500">
                    <span>Voice Level</span>
                    <span className="font-bold text-rose-600">{soundSettings.voiceVolume}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={soundSettings.voiceVolume}
                    onChange={(e) => handleChange({ voiceVolume: Number(e.target.value) })}
                    className="w-full accent-rose-500 cursor-pointer h-1.5 bg-rose-100 rounded-lg"
                  />
                </div>
              )}
            </div>

          </div>

        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-pink-200/80">
          <div className="flex items-center gap-2">
            <button
              onClick={handleReset}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-stone-200 hover:border-pink-300 text-xs font-mono text-stone-500 hover:text-stone-700 cursor-pointer shadow-sm transition-all"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Defaults</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            {/* Explicit Escape / Cancel Button */}
            <button
              onClick={() => {
                sound.playSelect();
                onClose();
              }}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white hover:bg-stone-100 border border-stone-200 hover:border-stone-300 text-stone-600 font-mono font-bold text-xs transition-all cursor-pointer shadow-sm"
            >
              <span className="px-1.5 py-0.2 rounded bg-stone-100 border border-stone-200 text-[10px] text-stone-500 font-mono">
                ESC
              </span>
              <span>ESCAPE</span>
            </button>

            {/* Confirm & Close Button */}
            <button
              onClick={() => {
                sound.playSelect();
                onClose();
              }}
              className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 text-white font-mono font-bold text-xs hover:from-pink-600 hover:to-rose-600 transition-all cursor-pointer shadow-md shadow-pink-500/20"
            >
              <span>CONFIRM</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
