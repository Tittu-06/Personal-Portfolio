import React from 'react';
import { motion } from 'framer-motion';
import { Clock, CheckCircle2 } from 'lucide-react';
import { TIMELINE_MILESTONES } from '../../constants/portfolioData';
import { useAudio } from '../../context/AudioContext';

export const TimelineSection: React.FC = () => {
  const { playSfx } = useAudio();

  return (
    <section id="timeline" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto z-10">
      {/* Header */}
      <div className="text-center space-y-3 sm:space-y-4 mb-16 sm:mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#22D3EE]/10 border border-[#22D3EE]/30 text-[#22D3EE] font-mono text-xs tracking-wider uppercase"
        >
          <Clock size={14} /> Chronological Journey
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
          className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight"
        >
          Journey & Milestones
        </motion.h2>
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Vertical connector line — left on mobile, center on md+ */}
        <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#2563EB] via-[#22D3EE] to-slate-800 md:-translate-x-1/2" />

        <div className="space-y-8 sm:space-y-12">
          {TIMELINE_MILESTONES.map((item, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                onMouseEnter={() => playSfx('hover')}
                className={`relative flex items-start md:items-center ${
                  isEven ? 'md:flex-row-reverse' : 'md:flex-row'
                } flex-row`}
              >
                {/* Content Box */}
                <div className={`w-full md:w-[calc(50%-2rem)] pl-14 md:pl-0 ${
                  isEven ? 'md:pr-0 md:pl-8' : 'md:pr-8'
                }`}>
                  <div
                    className={`p-4 sm:p-6 rounded-2xl bg-[#0F172A]/80 border ${
                      item.active
                        ? 'border-[#22D3EE] shadow-[0_0_25px_rgba(34,211,238,0.2)]'
                        : 'border-white/10'
                    } backdrop-blur-xl hover:border-[#22D3EE]/40 transition-all cursor-hover`}
                  >
                    <div className="flex items-center justify-between mb-1.5 gap-2">
                      <span className="font-mono text-xs sm:text-sm font-bold text-[#22D3EE]">{item.year}</span>
                      {item.active && (
                        <span className="px-2 py-0.5 rounded-full bg-[#22D3EE]/20 text-[#22D3EE] text-[10px] font-mono font-bold whitespace-nowrap">
                          MILESTONE
                        </span>
                      )}
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-white mb-1">{item.title}</h3>
                    {item.description && (
                      <p className="text-slate-400 text-xs sm:text-sm font-light">{item.description}</p>
                    )}
                  </div>
                </div>

                {/* Node Dot — fixed on left on mobile, centered on desktop */}
                <div className="absolute left-5 md:left-1/2 md:-translate-x-1/2 flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#070B14] border-2 border-[#22D3EE] shadow-[0_0_12px_#22D3EE] z-10 shrink-0">
                  <CheckCircle2 size={12} className="text-[#22D3EE]" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
