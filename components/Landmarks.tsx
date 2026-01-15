
import React, { useRef, useState, useEffect } from 'react';
import { ExternalLink, Github, Layers } from 'lucide-react';

const Plate: React.FC<{
    id: string;
    title: string;
    desc: string;
    img: string;
    index: number;
    scrollY: number;
}> = ({ id, title, desc, img, index, scrollY }) => {
    const plateRef = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            setIsVisible(entry.isIntersecting);
        }, { threshold: 0.1 });
        if (plateRef.current) observer.observe(plateRef.current);
        return () => observer.disconnect();
    }, []);

    const offset = Math.max(0, scrollY - (index * 400));
    const factor = index % 2 === 0 ? 1 : -1;

    return (
        <div 
            ref={plateRef}
            className="sticky top-24 w-full h-[70vh] mb-[20vh] transition-all duration-1000 ease-out"
            style={{ 
                transform: `scale(${1 - (index * 0.05)}) translateY(${isVisible ? 0 : 100}px)`,
                opacity: isVisible ? 1 : 0
            }}
        >
            <div className="absolute inset-0 bg-tech-slate border border-tech-ghost/10 shadow-2xl flex flex-col md:flex-row overflow-hidden group">
                {/* Visual Half */}
                <div className="w-full md:w-1/2 relative h-1/2 md:h-full overflow-hidden border-b md:border-b-0 md:border-r border-tech-ghost/10">
                    <img src={img} alt={title} className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-tech-obsidian to-transparent opacity-60"></div>
                    <div className="absolute top-4 left-4 bg-tech-signal text-tech-obsidian px-2 py-1 font-mono text-[10px] font-bold">FILE_SYS_{id}</div>
                </div>

                {/* Content Half */}
                <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-between bg-tech-obsidian/50 backdrop-blur-md">
                    <div>
                        <div className="flex items-center gap-4 mb-8">
                            <span className="font-mono text-xs text-tech-signal">0{index + 1} // Archive</span>
                            <div className="flex-grow h-[1px] bg-tech-ghost/10"></div>
                        </div>
                        <h3 className="font-display font-black text-4xl md:text-6xl uppercase leading-none mb-6 group-hover:text-tech-signal transition-colors">{title}</h3>
                        <p className="font-sans text-lg font-light text-tech-ghost/60 leading-relaxed max-w-md">
                            {desc}
                        </p>
                    </div>

                    <div className="flex gap-4">
                        <a href="#" className="flex-1 flex items-center justify-center gap-2 py-4 bg-tech-ghost text-tech-obsidian font-display font-bold uppercase text-xs hover:bg-tech-signal transition-colors">
                            <ExternalLink size={16} /> Deploy
                        </a>
                        <a href="#" className="flex-1 flex items-center justify-center gap-2 py-4 border border-tech-ghost/20 text-tech-ghost font-display font-bold uppercase text-xs hover:bg-tech-ghost hover:text-tech-obsidian transition-colors">
                            <Github size={16} /> Repository
                        </a>
                    </div>
                </div>
            </div>
            {/* Technical Labels */}
            <div className="absolute -left-12 top-1/2 -rotate-90 font-mono text-[8px] opacity-20 tracking-[0.8em] hidden lg:block uppercase">
                Structural_Audit_Complete_2025
            </div>
        </div>
    );
};

export const Landmarks: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const projects = [
    { id: "AX-01", title: "Axiom Mesh", desc: "Low-latency visualization for decentralized neural nodes. Built with Rust and Three.js.", img: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=1200" },
    { id: "NS-02", title: "Neural Stream", desc: "An adaptive content pipeline leveraging real-time edge computing. 99% uptime efficiency.", img: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1200" },
    { id: "VX-03", title: "Voxel Engine", desc: "Geometric OS UI exploring the limits of spatial hardware acceleration.", img: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=1200" },
    { id: "CY-04", title: "Cyan Flux", desc: "Generative branding ecosystem for technical organizations. Logic meets art.", img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1200" }
  ];

  return (
    <section id="landmarks" className="py-24 px-6 md:px-12 bg-tech-obsidian">
        <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-32 border-b border-tech-ghost/10 pb-12">
                <h2 className="font-display font-black text-6xl md:text-9xl uppercase tracking-tighter">
                    THE<br/>
                    <span className="text-tech-signal">FILESYSTEM</span>
                </h2>
                <div className="text-right font-mono text-[10px] opacity-50 uppercase tracking-widest mt-8">
                    // Total_Objects: 04<br/>
                    // Sort_Mode: Complexity<br/>
                    // Access_Level: ROOT
                </div>
            </div>

            <div className="relative">
                {projects.map((p, i) => (
                    <Plate key={p.id} {...p} index={i} scrollY={scrollY} />
                ))}
            </div>
        </div>
    </section>
  );
};
