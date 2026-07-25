import React from 'react';
import { SOCIAL_LINKS, NAV_ITEMS } from '../../constants/portfolioData';
import { useAudio } from '../../context/AudioContext';

export const Footer: React.FC = () => {
  const { playSfx } = useAudio();
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id: string) => {
    playSfx('click');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative pt-16 sm:pt-20 pb-10 sm:pb-12 px-4 sm:px-6 lg:px-8 bg-[#05080F] border-t border-white/10 z-10 overflow-hidden">
      {/* Subtle grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Main Footer Grid: stack on mobile, 3-col on md+ */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-12 pb-10 sm:pb-16 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-3 sm:space-y-4">
            <h3 className="text-xl sm:text-2xl font-black text-white tracking-widest uppercase">
              VITESH KACHAPURAM
            </h3>
            <p className="text-xs font-mono text-[#22D3EE] tracking-wider uppercase">
              Founder • Loka | Full Stack Developer | AI Builder | Content Creator
            </p>
            <p className="text-slate-400 text-xs sm:text-sm font-light max-w-sm leading-relaxed">
              Building software with passion, precision, and authentic product thinking. Age is just a variable. Shipping is the constant.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-mono text-slate-200 uppercase tracking-widest font-bold">Quick Links</h4>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-x-4 gap-y-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => scrollToSection(item.id)}
                    onMouseEnter={() => playSfx('hover')}
                    className="text-xs font-medium text-slate-400 hover:text-[#22D3EE] transition-colors cursor-hover py-0.5"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-mono text-slate-200 uppercase tracking-widest font-bold">Social Links</h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.platform}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => playSfx('hover')}
                    onClick={() => playSfx('click')}
                    className="text-xs font-medium text-slate-400 hover:text-[#22D3EE] transition-colors cursor-hover"
                  >
                    {link.platform}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-xs font-mono text-slate-400 text-center sm:text-left">
          <p>© 2026–{currentYear} Vitesh Kachapuram. All Rights Reserved.</p>
          <p className="flex items-center gap-1 flex-wrap justify-center">
            Built with
            <span className="text-[#22D3EE] mx-1">React</span> •
            <span className="text-[#2563EB] mx-1">Three.js</span> •
            TypeScript • GSAP • AI
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
