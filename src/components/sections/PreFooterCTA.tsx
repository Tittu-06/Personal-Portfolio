import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, Briefcase, Mail } from 'lucide-react';
import { useAudio } from '../../context/AudioContext';

export const PreFooterCTA: React.FC = () => {
  const { playSfx } = useAudio();

  const scrollToSection = (id: string) => {
    playSfx('click');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto z-10">
      <div className="relative p-8 sm:p-12 lg:p-16 rounded-3xl bg-gradient-to-r from-[#0F172A] via-[#0B1120] to-[#070B14] border border-[#22D3EE]/30 overflow-hidden shadow-[0_0_50px_rgba(34,211,238,0.15)] text-center space-y-6 sm:space-y-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(34,211,238,0.12),transparent_70%)] pointer-events-none" />

        <div className="relative z-10 space-y-3 sm:space-y-4">
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Ready to Build Something Amazing?
          </h2>
          <p className="max-w-xl mx-auto text-slate-300 text-sm sm:text-base lg:text-lg font-light px-2">
            Let's create modern digital experiences together.
          </p>
        </div>

        {/* Buttons: vertical stack on mobile */}
        <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <button
            onClick={() => scrollToSection('projects')}
            onMouseEnter={() => playSfx('hover')}
            className="magnetic-btn w-full sm:w-auto min-h-[48px] flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-[#2563EB] to-[#22D3EE] text-white font-bold text-sm shadow-lg hover:scale-105 transition-all cursor-hover"
          >
            <Rocket size={18} /> View Projects
          </button>

          <a
            href="https://www.fiverr.com/s/2KXQmgV"
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => playSfx('hover')}
            onClick={() => playSfx('click')}
            className="magnetic-btn w-full sm:w-auto min-h-[48px] flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-[#0F172A] border border-slate-700 text-slate-100 font-semibold text-sm hover:border-[#22D3EE] hover:scale-105 transition-all cursor-hover"
          >
            <Briefcase size={18} /> Hire Me
          </a>

          <button
            onClick={() => scrollToSection('contact')}
            onMouseEnter={() => playSfx('hover')}
            className="magnetic-btn w-full sm:w-auto min-h-[48px] flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-slate-900 border border-white/10 text-slate-300 font-medium text-sm hover:text-white hover:scale-105 transition-all cursor-hover"
          >
            <Mail size={18} /> Contact Me
          </button>
        </div>
      </div>
    </section>
  );
};

export default PreFooterCTA;
