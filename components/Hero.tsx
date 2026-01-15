
import React, { useRef, useState, useEffect } from 'react';
import { Activity, Radio, Terminal, Box } from 'lucide-react';

export const Hero: React.FC = () => {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setMouse({ x, y });
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <section className="min-h-screen flex flex-col justify-center px-6 md:px-12 relative overflow-hidden perspective-[1000px]">
        {/* Title Stack */}
        <div className="relative z-10 flex flex-col">
            <div className="flex items-center gap-4 mb-4">
                <span className="font-mono text-[10px] uppercase font-bold text-tech-signal tracking-[0.5em] flex items-center gap-2">
                   <Radio size={12} className="animate-pulse" /> Signal_Broadcasting
                </span>
                <div className="h-[1px] w-24 bg-tech-signal/30"></div>
            </div>

            <h1 
                className="text-[18vw] md:text-[22vw] font-display font-black leading-[0.8] tracking-tighter uppercase transition-transform duration-300 ease-out preserve-3d"
                style={{ transform: `rotateY(${mouse.x * 10}deg) rotateX(${mouse.y * -10}deg)` }}
            >
                <div className="relative">
                    <span className="block text-tech-ghost">AARON</span>
                    {/* Ghost Layers for Depth */}
                    <span className="absolute inset-0 text-tech-signal/20 stroke-tech translate-z-10" style={{ transform: `translate(${mouse.x * -10}px, ${mouse.y * -10}px) translateZ(20px)` }}>AARON</span>
                    <span className="absolute inset-0 text-tech-cyan/10 stroke-tech translate-z-20" style={{ transform: `translate(${mouse.x * -20}px, ${mouse.y * -20}px) translateZ(40px)` }}>AARON</span>
                </div>
                <div className="flex justify-between items-baseline">
                    <span className="text-transparent stroke-tech opacity-40">ENGINE</span>
                    <span className="text-[2vw] font-mono font-normal tracking-normal text-tech-signal opacity-80">v4.0.0_BETA</span>
                </div>
            </h1>
        </div>

        {/* Technical Data Sidebar */}
        <div className="absolute right-12 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-12 text-right font-mono uppercase">
            <div className="space-y-2">
                <span className="text-[10px] text-tech-signal">Status_Report</span>
                <div className="flex items-center gap-4 justify-end">
                    <span className="text-2xl font-bold">OPTIMIZED</span>
                    <Activity size={24} className="text-tech-signal" />
                </div>
            </div>
            <div className="space-y-2">
                <span className="text-[10px] text-tech-signal">Active_Thread</span>
                <div className="flex items-center gap-4 justify-end">
                    <span className="text-2xl font-bold">FRONTEND</span>
                    <Terminal size={24} className="text-tech-cyan" />
                </div>
            </div>
            <div className="space-y-2">
                <span className="text-[10px] text-tech-signal">Object_ID</span>
                <div className="flex items-center gap-4 justify-end">
                    <span className="text-2xl font-bold">STRUCT_04</span>
                    <Box size={24} />
                </div>
            </div>
        </div>

        {/* Bottom Metadata */}
        <div className="absolute bottom-12 left-12 right-12 flex flex-col md:flex-row justify-between items-end gap-8 border-t border-tech-ghost/10 pt-8">
            <p className="max-w-md font-sans text-sm font-light leading-relaxed text-tech-ghost/60">
                <span className="text-tech-signal font-bold">// MISSION:</span> Deconstructing digital interfaces through the lens of structural engineering and high-contrast motion physics. AARON is an architect of logic.
            </p>
            <div className="flex gap-4">
                <button className="px-8 py-4 bg-tech-signal text-tech-obsidian font-display font-bold uppercase text-xs hover:bg-tech-cyan transition-colors shadow-neon">
                    Initiate Audit
                </button>
                <button className="px-8 py-4 border border-tech-ghost/20 text-tech-ghost font-display font-bold uppercase text-xs hover:bg-tech-ghost hover:text-tech-obsidian transition-all">
                    View Ledger
                </button>
            </div>
        </div>
    </section>
  );
};
