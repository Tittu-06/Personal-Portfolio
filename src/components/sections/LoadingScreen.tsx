import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

const BOOT_MESSAGES = [
  'INITIALIZING PROFILE_v2026',
  'Loading Experience...',
  'Preparing Assets...',
  'Launching Interface...'
];

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Progress timer over ~2.5 seconds
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsVisible(false);
            setTimeout(onComplete, 600);
          }, 300);
          return 100;
        }
        const next = prev + Math.floor(Math.random() * 8) + 4;
        return next > 100 ? 100 : next;
      });
    }, 80);

    return () => clearInterval(interval);
  }, [onComplete]);

  useEffect(() => {
    if (progress > 75) setCurrentStep(3);
    else if (progress > 50) setCurrentStep(2);
    else if (progress > 25) setCurrentStep(1);
    else setCurrentStep(0);
  }, [progress]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-[10000] bg-[#070B14] flex flex-col items-center justify-center p-6 select-none overflow-hidden"
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Background glowing particles simulation */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#22D3EE]/10 via-[#070B14] to-[#070B14] pointer-events-none" />

          {/* Central Futuristic Boot Panel */}
          <div className="relative z-10 w-full max-w-md space-y-6 text-center">
            {/* Logo Badge */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#2563EB] to-[#22D3EE] shadow-[0_0_30px_rgba(34,211,238,0.5)] border border-white/20 mb-2"
            >
              <span className="font-bold text-2xl text-white tracking-tighter">VK</span>
            </motion.div>

            {/* Boot Status Typing Line */}
            <div className="h-8 flex items-center justify-center font-mono text-sm text-[#22D3EE] tracking-wide">
              <span className="inline-block border-r-2 border-[#22D3EE] pr-1 animate-pulse">
                {BOOT_MESSAGES[currentStep]}
              </span>
            </div>

            {/* Glowing Loading Bar */}
            <div className="relative w-full h-2 rounded-full bg-slate-900 border border-slate-800 p-0.5 overflow-hidden shadow-inner">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#2563EB] via-[#22D3EE] to-[#38BDF8] shadow-[0_0_15px_#22D3EE]"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Percentage & System telemetry */}
            <div className="flex justify-between items-center text-xs font-mono text-slate-400 px-1">
              <span>SYSTEM: ONLINE</span>
              <span className="text-[#22D3EE] font-bold">{progress}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
