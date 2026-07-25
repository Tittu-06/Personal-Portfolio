import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, RotateCcw, Volume2, VolumeX, Maximize, SkipForward, Rocket, Briefcase, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../../constants/portfolioData';
import { useAudio } from '../../context/AudioContext';

export const HeroSection: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Initialize UNMUTED video sound per user request
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [videoFinished, setVideoFinished] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [progress, setProgress] = useState(0);

  const { setIntroVideoFinished, playSfx } = useAudio();

  // Handle Video Autoplay & Fallback
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = false; // Try playing unmuted first

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
          setAutoplayBlocked(false);
        })
        .catch(() => {
          // If unmuted autoplay is blocked by browser policy, fall back to muted play
          video.muted = true;
          setIsMuted(true);
          video.play()
            .then(() => {
              setIsPlaying(true);
              setAutoplayBlocked(false);
            })
            .catch(() => {
              setAutoplayBlocked(true);
              setIsPlaying(false);
            });
        });
    }

    const handleTimeUpdate = () => {
      if (video.duration) {
        setProgress((video.currentTime / video.duration) * 100);
      }
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setTimeout(() => {
        setVideoFinished(true);
        setIntroVideoFinished(true);
      }, 800);
    };

    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('ended', handleEnded);

    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('ended', handleEnded);
    };
  }, [setIntroVideoFinished]);

  const handleSkip = () => {
    playSfx('click');
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setVideoFinished(true);
    setIntroVideoFinished(true);
  };

  const togglePlay = () => {
    playSfx('click');
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.muted = isMuted;
      videoRef.current.play().then(() => {
        setIsPlaying(true);
        setAutoplayBlocked(false);
      }).catch(() => {
        // Fallback to muted play if browser blocks sound
        if (videoRef.current) {
          videoRef.current.muted = true;
          setIsMuted(true);
          videoRef.current.play();
          setIsPlaying(true);
          setAutoplayBlocked(false);
        }
      });
    }
  };

  const toggleMute = () => {
    playSfx('click');
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleReplay = () => {
    playSfx('click');
    if (!videoRef.current) return;
    videoRef.current.currentTime = 0;
    videoRef.current.muted = isMuted;
    videoRef.current.play();
    setIsPlaying(true);
    setVideoFinished(false);
  };

  const toggleFullscreen = () => {
    playSfx('click');
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  const scrollToSection = (id: string) => {
    playSfx('click');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative w-full h-screen min-h-[600px] bg-[#070B14] overflow-hidden flex items-center justify-center"
    >
      {/* Background Video Player */}
      <div className="absolute inset-0 w-full h-full">
        <video
          ref={videoRef}
          src="/assets/intro-video.mp4"
          playsInline
          muted={isMuted}
          className={`w-full h-full object-cover transition-opacity duration-1000 ${
            videoFinished ? 'opacity-25 blur-sm scale-105' : 'opacity-95'
          }`}
        />

        {/* Dark Vignette Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-transparent to-[#070B14]/80 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070B14]/70 via-transparent to-[#070B14]/70 pointer-events-none" />
      </div>

      {/* Autoplay Blocked Fallback Overlay */}
      {autoplayBlocked && !videoFinished && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black/70 backdrop-blur-md p-6 text-center">
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={togglePlay}
            className="flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-[#2563EB] to-[#22D3EE] text-white font-black text-base shadow-[0_0_40px_#22D3EE] cursor-hover"
          >
            <Play fill="currentColor" size={22} /> Click to Start Intro Video with Sound
          </motion.button>
        </div>
      )}

      {/* Video Custom Control Dock (Visible while intro video active) */}
      <AnimatePresence>
        {!videoFinished && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 rounded-full bg-slate-900/85 border border-white/10 backdrop-blur-xl shadow-2xl text-slate-200 text-xs max-w-[95vw]"
          >
            {/* Play/Pause */}
            <button onClick={togglePlay} className="p-1.5 hover:text-[#22D3EE] transition-colors" aria-label="Toggle Play">
              {isPlaying ? <Pause size={16} /> : <Play size={16} />}
            </button>

            {/* Replay */}
            <button onClick={handleReplay} className="p-1.5 hover:text-[#22D3EE] transition-colors" aria-label="Replay Video">
              <RotateCcw size={16} />
            </button>

            {/* Mute / Audio Toggle */}
            <button onClick={toggleMute} className="p-1.5 hover:text-[#22D3EE] transition-colors flex items-center gap-1" aria-label="Toggle Mute">
              {isMuted ? (
                <>
                  <VolumeX size={16} className="text-red-400" />
                  <span className="text-[10px] text-red-400 hidden sm:inline font-mono">MUTED</span>
                </>
              ) : (
                <>
                  <Volume2 size={16} className="text-[#22D3EE]" />
                  <span className="text-[10px] text-[#22D3EE] hidden sm:inline font-mono">AUDIO ON</span>
                </>
              )}
            </button>

            {/* Progress Line */}
            <div className="w-16 sm:w-32 h-1 rounded-full bg-slate-800 overflow-hidden">
              <div className="h-full bg-[#22D3EE]" style={{ width: `${progress}%` }} />
            </div>

            {/* Fullscreen */}
            <button onClick={toggleFullscreen} className="p-1.5 hover:text-[#22D3EE] transition-colors hidden sm:block" aria-label="Fullscreen">
              <Maximize size={16} />
            </button>

            {/* Skip Intro */}
            <button
              onClick={handleSkip}
              className="flex items-center gap-1 px-3 py-1 rounded-full bg-[#22D3EE]/20 text-[#22D3EE] border border-[#22D3EE]/40 hover:bg-[#22D3EE] hover:text-slate-950 font-bold transition-all text-xs"
            >
              Skip <SkipForward size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Hero Content (Fades in when video finishes or skip is clicked) */}
      <AnimatePresence>
        {videoFinished && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 text-center space-y-6 sm:space-y-8"
          >
            {/* Title / Name */}
            <div className="space-y-3">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#22D3EE]/10 border border-[#22D3EE]/30 text-[#22D3EE] font-mono text-xs tracking-wider uppercase mb-2"
              >
                <span className="w-2 h-2 rounded-full bg-[#22D3EE] animate-ping" />
                Full-Stack Developer & Founder of Loka
              </motion.div>

              <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl 2xl:text-9xl font-extrabold tracking-tight text-white leading-none">
                {PERSONAL_INFO.firstName}{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] via-[#22D3EE] to-[#38BDF8]">
                  {PERSONAL_INFO.lastName}
                </span>
              </h1>

              <p className="max-w-2xl mx-auto text-base sm:text-lg md:text-xl text-slate-300 font-light leading-relaxed px-2">
                {PERSONAL_INFO.tagline}
              </p>

              <p className="text-xs sm:text-sm font-mono text-[#22D3EE] tracking-wide italic">
                "{PERSONAL_INFO.quote}"
              </p>
            </div>

            {/* Primary Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-2"
            >
              {/* View Projects */}
              <button
                onClick={() => scrollToSection('projects')}
                onMouseEnter={() => playSfx('hover')}
                className="magnetic-btn min-h-[44px] flex items-center gap-2.5 px-6 py-3 rounded-2xl bg-gradient-to-r from-[#2563EB] to-[#22D3EE] text-white font-semibold text-sm shadow-[0_0_25px_rgba(34,211,238,0.4)] hover:shadow-[0_0_40px_rgba(34,211,238,0.7)] hover:scale-105 active:scale-95 transition-all cursor-hover"
              >
                <Rocket size={18} /> View Projects
              </button>

              {/* Hire Me on Fiverr */}
              <a
                href="https://www.fiverr.com/s/2KXQmgV"
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => playSfx('hover')}
                onClick={() => playSfx('click')}
                className="magnetic-btn min-h-[44px] flex items-center gap-2.5 px-6 py-3 rounded-2xl bg-[#0F172A] border border-slate-700 text-slate-100 font-semibold text-sm hover:border-[#22D3EE] hover:text-[#22D3EE] hover:scale-105 active:scale-95 transition-all cursor-hover"
              >
                <Briefcase size={18} /> Hire Me on Fiverr
              </a>

              {/* Contact Me */}
              <button
                onClick={() => scrollToSection('contact')}
                onMouseEnter={() => playSfx('hover')}
                className="magnetic-btn min-h-[44px] flex items-center gap-2.5 px-6 py-3 rounded-2xl bg-slate-900/80 border border-white/10 backdrop-blur-md text-slate-300 font-medium text-sm hover:text-white hover:border-white/30 hover:scale-105 active:scale-95 transition-all cursor-hover"
              >
                <Mail size={18} /> Contact Me
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
