import React, { useState } from 'react';
import { Volume2, VolumeX, Play, Pause } from 'lucide-react';
import { useAudio } from '../../context/AudioContext';

export const AudioPlayer: React.FC = () => {
  const { isPlaying, isMuted, volume, playMusic, pauseMusic, toggleMute, setVolume, playSfx } = useAudio();
  const [showVolumeSlider, setShowVolumeSlider] = useState(false);

  return (
    <div 
      className="relative flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/70 border border-slate-700/50 backdrop-blur-md text-xs font-mono text-slate-300 transition-all hover:border-[#22D3EE]/50"
      onMouseEnter={() => setShowVolumeSlider(true)}
      onMouseLeave={() => setShowVolumeSlider(false)}
    >
      {/* Equalizer Bars */}
      <div className="flex items-end gap-[2px] h-3.5 px-1">
        {[0.6, 1, 0.4, 0.8].map((heightMultiplier, i) => (
          <div
            key={i}
            className={`w-[2px] rounded-full bg-[#22D3EE] transition-all duration-300 ${
              isPlaying && !isMuted ? 'animate-pulse' : 'h-1 opacity-40'
            }`}
            style={{
              height: isPlaying && !isMuted ? `${heightMultiplier * 100}%` : '4px',
              animationDelay: `${i * 0.15}s`
            }}
          />
        ))}
      </div>

      {/* Play / Pause toggle */}
      <button
        onClick={() => {
          playSfx('click');
          if (isPlaying) pauseMusic();
          else playMusic();
        }}
        onMouseEnter={() => playSfx('hover')}
        className="p-1 hover:text-[#22D3EE] transition-colors cursor-hover"
        aria-label={isPlaying ? "Pause music" : "Play music"}
      >
        {isPlaying ? <Pause size={14} /> : <Play size={14} />}
      </button>

      {/* Mute toggle */}
      <button
        onClick={() => {
          playSfx('click');
          toggleMute();
        }}
        onMouseEnter={() => playSfx('hover')}
        className="p-1 hover:text-[#22D3EE] transition-colors cursor-hover"
        aria-label={isMuted ? "Unmute audio" : "Mute audio"}
      >
        {isMuted ? <VolumeX size={14} className="text-red-400" /> : <Volume2 size={14} />}
      </button>

      {/* Volume Slider popup */}
      {showVolumeSlider && (
        <div className="absolute right-0 top-full mt-2 p-2 rounded-xl bg-slate-900/90 border border-slate-700 backdrop-blur-xl shadow-xl flex items-center gap-2 z-50">
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={isMuted ? 0 : volume}
            onChange={(e) => {
              const val = parseFloat(e.target.value);
              setVolume(val);
              if (val > 0 && isMuted) toggleMute();
            }}
            className="w-20 accent-[#22D3EE] cursor-pointer h-1 rounded-lg"
            aria-label="Volume level"
          />
          <span className="text-[10px] w-6 text-slate-400 font-mono">{Math.round((isMuted ? 0 : volume) * 100)}%</span>
        </div>
      )}
    </div>
  );
};
