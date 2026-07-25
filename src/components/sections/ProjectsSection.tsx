import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, QrCode, Mic, Type, Brain, Sparkles, Layers } from 'lucide-react';
import { PROJECTS } from '../../constants/portfolioData';
import { useAudio } from '../../context/AudioContext';

const ICON_MAP: Record<string, React.ReactNode> = {
  QrCode: <QrCode size={24} className="text-[#22D3EE]" />,
  Mic:    <Mic    size={24} className="text-[#2563EB]" />,
  Type:   <Type   size={24} className="text-purple-400" />,
  Brain:  <Brain  size={24} className="text-amber-400" />
};

export const ProjectsSection: React.FC = () => {
  const { playSfx } = useAudio();

  return (
    <section id="projects" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      {/* Header */}
      <div className="text-center space-y-3 sm:space-y-4 mb-12 sm:mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2563EB]/10 border border-[#2563EB]/30 text-[#22D3EE] font-mono text-xs tracking-wider uppercase"
        >
          <Layers size={14} /> Product Portfolio
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
          className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight"
        >
          Projects Built with Passion.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
          className="max-w-xl mx-auto text-slate-400 text-sm sm:text-base lg:text-lg font-light px-2"
        >
          Real Products. Real Users. Built from scratch.
        </motion.p>
      </div>

      {/* Grid: 1 col mobile → 2 col desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8">
        {PROJECTS.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.12, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -6, scale: 1.01 }}
            onMouseEnter={() => playSfx('hover')}
            className="group relative flex flex-col justify-between p-6 sm:p-8 rounded-3xl bg-[#0F172A]/70 border border-white/10 backdrop-blur-xl hover:border-[#22D3EE]/50 hover:shadow-[0_0_40px_rgba(34,211,238,0.2)] transition-all cursor-hover"
          >
            <div className="space-y-4 sm:space-y-5">
              {/* Icon + Status */}
              <div className="flex items-center justify-between">
                <div className="p-3 sm:p-3.5 rounded-2xl bg-slate-900 border border-slate-800 group-hover:scale-110 transition-transform">
                  {ICON_MAP[project.iconName]}
                </div>

                {project.status === 'Live' ? (
                  <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 font-mono text-xs font-semibold border border-emerald-500/30">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" /> Live
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 font-mono text-xs font-bold border border-amber-500/30 shadow-[0_0_12px_rgba(245,158,11,0.3)] animate-pulse">
                    <Sparkles size={11} /> Coming Soon
                  </span>
                )}
              </div>

              {/* Content */}
              <div className="space-y-1.5">
                <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-[#22D3EE] transition-colors">
                  {project.name}
                </h3>
                <p className="text-xs sm:text-sm font-mono text-[#22D3EE]">{project.headline}</p>
                <p className="text-slate-300 text-xs sm:text-sm font-light leading-relaxed">{project.description}</p>
              </div>

              {/* Tech Pills */}
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {project.techStack.map((tech) => (
                  <span key={tech} className="px-2 sm:px-2.5 py-1 rounded-lg bg-slate-900/90 border border-slate-800 text-[10px] sm:text-[11px] font-mono text-slate-400">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Footer */}
            <div className="pt-5 sm:pt-7 border-t border-white/5 mt-5 sm:mt-6">
              {project.status === 'Live' && project.liveDemoUrl ? (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSfx('click')}
                  className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#22D3EE] text-white text-xs font-bold shadow-[0_0_20px_rgba(34,211,238,0.3)] hover:scale-105 transition-all min-h-[40px]"
                >
                  <ExternalLink size={14} /> Live Demo
                </a>
              ) : (
                <span className="text-xs font-mono text-slate-500 italic">Flagship Product in Development</span>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
