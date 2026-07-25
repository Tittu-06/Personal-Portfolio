import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, MapPin, Building2, User, Sparkles, CheckCircle2 } from 'lucide-react';
import { PERSONAL_INFO } from '../../constants/portfolioData';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-16 items-start">

        {/* ─── Left Column: SYSTEM_INFO.DAT Glass Panel ─── */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 w-full"
        >
          <div className="glass-panel p-5 sm:p-7 rounded-3xl border border-white/10 space-y-5 relative overflow-hidden group hover:border-[#22D3EE]/40 transition-colors">

            {/* Terminal Header Bar */}
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2 text-xs font-mono text-[#22D3EE]">
                <Terminal size={14} />
                <span>{PERSONAL_INFO.systemInfo.filename}</span>
              </div>
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
              </div>
            </div>

            {/* ── Profile Picture - Properly Cropped & Fitted ── */}
            <div className="relative w-full overflow-hidden rounded-2xl border border-slate-700/50 group-hover:border-[#22D3EE]/30 transition-colors"
              style={{ aspectRatio: '4/3' }}
            >
              <img
                src="/assets/hero-image.png"
                alt="Vitesh Kachapuram"
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
              {/* Bottom fade */}
              <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-[#0F172A] to-transparent" />
              {/* Name Overlay */}
              <div className="absolute bottom-3 left-3 right-3">
                <p className="text-white font-bold text-sm sm:text-base leading-tight drop-shadow-lg">Vitesh Kachapuram</p>
                <p className="text-[#22D3EE] text-xs font-mono drop-shadow-lg">Founder & CEO — Loka</p>
              </div>
            </div>

            {/* Telemetry Data Grid */}
            <div className="space-y-2.5 font-mono text-xs text-slate-300">
              {[
                { icon: <User size={13} />, label: 'Name', value: PERSONAL_INFO.systemInfo.name, valueClass: 'text-slate-100 font-semibold' },
                { icon: <Sparkles size={13} />, label: 'Role', value: PERSONAL_INFO.systemInfo.role, valueClass: 'text-[#22D3EE] font-semibold' },
                { icon: <Building2 size={13} />, label: 'Company', value: PERSONAL_INFO.systemInfo.company, valueClass: 'text-slate-100' },
                { icon: <MapPin size={13} />, label: 'Location', value: PERSONAL_INFO.systemInfo.location, valueClass: 'text-slate-300' },
                { icon: null, label: 'Focus', value: PERSONAL_INFO.systemInfo.focus, valueClass: 'text-slate-300' },
              ].map((row) => (
                <div key={row.label} className="flex items-start justify-between py-1.5 border-b border-white/5 gap-2">
                  <span className="text-slate-500 flex items-center gap-1.5 shrink-0">
                    {row.icon}
                    {row.label}:
                  </span>
                  <span className={`${row.valueClass} text-right leading-snug`}>{row.value}</span>
                </div>
              ))}

              {/* Status Badge */}
              <div className="flex items-center justify-between pt-1">
                <span className="text-slate-500">Status:</span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/30 text-[11px]">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  {PERSONAL_INFO.systemInfo.status}
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ─── Right Column: About Content ─── */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 space-y-5 sm:space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2563EB]/10 border border-[#2563EB]/30 text-[#22D3EE] font-mono text-xs tracking-wider uppercase">
            <CheckCircle2 size={14} /> Authentic Identity
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-white tracking-tight leading-tight">
            {PERSONAL_INFO.aboutHeadline}
          </h2>

          <div className="space-y-4 text-slate-300 text-sm sm:text-base lg:text-lg leading-relaxed font-light">
            {PERSONAL_INFO.aboutParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <blockquote className="text-sm sm:text-base font-mono text-[#22D3EE] font-semibold border-l-2 border-[#22D3EE] pl-4 py-1">
            "{PERSONAL_INFO.quote}"
          </blockquote>

          {/* Stat Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-4">
            {PERSONAL_INFO.stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="p-3 sm:p-4 rounded-2xl bg-slate-900/60 border border-white/5 hover:border-[#22D3EE]/30 transition-all text-center space-y-1"
              >
                <div className="text-base sm:text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] to-[#22D3EE] leading-tight">
                  {stat.count}
                </div>
                <div className="text-[10px] sm:text-xs font-mono text-slate-400 leading-snug">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default AboutSection;
