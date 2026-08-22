/**
 * Multi-Channel Web Audio API Synthesizer & Speech Announcer for BRAIN BATTLE
 * Supports:
 * - Master Channel
 * - Background Music (BGM) ambient cyber synthesizer loop
 * - Sound Effects (SFX) tactical chimes, ticks, buzzers, and fanfares
 * - Voice / Announcer tactical speech callouts and vocal feedback
 */

import { SoundSettings } from '../types/game';

export const DEFAULT_SOUND_SETTINGS: SoundSettings = {
  master: true,
  masterVolume: 80,
  music: true,
  musicVolume: 65,
  sfx: true,
  sfxVolume: 85,
  voice: true,
  voiceVolume: 90
};

class MultiChannelSoundEngine {
  private ctx: AudioContext | null = null;
  private settings: SoundSettings = DEFAULT_SOUND_SETTINGS;
  
  // Background music nodes
  private isBgmPlaying: boolean = false;
  private bgmIntervalId: number | null = null;
  private bgmGainNode: GainNode | null = null;
  private bgmOscillators: OscillatorNode[] = [];

  constructor() {
    this.loadSettings();
  }

  private loadSettings() {
    try {
      const saved = localStorage.getItem('brain_battle_sound_settings_v2');
      if (saved) {
        this.settings = { ...DEFAULT_SOUND_SETTINGS, ...JSON.parse(saved) };
      } else {
        // Fallback check legacy setting
        const legacy = localStorage.getItem('brain_battle_sound');
        if (legacy !== null) {
          const enabled = legacy === 'true';
          this.settings.master = enabled;
          this.settings.music = enabled;
          this.settings.sfx = enabled;
          this.settings.voice = enabled;
        }
      }
    } catch {
      this.settings = DEFAULT_SOUND_SETTINGS;
    }
  }

  private saveSettings() {
    try {
      localStorage.setItem('brain_battle_sound_settings_v2', JSON.stringify(this.settings));
      // Keep legacy master key synced
      localStorage.setItem('brain_battle_sound', String(this.settings.master));
    } catch {
      // ignore
    }
  }

  public getSettings(): SoundSettings {
    return { ...this.settings };
  }

  public updateSettings(newSettings: Partial<SoundSettings>) {
    this.settings = { ...this.settings, ...newSettings };
    this.saveSettings();

    // React to BGM state change
    if (!this.settings.master || !this.settings.music) {
      this.stopBGM();
    } else if (this.isBgmPlaying && this.bgmGainNode && this.ctx) {
      const effVol = (this.settings.musicVolume / 100) * (this.settings.masterVolume / 100) * 0.08;
      this.bgmGainNode.gain.setValueAtTime(effVol, this.ctx.currentTime);
    }
  }

  public isEnabled(): boolean {
    return this.settings.master;
  }

  public toggleSound(): boolean {
    const next = !this.settings.master;
    this.updateSettings({ master: next });
    if (next) {
      this.playSelect();
    }
    return next;
  }

  public setSound(enabled: boolean) {
    this.updateSettings({ master: enabled });
  }

