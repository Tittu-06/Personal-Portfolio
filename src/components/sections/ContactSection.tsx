import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Mail, Linkedin, Instagram, Twitter, Youtube, ArrowUpRight } from 'lucide-react';
import { SOCIAL_LINKS } from '../../constants/portfolioData';
import { useAudio } from '../../context/AudioContext';

const ICON_MAP: Record<string, React.ReactNode> = {
  Linkedin:  <Linkedin  size={18} />,
  Instagram: <Instagram size={18} />,
  Twitter:   <Twitter   size={18} />,
  Youtube:   <Youtube   size={18} />,
  Briefcase: <Briefcase size={18} />,
  Mail:      <Mail      size={18} />
};

export const ContactSection: React.FC = () => {
  const { playSfx } = useAudio();

  return (
    <section id="contact" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto z-10 text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="p-8 sm:p-12 lg:p-16 rounded-3xl bg-[#0F172A]/60 border border-white/10 backdrop-blur-2xl shadow-2xl space-y-6 sm:space-y-8"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#22D3EE]/10 border border-[#22D3EE]/30 text-[#22D3EE] font-mono text-xs tracking-wider uppercase">
          <Mail size={14} /> Get In Touch
        </div>

        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
          Let's Build Something Real.
        </h2>

        <p className="max-w-2xl mx-auto text-slate-300 text-sm sm:text-base lg:text-lg font-light leading-relaxed px-2">
          Whether you're looking for a modern website, AI-powered solution, startup collaboration or creative partnership, I'd love to hear from you.
        </p>

        {/* CTA Buttons: Stack on mobile */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-2">
          <a
            href="https://www.fiverr.com/s/2KXQmgV"
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => playSfx('hover')}
            onClick={() => playSfx('click')}
            className="magnetic-btn w-full sm:w-auto min-h-[48px] flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[#2563EB] to-[#22D3EE] text-white font-bold text-sm shadow-[0_0_30px_rgba(34,211,238,0.4)] hover:shadow-[0_0_50px_rgba(34,211,238,0.7)] hover:scale-105 transition-all cursor-hover"
          >
            <Briefcase size={18} /> Hire Me on Fiverr <ArrowUpRight size={16} />
          </a>

          <a
            href="mailto:viteshkacha@gmail.com"
            onMouseEnter={() => playSfx('hover')}
            onClick={() => playSfx('click')}
            className="magnetic-btn w-full sm:w-auto min-h-[48px] flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-2xl bg-slate-900 border border-slate-700 text-slate-100 font-semibold text-sm hover:border-[#22D3EE] hover:text-[#22D3EE] hover:scale-105 transition-all cursor-hover"
          >
            <Mail size={18} /> Email Me <ArrowUpRight size={16} />
          </a>
        </div>

        {/* Social Links */}
        <div className="pt-8 sm:pt-10 border-t border-white/10">
          <p className="text-xs font-mono text-slate-400 mb-5 uppercase tracking-widest">
            Connect Across Social Platforms
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3">
            {SOCIAL_LINKS.map((link) => (
              <motion.a
                key={link.platform}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => playSfx('hover')}
                onClick={() => playSfx('click')}
                whileHover={{ scale: 1.1, y: -2 }}
                className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-[#22D3EE] hover:border-[#22D3EE]/40 transition-all text-xs font-medium cursor-hover min-h-[40px]"
              >
                {ICON_MAP[link.iconName]}
                <span className="hidden sm:inline">{link.platform}</span>
              </motion.a>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default ContactSection;
