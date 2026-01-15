
import React from 'react';
import { Cpu, Terminal, Zap, Layout, Workflow } from 'lucide-react';

const LogicNode: React.FC<{
    icon: React.ReactNode;
    label: string;
    details: string[];
    index: number;
}> = ({ icon, label, details, index }) => (
    <div className="relative p-12 border border-tech-ghost/5 hover:bg-tech-slate transition-all duration-500 group overflow-hidden">
        <div className="absolute top-0 right-0 p-4 font-mono text-[10px] opacity-20 group-hover:opacity-100 group-hover:text-tech-signal transition-all">NODE_0{index + 1}</div>
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-tech-ghost/5 overflow-hidden">
            <div className="w-full h-full bg-tech-signal transform -translate-x-full group-hover:translate-x-0 transition-transform duration-700"></div>
        </div>
        
        <div className="relative z-10 space-y-8">
            <div className="w-16 h-16 bg-tech-obsidian border border-tech-ghost/10 flex items-center justify-center text-tech-ghost group-hover:text-tech-signal group-hover:border-tech-signal transition-all">
                {icon}
            </div>
            
            <h3 className="font-display font-black text-4xl uppercase tracking-tighter group-hover:translate-x-4 transition-transform">{label}</h3>
            
            <ul className="space-y-3">
                {details.map((d, i) => (
                    <li key={i} className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-widest opacity-40 group-hover:opacity-100 transition-opacity">
                        <Zap size={10} className="text-tech-signal" /> {d}
                    </li>
                ))}
            </ul>
        </div>
    </div>
);

export const Experiences: React.FC = () => {
  return (
    <section id="experiences" className="py-24 bg-tech-obsidian">
        <div className="px-6 md:px-12 mb-24 flex flex-col items-center text-center">
            <div className="flex items-center gap-4 mb-8">
                <div className="h-[1px] w-24 bg-tech-signal/30"></div>
                <span className="font-mono text-xs text-tech-signal uppercase font-bold tracking-[0.5em]">System_Logic_Map</span>
                <div className="h-[1px] w-24 bg-tech-signal/30"></div>
            </div>
            <h2 className="font-display font-black text-6xl md:text-8xl uppercase leading-none max-w-4xl">
                CRAFTING<br/>
                <span className="text-transparent stroke-tech">DETERMINISTIC</span><br/>
                STRUCTURES
            </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-b border-tech-ghost/5">
            <LogicNode 
                icon={<Layout size={32} />} 
                label="Frontend" 
                details={["React Architecture", "Next.js Framework", "WASM Integration"]}
                index={0}
            />
            <LogicNode 
                icon={<Terminal size={32} />} 
                label="Logic" 
                details={["TypeScript Strictness", "State Management", "Performance Audit"]}
                index={1}
            />
            <LogicNode 
                icon={<Workflow size={32} />} 
                label="Motion" 
                details={["Physics Simulation", "Framer Engine", "WebGL Shaders"]}
                index={2}
            />
            <LogicNode 
                icon={<Cpu size={32} />} 
                label="Systems" 
                details={["Node.js Infrastructure", "GraphQL APIs", "DevOps Pipeline"]}
                index={3}
            />
        </div>

        {/* Global Marquee */}
        <div className="bg-tech-signal py-6 mt-24 overflow-hidden border-y border-tech-obsidian">
            <div className="flex gap-24 font-display font-black text-4xl text-tech-obsidian uppercase whitespace-nowrap animate-drift">
                <span>FORM FOLLOWS FUNCTION</span>
                <span>//</span>
                <span>ARCHITECTURE OF LOGIC</span>
                <span>//</span>
                <span>ZERO LATENCY DESIGN</span>
                <span>//</span>
                <span>ENGINEERING CRAFT</span>
                <span>//</span>
                <span>FORM FOLLOWS FUNCTION</span>
            </div>
        </div>
    </section>
  );
};
