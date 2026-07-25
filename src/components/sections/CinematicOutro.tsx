import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, Heart } from 'lucide-react';
import { useAudio } from '../../context/AudioContext';

interface CinematicOutroProps {
  onRestart: () => void;
}

const OUTRO_TYPING_LINES = [
  "Thanks for visiting.",
  "Keep Building.",
  "See You Soon."
];

export const CinematicOutro: React.FC<CinematicOutroProps> = ({ onRestart }) => {
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const { playSfx } = useAudio();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentLineIndex((prev) => (prev < OUTRO_TYPING_LINES.length - 1 ? prev + 1 : prev));
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative py-20 sm:py-24 px-4 sm:px-6 bg-[#04060C] text-center z-20 border-t border-slate-800/80 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.08),transparent_70%)] pointer-events-none" />

      <div className="max-w-3xl mx-auto space-y-8 sm:space-y-10 relative z-10">
        {/* Loka Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-3xl bg-gradient-to-tr from-[#2563EB] to-[#22D3EE] shadow-[0_0_40px_rgba(34,211,238,0.5)] border border-white/20"
        >
          <span className="font-black text-xl sm:text-3xl text-white tracking-widest">LOKA</span>
        </motion.div>

        {/* Typing Animation Lines */}
        <div className="h-12 sm:h-16 flex items-center justify-center px-4">
          <AnimatePresence mode="wait">
            <motion.h3
              key={currentLineIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-[#22D3EE] to-[#2563EB] font-mono tracking-tight"
            >
              {OUTRO_TYPING_LINES[currentLineIndex]}
            </motion.h3>
          </AnimatePresence>
        </div>

        {/* Restart Button */}
        <button
          onClick={() => {
            playSfx('click');
            window.scrollTo({ top: 0, behavior: 'smooth' });
            onRestart();
          }}
          onMouseEnter={() => playSfx('hover')}
          className="magnetic-btn inline-flex items-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 rounded-2xl bg-gradient-to-r from-[#2563EB] via-[#22D3EE] to-[#38BDF8] text-slate-950 font-black shadow-[0_0_35px_rgba(34,211,238,0.6)] hover:shadow-[0_0_60px_rgba(34,211,238,0.9)] hover:scale-105 active:scale-95 transition-all cursor-hover text-xs sm:text-sm tracking-wide uppercase min-h-[48px]"
        >
          <RotateCcw size={18} /> Restart Experience
        </button>

        <p className="text-xs font-mono text-slate-400 flex items-center justify-center gap-1">
          Made with <Heart size={12} className="text-red-500 fill-red-500 mx-0.5" /> for recruiters, clients & creators.
        </p>
      </div>
    </section>
  );
};

export default CinematicOutro;
