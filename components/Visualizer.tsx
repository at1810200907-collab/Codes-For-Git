
import React from 'react';
import { AppState } from '../types';

interface VisualizerProps {
  state: AppState;
}

const Visualizer: React.FC<VisualizerProps> = ({ state }) => {
  const { name, font, aura, primaryColor } = state;

  const fontClasses: Record<string, string> = {
    inter: 'font-inter font-extrabold',
    playfair: 'font-playfair font-bold italic',
    space: 'font-space font-medium tracking-tighter',
    outfit: 'font-outfit font-black uppercase tracking-widest'
  };

  const currentColor = aura?.color || primaryColor;

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden rounded-3xl bg-zinc-900/50 border border-zinc-800 backdrop-blur-sm">
      {/* Background Blobs */}
      <div 
        className="absolute top-1/4 left-1/4 w-64 h-64 mix-blend-screen filter blur-[80px] opacity-30 animate-blob" 
        style={{ backgroundColor: currentColor }}
      />
      <div 
        className="absolute bottom-1/4 right-1/4 w-72 h-72 mix-blend-screen filter blur-[80px] opacity-20 animate-blob animation-delay-2000" 
        style={{ backgroundColor: '#6366f1' }}
      />
      
      {/* Name Display */}
      <div className="relative z-10 text-center px-4">
        {aura && (
          <div className="mb-6 animate-pulse">
            <span 
              className="px-3 py-1 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase border border-zinc-700 bg-zinc-900/80 text-zinc-400"
            >
              Element: {aura.element}
            </span>
          </div>
        )}

        <h1 
          className={`text-6xl md:text-8xl lg:text-9xl transition-all duration-700 select-none ${fontClasses[font]}`}
          style={{ 
            color: 'white',
            textShadow: `0 0 30px ${currentColor}44, 0 0 60px ${currentColor}22`
          }}
        >
          {name || "Nomos"}
        </h1>

        {aura && (
          <div className="mt-8 max-w-lg mx-auto space-y-4">
            <p className="text-zinc-400 text-sm md:text-base leading-relaxed font-light italic">
              "{aura.description}"
            </p>
            <p className="text-xl md:text-2xl font-space font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-500">
              {aura.motto}
            </p>
          </div>
        )}
      </div>

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />
    </div>
  );
};

export default Visualizer;
