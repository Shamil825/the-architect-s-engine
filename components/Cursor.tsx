
import React, { useEffect, useState } from 'react';

export const Cursor: React.FC = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
      
      const target = e.target as HTMLElement;
      setIsHovering(
          target.tagName === 'A' || 
          target.tagName === 'BUTTON' || 
          target.closest('a') !== null || 
          target.closest('button') !== null ||
          target.classList.contains('cursor-pointer')
      );
    };

    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[99999]" style={{ opacity: isVisible ? 1 : 0 }}>
        {/* Main Lens */}
        <div 
            className={`fixed top-0 left-0 border border-tech-signal/50 transition-all duration-300 ease-out flex items-center justify-center
                ${isHovering ? 'w-24 h-24 -mt-12 -ml-12 bg-tech-signal/10 scale-125' : 'w-12 h-12 -mt-6 -ml-6 bg-transparent'}`}
            style={{ 
                transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
            }}
        >
            <div className={`w-full h-full border border-tech-signal/10 absolute animate-spin ${isHovering ? 'opacity-100' : 'opacity-0'}`} style={{ animationDuration: '3s' }}></div>
            
            {/* The Reticle */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-[1px] h-full bg-tech-signal/20"></div>
                <div className="h-[1px] w-full bg-tech-signal/20 absolute"></div>
            </div>
            
            {/* Center Point */}
            <div className={`w-1 h-1 transition-all duration-300 ${isHovering ? 'bg-tech-signal scale-200' : 'bg-tech-ghost'}`}></div>
        </div>

        {/* Dynamic Coordinate HUD */}
        <div 
            className="fixed font-mono text-[9px] font-bold text-tech-signal tracking-widest whitespace-nowrap px-2 py-1 bg-tech-obsidian/80 border border-tech-signal/20 transition-transform duration-100"
            style={{ 
                left: pos.x + 30, 
                top: pos.y + 30,
            }}
        >
            <div className="flex flex-col gap-0 leading-none">
                <span>COORD_X: {pos.x}</span>
                <span>COORD_Y: {pos.y}</span>
                <span className="text-[7px] opacity-40 mt-1 uppercase">Sys_Lens_Active</span>
            </div>
        </div>
        
        {/* Corner Brackets (HUD Decor) */}
        <div className="fixed top-8 left-8 w-4 h-4 border-t-2 border-l-2 border-tech-signal opacity-20"></div>
        <div className="fixed top-8 right-8 w-4 h-4 border-t-2 border-r-2 border-tech-signal opacity-20"></div>
        <div className="fixed bottom-8 left-8 w-4 h-4 border-b-2 border-l-2 border-tech-signal opacity-20"></div>
        <div className="fixed bottom-8 right-8 w-4 h-4 border-b-2 border-r-2 border-tech-signal opacity-20"></div>
    </div>
  );
};