  private initCtx() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioContextClass) {
        this.ctx = new AudioContextClass();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Get effective volume for SFX (0 to 1)
  private getSFXGain(): number {
    if (!this.settings.master || !this.settings.sfx) return 0;
    return (this.settings.masterVolume / 100) * (this.settings.sfxVolume / 100);
  }

  // Get effective volume for Voice (0 to 1)
  private getVoiceGain(): number {
    if (!this.settings.master || !this.settings.voice) return 0;
    return (this.settings.masterVolume / 100) * (this.settings.voiceVolume / 100);
  }

  // Get effective volume for Music (0 to 1)
  private getMusicGain(): number {
    if (!this.settings.master || !this.settings.music) return 0;
    return (this.settings.masterVolume / 100) * (this.settings.musicVolume / 100);
  }

  // ==========================================
  // SFX CHANNEL
  // ==========================================

  public playHover() {
    const effGain = this.getSFXGain();
    if (effGain <= 0) return;
    this.initCtx();
    if (!this.ctx) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, this.ctx.currentTime + 0.04);

      gain.gain.setValueAtTime(0.04 * effGain, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.04);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.04);
    } catch {
      // ignore
    }
  }

  public playSelect() {
    const effGain = this.getSFXGain();
    if (effGain <= 0) return;
    this.initCtx();
    if (!this.ctx) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1040, this.ctx.currentTime + 0.08);

      gain.gain.setValueAtTime(0.12 * effGain, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.08);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.08);
    } catch {
      // ignore
    }
  }

  public playStart() {
    const effGain = this.getSFXGain();
    if (effGain <= 0) return;
    this.initCtx();
    if (!this.ctx) return;

    try {
      const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99];
      notes.forEach((freq, index) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const startTime = this.ctx.currentTime + index * 0.05;

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, startTime);

        gain.gain.setValueAtTime(0.08 * effGain, startTime);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.2);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(startTime);
        osc.stop(startTime + 0.2);
      });
    } catch {
      // ignore
    }
  }

  public playAnswerSubmitted() {
    const effGain = this.getSFXGain();
    if (effGain <= 0) return;
    this.initCtx();
    if (!this.ctx) return;

    try {
      // Crisp mechanical cyber blip + pop
      const osc1 = this.ctx.createOscillator();
      const gain1 = this.ctx.createGain();

      osc1.type = 'triangle';
      osc1.frequency.setValueAtTime(620, this.ctx.currentTime);
      osc1.frequency.exponentialRampToValueAtTime(1240, this.ctx.currentTime + 0.05);

      gain1.gain.setValueAtTime(0.14 * effGain, this.ctx.currentTime);
      gain1.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.06);

      osc1.connect(gain1);
      gain1.connect(this.ctx.destination);

      osc1.start();
      osc1.stop(this.ctx.currentTime + 0.06);

      // Low end punch blip
      const osc2 = this.ctx.createOscillator();
      const gain2 = this.ctx.createGain();

      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(220, this.ctx.currentTime);
      osc2.frequency.linearRampToValueAtTime(110, this.ctx.currentTime + 0.04);

      gain2.gain.setValueAtTime(0.10 * effGain, this.ctx.currentTime);
      gain2.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.05);

      osc2.connect(gain2);
      gain2.connect(this.ctx.destination);

      osc2.start();
      osc2.stop(this.ctx.currentTime + 0.05);
    } catch {
      // ignore
    }
  }

  public playCorrect(streak = 1) {
    const effGain = this.getSFXGain();
    if (effGain <= 0) return;
    this.initCtx();
    if (!this.ctx) return;

    try {
      const baseFreq = 440 * Math.min(2.0, 1 + (streak - 1) * 0.1);
      const chord = [baseFreq, baseFreq * 1.25, baseFreq * 1.5, baseFreq * 2];

      chord.forEach((freq, i) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const startTime = this.ctx.currentTime + i * 0.04;

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, startTime);
        osc.frequency.exponentialRampToValueAtTime(freq * 1.05, startTime + 0.25);

        gain.gain.setValueAtTime(0.12 * effGain, startTime);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.35);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(startTime);
        osc.stop(startTime + 0.35);
      });
    } catch {
      // ignore
    }

    // Trigger voice announcer callout on special streaks
    if (streak === 3) this.speakAnnouncer('Combo streak three!');
    else if (streak === 5) this.speakAnnouncer('Unstoppable five streak!');
    else if (streak === 10) this.speakAnnouncer('Flawless cyber mind!');
  }

  public playIncorrect() {
    const effGain = this.getSFXGain();
    if (effGain <= 0) return;
    this.initCtx();
    if (!this.ctx) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(160, this.ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(90, this.ctx.currentTime + 0.25);

      gain.gain.setValueAtTime(0.15 * effGain, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.25);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.25);
    } catch {
      // ignore
    }
  }

  public playTick() {
    const effGain = this.getSFXGain();
    if (effGain <= 0) return;
    this.initCtx();
    if (!this.ctx) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, this.ctx.currentTime);

      gain.gain.setValueAtTime(0.03 * effGain, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.03);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.03);
    } catch {
      // ignore
    }
  }

  public playUrgentTick() {
    const effGain = this.getSFXGain();
    if (effGain <= 0) return;
    this.initCtx();
    if (!this.ctx) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'square';
      osc.frequency.setValueAtTime(960, this.ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(480, this.ctx.currentTime + 0.05);

      gain.gain.setValueAtTime(0.08 * effGain, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.05);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.05);
    } catch {
      // ignore
    }
  }

  public playVictory() {
    const effGain = this.getSFXGain();
    if (effGain <= 0) return;
    this.initCtx();
    if (!this.ctx) return;

    try {
      const melody = [
        { f: 523.25, d: 0.12 },
        { f: 659.25, d: 0.12 },
        { f: 783.99, d: 0.12 },
        { f: 1046.50, d: 0.28 },
        { f: 880.00, d: 0.12 },
        { f: 1046.50, d: 0.45 }
      ];

      let elapsed = 0;
      melody.forEach(note => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const startTime = this.ctx.currentTime + elapsed;

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(note.f, startTime);

        gain.gain.setValueAtTime(0.15 * effGain, startTime);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + note.d);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(startTime);
        osc.stop(startTime + note.d);
        elapsed += note.d * 0.9;
      });
    } catch {
      // ignore
    }

    this.speakAnnouncer('Victory achieved! Match complete.');
  }

  public playMissionComplete() {
    this.playMissionClaimed();
  }

  public playMissionClaimed() {
    const effGain = this.getSFXGain();
    if (effGain <= 0) return;
    this.initCtx();
    if (!this.ctx) return;

    try {
      // Sparkling multi-tier arpeggio with high harmonic bell sweep
      const chords = [
        [523.25, 659.25, 783.99], // C Major
        [587.33, 739.99, 880.00], // D Major
        [659.25, 830.61, 987.77], // E Major
        [1046.50, 1318.51, 1567.98] // High C Major
      ];

      chords.forEach((chord, step) => {
        chord.forEach((freq, noteIdx) => {
          if (!this.ctx) return;
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          const startTime = this.ctx.currentTime + step * 0.09 + noteIdx * 0.02;

          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, startTime);
          osc.frequency.exponentialRampToValueAtTime(freq * 1.02, startTime + 0.3);

          gain.gain.setValueAtTime(0.12 * effGain, startTime);
          gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.35);

          osc.connect(gain);
          gain.connect(this.ctx.destination);

          osc.start(startTime);
          osc.stop(startTime + 0.35);
        });
      });
    } catch {
      // ignore
    }

    this.speakAnnouncer('Mission reward claimed! XP bonus applied.');
  }

  public playLevelUp() {
    const effGain = this.getSFXGain();
    if (effGain <= 0) return;
    this.initCtx();
    if (!this.ctx) return;

    try {
      // Soaring celebratory grand major fanfare sweep
      const fanfare = [
        { f: 440.00, d: 0.12 },
        { f: 554.37, d: 0.12 },
        { f: 659.25, d: 0.12 },
        { f: 880.00, d: 0.18 },
        { f: 830.61, d: 0.08 },
        { f: 880.00, d: 0.12 },
        { f: 1108.73, d: 0.22 },
        { f: 1318.51, d: 0.45 }
      ];

      let elapsed = 0;
      fanfare.forEach(note => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const startTime = this.ctx.currentTime + elapsed;

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(note.f, startTime);

        gain.gain.setValueAtTime(0.16 * effGain, startTime);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + note.d);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(startTime);
        osc.stop(startTime + note.d);
        elapsed += note.d * 0.85;
      });
    } catch {
      // ignore
    }

    this.speakAnnouncer('Level Up! Milestone rank achieved!');
  }

  public playXPGain() {
    const effGain = this.getSFXGain();
    if (effGain <= 0) return;
    this.initCtx();
    if (!this.ctx) return;

    try {
      const arpeggio = [440, 554.37, 659.25, 880, 1108.73];
      arpeggio.forEach((freq, idx) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const startTime = this.ctx.currentTime + idx * 0.05;

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, startTime);

        gain.gain.setValueAtTime(0.09 * effGain, startTime);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.15);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(startTime);
        osc.stop(startTime + 0.15);
      });
    } catch {
      // ignore
    }
  }

  // ==========================================
  // VOICE / ANNOUNCER CHANNEL
  // ==========================================

  public speakAnnouncer(text: string) {
    const effGain = this.getVoiceGain();
    if (effGain <= 0) return;

    try {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel(); // Stop any pending speech
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 1.12;
        utterance.pitch = 1.15;
        utterance.volume = effGain;

        const voices = window.speechSynthesis.getVoices();
        // Prefer crisp English voices if available
        const preferredVoice = voices.find(v => 
          v.lang.startsWith('en') && (v.name.includes('Google') || v.name.includes('Samantha') || v.name.includes('Natural'))
        );
        if (preferredVoice) {
          utterance.voice = preferredVoice;
        }

        window.speechSynthesis.speak(utterance);
      }
    } catch {
      // ignore
    }
  }

  // ==========================================
  // BACKGROUND MUSIC (BGM) CHANNEL
  // ==========================================

  public startBGM() {
    const effGain = this.getMusicGain();
    if (effGain <= 0 || this.isBgmPlaying) return;
    this.initCtx();
    if (!this.ctx) return;

    this.isBgmPlaying = true;
    
    // Master BGM gain node
    this.bgmGainNode = this.ctx.createGain();
    this.bgmGainNode.gain.setValueAtTime(effGain * 0.08, this.ctx.currentTime);
    this.bgmGainNode.connect(this.ctx.destination);

    // Chords: Fmaj7 (F3, A3, C4, E4), Gsus4 (G3, C4, D4, G4), Am7 (A3, C4, E4, G4), Em7 (E3, G3, B3, D4)
    const chordProgressions = [
      [174.61, 220.00, 261.63, 329.63],
      [196.00, 261.63, 293.66, 392.00],
      [220.00, 261.63, 329.63, 392.00],
      [164.81, 196.00, 246.94, 293.66]
    ];

    let chordIndex = 0;

    const playChordBar = () => {
      if (!this.ctx || !this.isBgmPlaying || !this.bgmGainNode) return;
      
      const currentChord = chordProgressions[chordIndex % chordProgressions.length];
      chordIndex++;

      // Arpeggiate notes in chord gently
      currentChord.forEach((freq, noteIdx) => {
        if (!this.ctx || !this.bgmGainNode) return;
        const osc = this.ctx.createOscillator();
        const noteGain = this.ctx.createGain();
        const startTime = this.ctx.currentTime + noteIdx * 0.35;
        const duration = 1.2;

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, startTime);

        noteGain.gain.setValueAtTime(0.04, startTime);
        noteGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

        osc.connect(noteGain);
        noteGain.connect(this.bgmGainNode);

        osc.start(startTime);
        osc.stop(startTime + duration);
      });
    };

    playChordBar();
    this.bgmIntervalId = window.setInterval(playChordBar, 1600);
  }

  public stopBGM() {
    this.isBgmPlaying = false;
    if (this.bgmIntervalId !== null) {
      clearInterval(this.bgmIntervalId);
      this.bgmIntervalId = null;
    }
    if (this.bgmGainNode && this.ctx) {
      try {
        this.bgmGainNode.gain.setValueAtTime(0, this.ctx.currentTime);
        this.bgmGainNode.disconnect();
      } catch {
        // ignore
      }
      this.bgmGainNode = null;
    }
  }

  public isMusicPlaying(): boolean {
    return this.isBgmPlaying;
  }

  // ==========================================
  // CHANNEL PREVIEW / TEST FUNCTIONS
  // ==========================================

  public testMusic() {
    this.initCtx();
    if (!this.ctx) return;

    const effGain = this.getMusicGain() || 0.6;
    const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99];

    notes.forEach((freq, i) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const startTime = this.ctx.currentTime + i * 0.09;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime);

      gain.gain.setValueAtTime(0.12 * effGain, startTime);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.25);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + 0.25);
    });
  }

  public testSFX() {
    this.playCorrect(3);
  }

  public testVoice() {
    this.speakAnnouncer('Neural audio synthesizer online. Ready for battle.');
  }
}

export const sound = new MultiChannelSoundEngine();
