
import React from 'react';
import { FontType } from '../types';

interface ControlPanelProps {
  name: string;
  setName: (name: string) => void;
  font: FontType;
  setFont: (font: FontType) => void;
  primaryColor: string;
  setPrimaryColor: (color: string) => void;
  onAnalyze: () => void;
  isAnalyzing: boolean;
}

const ControlPanel: React.FC<ControlPanelProps> = ({
  name, setName, font, setFont, primaryColor, setPrimaryColor, onAnalyze, isAnalyzing
}) => {
  const fonts: { id: FontType; label: string }[] = [
    { id: 'inter', label: 'Modern' },
    { id: 'playfair', label: 'Classic' },
    { id: 'space', label: 'Tech' },
    { id: 'outfit', label: 'Bold' }
  ];

  return (
    <div className="p-8 h-full flex flex-col justify-between bg-zinc-950 border-r border-zinc-900">
      <div>
        <div className="mb-12">
          <h2 className="text-2xl font-bold font-outfit tracking-tighter text-white mb-2">NOMOS</h2>
          <p className="text-zinc-500 text-xs tracking-widest uppercase">Identity Visualizer v1.0</p>
        </div>

        <div className="space-y-8">
          {/* Name Input */}
          <div className="space-y-3">
            <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Display Name</label>
            <input 
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter any name..."
              className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-zinc-700 transition-all text-sm"
              maxLength={20}
            />
          </div>

          {/* Typography */}
          <div className="space-y-3">
            <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Typography</label>
            <div className="grid grid-cols-2 gap-2">
              {fonts.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setFont(f.id)}
                  className={`px-3 py-2 rounded-lg text-xs transition-all border ${
                    font === f.id 
                      ? 'bg-white text-black border-white' 
                      : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:border-zinc-700'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Base Color */}
          <div className="space-y-3">
            <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Base Tint</label>
            <div className="flex gap-2">
              {['#ffffff', '#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'].map((c) => (
                <button
                  key={c}
                  onClick={() => setPrimaryColor(c)}
                  className={`w-6 h-6 rounded-full transition-all ring-offset-2 ring-offset-black ${
                    primaryColor === c ? 'ring-2 ring-white scale-110' : 'opacity-50 hover:opacity-100'
                  }`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="pt-8">
        <button
          onClick={onAnalyze}
          disabled={isAnalyzing || !name}
          className={`w-full group relative overflow-hidden px-6 py-4 rounded-2xl font-bold text-sm tracking-tight transition-all active:scale-95 ${
            isAnalyzing 
              ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed' 
              : 'bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40'
          }`}
        >
          <div className="relative z-10 flex items-center justify-center gap-2">
            {isAnalyzing ? (
              <>
                <div className="w-4 h-4 border-2 border-zinc-500 border-t-transparent rounded-full animate-spin" />
                Analyzing Identity...
              </>
            ) : (
              <>
                <span>Generate Aura</span>
                <span className="opacity-50 group-hover:translate-x-1 transition-transform">→</span>
              </>
            )}
          </div>
          <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
        </button>
        <p className="text-center text-[10px] text-zinc-600 mt-4">
          Powered by Gemini 3 Flash
        </p>
      </div>
    </div>
  );
};

export default ControlPanel;
