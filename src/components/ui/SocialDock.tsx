import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Instagram, Twitter, Youtube, Briefcase, Mail } from 'lucide-react';
import { SOCIAL_LINKS } from '../../constants/portfolioData';
import { useAudio } from '../../context/AudioContext';

const ICON_MAP: Record<string, React.ReactNode> = {
  Linkedin: <Linkedin size={18} />,
  Instagram: <Instagram size={18} />,
  Twitter: <Twitter size={18} />,
  Youtube: <Youtube size={18} />,
  Briefcase: <Briefcase size={18} />,
  Mail: <Mail size={18} />
};

export const SocialDock: React.FC = () => {
  const { playSfx } = useAudio();

  return (
    <motion.aside
      className="fixed left-6 bottom-8 z-40 hidden md:flex flex-col items-center gap-3"
      initial={{ x: -80, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="flex flex-col items-center gap-3 p-2.5 rounded-2xl bg-[#0F172A]/70 border border-white/10 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
        {SOCIAL_LINKS.map((link) => (
          <div key={link.platform} className="relative group">
            <motion.a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => playSfx('hover')}
              onClick={() => playSfx('click')}
              whileHover={{ scale: 1.25, rotate: 6, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center justify-center w-10 h-10 rounded-xl bg-slate-800/60 border border-white/5 text-slate-300 hover:text-[#22D3EE] hover:bg-[#22D3EE]/10 hover:border-[#22D3EE]/40 transition-colors shadow-sm cursor-hover"
              aria-label={`Visit Vitesh's ${link.platform}`}
            >
              {ICON_MAP[link.iconName] || <Mail size={18} />}
            </motion.a>

            {/* Floating Tooltip */}
            <div className="absolute left-full top-1/2 -translate-y-1/2 ml-3 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-[11px] font-mono text-slate-200 opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-200 whitespace-nowrap shadow-xl z-50">
              {link.platform}
              <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-slate-900" />
            </div>
          </div>
        ))}
      </div>
      
      {/* Decorative vertical glowing line */}
      <div className="w-[1px] h-12 bg-gradient-to-b from-[#22D3EE]/60 to-transparent" />
    </motion.aside>
  );
};

export default SocialDock;
