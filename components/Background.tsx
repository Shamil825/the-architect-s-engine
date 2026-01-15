
import React, { useEffect, useState } from 'react';

export const Background: React.FC = () => {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setMouse({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <div className="fixed inset-0 -z-50 pointer-events-none overflow-hidden bg-tech-obsidian transition-colors duration-700">
        
        {/* Generative CAD Grids */}
        <div className="absolute inset-0 cad-grid opacity-20"></div>
        <div className="absolute inset-0 cad-grid-fine opacity-30"></div>

        {/* Scanning Light Beam */}
        <div 
            className="absolute top-0 w-[1px] h-full bg-tech-signal opacity-[0.15] blur-sm transition-transform duration-75"
            style={{ transform: `translateX(${mouse.x}px)` }}
        ></div>
        <div 
            className="absolute left-0 h-[1px] w-full bg-tech-signal opacity-[0.15] blur-sm transition-transform duration-75"
            style={{ transform: `translateY(${mouse.y}px)` }}
        ></div>

        {/* Perspective Floor */}
        <div className="absolute bottom-0 left-0 w-full h-[30vh] bg-gradient-to-t from-tech-signal/5 to-transparent pointer-events-none"></div>

        {/* Vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(5,5,5,0.8)_100%)]"></div>
        
        {/* Static Noise */}
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] animate-drift"></div>
    </div>
  );
};
