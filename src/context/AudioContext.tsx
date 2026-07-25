import React, { createContext, useContext, useEffect, useRef, useState } from 'react';

interface AudioContextType {
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  introVideoFinished: boolean;
  playMusic: () => void;
  pauseMusic: () => void;
  toggleMute: () => void;
  setVolume: (val: number) => void;
  setIntroVideoFinished: (finished: boolean) => void;
  playSfx: (type: 'hover' | 'click' | 'transition') => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

const AUDIO_STORAGE_KEY = 'vitesh_portfolio_audio_muted';
const VOLUME_STORAGE_KEY = 'vitesh_portfolio_audio_volume';

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(() => {
    const saved = localStorage.getItem(AUDIO_STORAGE_KEY);
    return saved !== null ? JSON.parse(saved) : false;
  });
  const [volume, setVolumeState] = useState<number>(() => {
    const saved = localStorage.getItem(VOLUME_STORAGE_KEY);
    return saved !== null ? parseFloat(saved) : 0.4;
  });
  const [introVideoFinished, setIntroVideoFinishedState] = useState<boolean>(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const fadeIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize Audio Element
  useEffect(() => {
    const audio = new Audio('/assets/background-music.mp3');
    audio.loop = true;
    audio.volume = 0;
    audioRef.current = audio;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (fadeIntervalRef.current) {
        clearInterval(fadeIntervalRef.current);
      }
    };
  }, []);

  // Save preferences
  useEffect(() => {
    localStorage.setItem(AUDIO_STORAGE_KEY, JSON.stringify(isMuted));
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  useEffect(() => {
    localStorage.setItem(VOLUME_STORAGE_KEY, volume.toString());
    if (audioRef.current && isPlaying) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted, isPlaying]);

  // Smooth Fade In over 2 seconds after intro finishes
  const fadeInMusic = () => {
    if (!audioRef.current || isMuted) return;

    if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);

    audioRef.current.volume = 0;
    audioRef.current.play().then(() => {
      setIsPlaying(true);
      const targetVolume = volume;
      const stepDuration = 50; // ms
      const totalSteps = 2000 / stepDuration; // 2 seconds
      const volumeStep = targetVolume / totalSteps;
      let currentVol = 0;

      fadeIntervalRef.current = setInterval(() => {
        currentVol += volumeStep;
        if (currentVol >= targetVolume) {
          currentVol = targetVolume;
          if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);
        }
        if (audioRef.current && !audioRef.current.muted) {
          audioRef.current.volume = currentVol;
        }
      }, stepDuration);
    }).catch(err => {
      console.warn("Autoplay blocked or audio context suspended:", err);
    });
  };

  const setIntroVideoFinished = (finished: boolean) => {
    setIntroVideoFinishedState(finished);
    if (finished) {
      fadeInMusic();
    }
  };

  const playMusic = () => {
    if (!audioRef.current) return;
    audioRef.current.volume = isMuted ? 0 : volume;
    audioRef.current.play().then(() => {
      setIsPlaying(true);
    }).catch(() => {});
  };

  const pauseMusic = () => {
    if (!audioRef.current) return;
    audioRef.current.pause();
    setIsPlaying(false);
  };

  const toggleMute = () => {
    setIsMuted(prev => !prev);
  };

  const setVolume = (val: number) => {
    setVolumeState(val);
  };

  // Synthesize Web Audio API sound effects for subtle feedback
  const playSfx = (type: 'hover' | 'click' | 'transition') => {
    try {
      if (!audioContextRef.current) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (AudioCtx) audioContextRef.current = new AudioCtx();
      }
      
      const ctx = audioContextRef.current;
      if (!ctx || ctx.state === 'suspended') return;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      const now = ctx.currentTime;

      if (type === 'hover') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.04);
        gain.gain.setValueAtTime(0.015, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
        osc.start(now);
        osc.stop(now + 0.04);
      } else if (type === 'click') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(600, now);
        osc.frequency.exponentialRampToValueAtTime(200, now + 0.06);
        gain.gain.setValueAtTime(0.04, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
        osc.start(now);
        osc.stop(now + 0.06);
      } else if (type === 'transition') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(440, now + 0.15);
        gain.gain.setValueAtTime(0.025, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);
        osc.start(now);
        osc.stop(now + 0.15);
      }
    } catch {
      // Ignore SFX audio errors gracefully
    }
  };

  return (
    <AudioContext.Provider
      value={{
        isPlaying,
        isMuted,
        volume,
        introVideoFinished,
        playMusic,
        pauseMusic,
        toggleMute,
        setVolume,
        setIntroVideoFinished,
        playSfx
      }}
    >
      {children}
    </AudioContext.Provider>
  );
};

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (!context) throw new Error('useAudio must be used within AudioProvider');
  return context;
};
