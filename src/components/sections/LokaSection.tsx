import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Rocket, Users, CreditCard, Cpu, Target, Compass } from 'lucide-react';
import { LOKA_INFO } from '../../constants/portfolioData';
import { useAudio } from '../../context/AudioContext';

export const LokaSection: React.FC = () => {
  const { playSfx } = useAudio();

  return (
    <section id="loka" className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div className="w-[300px] sm:w-[500px] lg:w-[600px] h-[300px] sm:h-[500px] lg:h-[600px] rounded-full bg-[#2563EB]/10 blur-[100px] sm:blur-[120px] animate-pulse-slow" />
      </div>

      <div className="relative z-10 space-y-12 sm:space-y-16">
        {/* Header */}
        <div className="text-center space-y-4 sm:space-y-6">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2563EB]/20 border border-[#22D3EE]/40 text-[#22D3EE] font-mono text-xs tracking-widest uppercase shadow-[0_0_20px_rgba(34,211,238,0.3)]"
          >
            <Building2 size={14} /> Technology Startup HQ
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-5xl sm:text-7xl lg:text-8xl 2xl:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-[#22D3EE] to-[#2563EB] tracking-tighter"
          >
            {LOKA_INFO.headline}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
            className="text-lg sm:text-xl lg:text-2xl font-light text-slate-300 tracking-wide px-4"
          >
            {LOKA_INFO.subhead}
          </motion.p>
        </div>

        {/* Mission & Vision: Stack on mobile, side-by-side on md+ */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8">
          {[
            { icon: <Compass size={22} />, color: 'text-[#22D3EE]', label: 'Mission', text: LOKA_INFO.mission },
            { icon: <Target   size={22} />, color: 'text-[#2563EB]', label: 'Vision',  text: LOKA_INFO.vision  }
          ].map((card) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              onMouseEnter={() => playSfx('hover')}
              className="p-6 sm:p-8 rounded-3xl bg-[#0F172A]/80 border border-white/10 backdrop-blur-2xl hover:border-[#22D3EE]/40 transition-colors shadow-2xl cursor-hover"
            >
              <div className={`flex items-center gap-3 ${card.color} mb-4`}>
                {card.icon}
                <h3 className="text-lg sm:text-xl font-bold text-white">{card.label}</h3>
              </div>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light">"{card.text}"</p>
            </motion.div>
          ))}
        </div>

        {/* Flagship Product */}
        <motion.div
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="p-6 sm:p-10 lg:p-12 rounded-3xl bg-gradient-to-br from-[#0F172A] via-[#0B1120] to-[#070B14] border border-[#22D3EE]/30 shadow-[0_0_50px_rgba(34,211,238,0.12)] space-y-6 sm:space-y-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 sm:pb-8 border-b border-white/10">
            <div>
              <span className="text-xs font-mono text-[#22D3EE] tracking-widest uppercase">FLAGSHIP AI PRODUCT</span>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mt-1">{LOKA_INFO.flagship.name}</h3>
              <p className="text-slate-400 text-xs sm:text-sm font-mono mt-1">Founder: {LOKA_INFO.founder}</p>
            </div>
            <span className="self-start sm:self-center inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-amber-500/10 text-amber-400 font-mono text-xs font-bold border border-amber-500/30 animate-pulse whitespace-nowrap">
              <Rocket size={14} /> Active Development
            </span>
          </div>

          <p className="text-slate-300 text-sm sm:text-base lg:text-lg font-light leading-relaxed">
            {LOKA_INFO.flagship.description}
          </p>

          {/* Stats: 1 col mobile → 3 col desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {[
              { icon: <Users size={20} className="text-[#22D3EE]" />, value: LOKA_INFO.flagship.target, label: 'Target Student Base' },
              { icon: <CreditCard size={20} className="text-emerald-400" />, value: LOKA_INFO.flagship.pricing, label: 'Accessible Subscription' },
              { icon: <Cpu size={20} className="text-purple-400" />, value: null, label: 'Technology Stack', tech: LOKA_INFO.flagship.techStack },
            ].map((stat) => (
              <div key={stat.label} className="p-5 sm:p-6 rounded-2xl bg-slate-900/80 border border-slate-800 text-center space-y-2">
                <div className="flex justify-center">{stat.icon}</div>
                {stat.value && <div className="text-2xl sm:text-3xl font-extrabold text-white">{stat.value}</div>}
                {stat.tech && (
                  <div className="flex flex-wrap justify-center gap-1.5 pt-1">
                    {stat.tech.map(t => (
                      <span key={t} className="px-2 py-0.5 rounded bg-slate-800 text-[10px] font-mono text-slate-300">{t}</span>
                    ))}
                  </div>
                )}
                <div className="text-xs font-mono text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default LokaSection;
