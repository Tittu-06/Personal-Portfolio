import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Server, Database, Code2, Sparkles, Palette } from 'lucide-react';
import { SKILL_CATEGORIES } from '../../constants/portfolioData';
import { useAudio } from '../../context/AudioContext';

const ICON_MAP: Record<string, React.ReactNode> = {
  Layout:   <Layout   size={20} className="text-[#22D3EE]" />,
  Server:   <Server   size={20} className="text-[#2563EB]" />,
  Database: <Database size={20} className="text-emerald-400" />,
  Code2:    <Code2    size={20} className="text-purple-400" />,
  Sparkles: <Sparkles size={20} className="text-amber-400" />,
  Palette:  <Palette  size={20} className="text-pink-400" />
};

export const SkillsSection: React.FC = () => {
  const { playSfx } = useAudio();

  return (
    <section id="skills" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      {/* Header */}
      <div className="text-center space-y-3 sm:space-y-4 mb-12 sm:mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#22D3EE]/10 border border-[#22D3EE]/30 text-[#22D3EE] font-mono text-xs tracking-wider uppercase"
        >
          <Sparkles size={14} /> Technology Ecosystem
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
          className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight"
        >
          Skills & Core Competencies
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
          className="max-w-xl mx-auto text-slate-400 text-sm sm:text-base lg:text-lg font-light px-2"
        >
          Modern full-stack, AI, and creative expertise.
        </motion.p>
      </div>

      {/* Responsive Skills Grid: 1 col mobile → 2 col tablet → 3 col desktop → 3 col TV */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">
        {SKILL_CATEGORIES.map((category, idx) => (
          <motion.div
            key={category.category}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -6 }}
            onMouseEnter={() => playSfx('hover')}
            className="group relative p-5 sm:p-7 rounded-3xl bg-[#0F172A]/70 border border-white/10 backdrop-blur-xl hover:border-[#22D3EE]/40 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] transition-all cursor-hover"
          >
            {/* Card Top */}
            <div className="flex items-center justify-between mb-5">
              <div className="p-3 rounded-2xl bg-slate-800/80 border border-slate-700/60 group-hover:scale-110 transition-transform">
                {ICON_MAP[category.icon]}
              </div>
              <span className="font-mono text-[10px] text-slate-500 tracking-widest uppercase">
                CAT_0{idx + 1}
              </span>
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-white mb-4 group-hover:text-[#22D3EE] transition-colors">
              {category.category}
            </h3>

            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span key={skill} className="px-2.5 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800 text-[11px] sm:text-xs font-mono text-slate-300 group-hover:border-[#22D3EE]/25 transition-colors">
                  {skill}
                </span>
              ))}
            </div>

            {/* Shimmer */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default SkillsSection;
