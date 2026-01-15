
import React, { useState, useEffect } from 'react';
import { Settings, Command, Menu, X, Terminal, Hexagon } from 'lucide-react';

export const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav className={`fixed top-6 left-1/2 -translate-x-1/2 z-[100] transition-all duration-500 w-[90vw] max-w-6xl ${isScrolled ? 'top-4' : 'top-8'}`}>
          <div className="flex items-center justify-between px-6 py-4 bg-tech-obsidian/80 backdrop-blur-xl border border-tech-ghost/10 shadow-2xl">
              
              {/* Branding */}
              <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-tech-signal flex items-center justify-center text-tech-obsidian group cursor-pointer hover:rotate-180 transition-transform duration-700">
                      <Hexagon size={24} />
                  </div>
                  <div className="flex flex-col">
                      <span className="font-display font-bold text-lg uppercase tracking-tighter leading-none">AARON.ISO</span>
                      <span className="font-mono text-[9px] text-tech-signal font-bold uppercase">ARCHITECT_v4</span>
                  </div>
              </div>

              {/* Desktop Nav */}
              <div className="hidden md:flex items-center gap-12 font-mono text-[11px] font-bold uppercase tracking-widest">
                  <a href="#landmarks" className="hover:text-tech-signal transition-colors flex items-center gap-2">
                      <span className="opacity-30">01</span> Projects
                  </a>
                  <a href="#heritage" className="hover:text-tech-signal transition-colors flex items-center gap-2">
                      <span className="opacity-30">02</span> Evolution
                  </a>
                  <a href="#experiences" className="hover:text-tech-signal transition-colors flex items-center gap-2">
                      <span className="opacity-30">03</span> Logic
                  </a>
                  <a href="#contact" className="hover:text-tech-signal transition-colors flex items-center gap-2">
                      <span className="opacity-30">04</span> Connect
                  </a>
              </div>

              {/* Utilities */}
              <div className="flex items-center gap-4">
                  <button className="hidden sm:flex items-center gap-2 px-4 py-2 border border-tech-ghost/10 hover:border-tech-signal transition-colors group">
                      <Terminal size={14} className="text-tech-signal" />
                      <span className="font-mono text-[10px] uppercase font-bold">Terminal</span>
                  </button>
                  <button 
                    onClick={() => setIsOpen(!isOpen)}
                    className="w-10 h-10 bg-tech-ghost text-tech-obsidian flex items-center justify-center hover:bg-tech-signal transition-colors"
                  >
                    {isOpen ? <X size={20} /> : <Menu size={20} />}
                  </button>
              </div>
          </div>
      </nav>

      {/* Fullscreen Overlay Menu */}
      <div className={`fixed inset-0 z-[90] bg-tech-obsidian transition-all duration-1000 ease-[cubic-bezier(0.87,0,0.13,1)] ${isOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}>
          <div className="absolute inset-0 cad-grid opacity-10"></div>
          <div className="h-full flex flex-col md:flex-row p-12 md:p-24 relative z-10">
              <div className="flex-grow flex flex-col justify-center gap-4">
                  <span className="font-mono text-xs text-tech-signal mb-8 tracking-[0.5em] uppercase">// NAVIGATION_MATRIX</span>
                  {['Projects', 'Evolution', 'Logic', 'Connect'].map((item, i) => (
                      <a 
                        key={item} 
                        href={`#${item.toLowerCase()}`}
                        onClick={() => setIsOpen(false)}
                        className="font-display font-black text-6xl md:text-[10vw] uppercase leading-none hover:text-tech-signal transition-all hover:translate-x-12 inline-block group"
                        style={{ transitionDelay: `${i * 100}ms` }}
                      >
                          <span className="text-transparent stroke-tech group-hover:stroke-none transition-all mr-4">{i + 1}.</span>
                          {item}
                      </a>
                  ))}
              </div>
              
              <div className="w-full md:w-[30vw] flex flex-col justify-end mt-12 md:mt-0 gap-12 border-l border-tech-ghost/10 md:pl-12">
                  <div className="space-y-4">
                      <span className="font-mono text-xs opacity-40 uppercase tracking-widest">Global_Status</span>
                      <div className="p-6 bg-tech-slate border border-tech-ghost/10">
                          <p className="font-mono text-[10px] leading-relaxed uppercase">
                              <span className="text-tech-signal">SYS_LOAD:</span> NORMAL<br/>
                              <span className="text-tech-signal">UPTIME:</span> 99.98%<br/>
                              <span className="text-tech-signal">LOCATION:</span> DISTRIBUTED_NODE<br/>
                              <span className="text-tech-signal">USER_AUTH:</span> GUEST_ACCESS
                          </p>
                      </div>
                  </div>
                  <div className="flex gap-4">
                      <a href="#" className="font-mono text-[10px] uppercase font-bold hover:text-tech-signal transition-colors underline underline-offset-4">GitHub</a>
                      <a href="#" className="font-mono text-[10px] uppercase font-bold hover:text-tech-signal transition-colors underline underline-offset-4">LinkedIn</a>
                      <a href="#" className="font-mono text-[10px] uppercase font-bold hover:text-tech-signal transition-colors underline underline-offset-4">Twitter</a>
                  </div>
              </div>
          </div>
      </div>
    </>
  );
};
