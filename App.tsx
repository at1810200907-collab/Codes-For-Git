
import React, { useState, useCallback } from 'react';
import { AppState, FontType, NameAura } from './types';
import ControlPanel from './components/ControlPanel';
import Visualizer from './components/Visualizer';
import { analyzeName } from './services/geminiService';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    name: 'ELARA',
    font: 'playfair',
    primaryColor: '#ffffff',
    aura: null,
    isAnalyzing: false,
  });

  const handleNameChange = (name: string) => {
    setState(prev => ({ ...prev, name }));
  };

  const handleFontChange = (font: FontType) => {
    setState(prev => ({ ...prev, font }));
  };

  const handleColorChange = (primaryColor: string) => {
    setState(prev => ({ ...prev, primaryColor }));
  };

  const handleAnalyze = async () => {
    if (!state.name || state.isAnalyzing) return;

    setState(prev => ({ ...prev, isAnalyzing: true }));
    try {
      const aura = await analyzeName(state.name);
      setState(prev => ({
        ...prev,
        aura,
        isAnalyzing: false,
      }));
    } catch (error) {
      console.error("Analysis failed", error);
      setState(prev => ({ ...prev, isAnalyzing: false }));
    }
  };

  return (
    <div className="flex flex-col md:flex-row h-screen w-screen bg-black overflow-hidden">
      {/* Sidebar Controls */}
      <aside className="w-full md:w-80 lg:w-96 shrink-0 z-20">
        <ControlPanel 
          name={state.name}
          setName={handleNameChange}
          font={state.font}
          setFont={handleFontChange}
          primaryColor={state.primaryColor}
          setPrimaryColor={handleColorChange}
          onAnalyze={handleAnalyze}
          isAnalyzing={state.isAnalyzing}
        />
      </aside>

      {/* Main Canvas Area */}
      <main className="flex-1 p-4 md:p-8 lg:p-12 relative">
        <Visualizer state={state} />
        
        {/* Decorative corner accents */}
        <div className="absolute top-12 right-12 text-[10px] font-mono text-zinc-800 select-none uppercase pointer-events-none hidden lg:block">
          System: Active <br />
          Core: Multi-Modal <br />
          Latency: 124ms
        </div>
        <div className="absolute bottom-12 left-12 text-[10px] font-mono text-zinc-800 select-none uppercase pointer-events-none hidden lg:block">
          Coordinate: 40.7128° N, 74.0060° W <br />
          Identity Protocol: Nomos-1
        </div>
      </main>
    </div>
  );
};

export default App;
