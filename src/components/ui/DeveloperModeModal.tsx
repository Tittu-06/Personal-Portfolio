import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, X, Cpu, ShieldCheck, Zap, Code } from 'lucide-react';
import { useDevMode } from '../../context/DevModeContext';
import { useAudio } from '../../context/AudioContext';

export const DeveloperModeModal: React.FC = () => {
  const { isDevModeOpen, closeDevMode } = useDevMode();
  const { playSfx } = useAudio();

  return (
    <AnimatePresence>
      {isDevModeOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-2xl">
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="w-full max-w-3xl rounded-2xl bg-[#090D16] border border-[#22D3EE]/40 shadow-[0_0_50px_rgba(34,211,238,0.2)] overflow-hidden font-mono text-xs text-slate-200"
          >
            {/* Terminal Topbar */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#0B1120] border-b border-slate-800">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80 cursor-pointer" onClick={closeDevMode} />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <span className="ml-2 text-slate-400 text-xs flex items-center gap-1.5">
                  <Terminal size={14} className="text-[#22D3EE]" /> dev@viteshkachapuram:~ (developer_mode)
                </span>
              </div>

              <button
                onClick={() => {
                  playSfx('click');
                  closeDevMode();
                }}
                className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
                aria-label="Close Developer Mode"
              >
                <X size={16} />
              </button>
            </div>

            {/* Terminal Body */}
            <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
              {/* System Header */}
              <div className="space-y-2 text-[#22D3EE]">
                <p className="font-bold text-sm">SYSTEM DIAGNOSTICS & TELEMETRY [AUTHENTICATED]</p>
                <p className="text-slate-400">-----------------------------------------------------------</p>
              </div>

              {/* Grid Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1.5">
                  <div className="flex items-center gap-2 text-[#22D3EE] font-semibold">
                    <Code size={14} /> Technology Stack
                  </div>
                  <p className="text-slate-300">React 18 • TypeScript • Vite • Three.js / R3F • GSAP • Lenis • Tailwind CSS</p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1.5">
                  <div className="flex items-center gap-2 text-green-400 font-semibold">
                    <ShieldCheck size={14} /> Build Version
                  </div>
                  <p className="text-slate-300">v2026.4.1-STABLE (Production Ready)</p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1.5">
                  <div className="flex items-center gap-2 text-yellow-400 font-semibold">
                    <Zap size={14} /> Portfolio Status
                  </div>
                  <p className="text-slate-300">OPERATIONAL • WebGL Hardware Acceleration Enabled • 60 FPS</p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1.5">
                  <div className="flex items-center gap-2 text-purple-400 font-semibold">
                    <Cpu size={14} /> Active Startup
                  </div>
                  <p className="text-slate-300">LOKA Inc. — Founder & CEO: Vitesh Kachapuram</p>
                </div>
              </div>

              {/* Active Projects Status */}
              <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800 space-y-2">
                <p className="text-slate-300 font-semibold">Deployed Demos & Services:</p>
                <ul className="space-y-1 text-slate-400 pl-4 list-disc">
                  <li><span className="text-white">QRify:</span> Customisable QR Generator (<span className="text-[#22D3EE]">https://qrifybyvitesh.netlify.app</span>)</li>
                  <li><span className="text-white">Lovi:</span> AI Voice Assistant (<span className="text-[#22D3EE]">https://lovi-voice-assistant.netlify.app</span>)</li>
                  <li><span className="text-white">TypeMatch:</span> Typography Discovery (<span className="text-[#22D3EE]">https://TypeMatch.netlify.app</span>)</li>
                  <li><span className="text-white">Mentra AI:</span> Flagship AI Education Platform (<span className="text-amber-400">In Active Development</span>)</li>
                </ul>
              </div>

              {/* Developer Appreciation Note */}
              <div className="p-4 rounded-xl bg-[#22D3EE]/10 border border-[#22D3EE]/30 text-slate-200 space-y-2">
                <p className="font-bold text-[#22D3EE] flex items-center gap-2">
                  <Terminal size={14} /> Message to Curious Engineers & Reviewers:
                </p>
                <p className="leading-relaxed">
                  "Thank you for taking the time to inspect the underlying mechanics of this portfolio! I built this experience to showcase clean architecture, modern motion design, and high-performance WebGL integration. Let's build something extraordinary together."
                </p>
              </div>

              {/* Exit Button */}
              <div className="flex justify-end pt-2">
                <button
                  onClick={() => {
                    playSfx('click');
                    closeDevMode();
                  }}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#22D3EE] text-white font-semibold shadow-[0_0_20px_rgba(34,211,238,0.4)] hover:brightness-110 transition-all cursor-hover"
                >
                  Exit Developer Mode
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
