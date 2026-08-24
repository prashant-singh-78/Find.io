import React, { useState } from 'react';
import { Box, Sparkles, Sliders, X, Check, Eye } from 'lucide-react';

export default function ThreeDWidget({
  show3DParticles,
  setShow3DParticles,
  enable3DTilt,
  setEnable3DTilt,
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 left-6 z-50">
      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="px-4 py-3 rounded-2xl bg-slate-900/90 hover:bg-slate-800 border border-accent-500/40 shadow-2xl shadow-accent-500/20 text-white font-bold text-xs flex items-center gap-2.5 transition-all transform hover:scale-105 backdrop-blur-xl group"
      >
        <div className="w-6 h-6 rounded-lg bg-gradient-to-tr from-accent-600 to-indigo-500 flex items-center justify-center text-white shadow-md group-hover:rotate-12 transition-transform">
          <Box className="w-3.5 h-3.5" />
        </div>
        <span>3D Effects</span>
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
      </button>

      {/* Popover Panel */}
      {isOpen && (
        <div className="absolute bottom-16 left-0 w-80 p-5 rounded-3xl bg-slate-900/95 border border-slate-700 shadow-2xl backdrop-blur-2xl text-slate-200 animate-in fade-in slide-in-from-bottom-4 duration-200 z-50">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-accent-400" />
              <h3 className="font-bold text-sm text-white">3D Visual Engine</h3>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-4 text-xs">
            {/* Toggle 3D Particle Background */}
            <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-800/60 border border-slate-700/60">
              <div>
                <p className="font-bold text-white">3D Particle Starfield</p>
                <p className="text-[11px] text-slate-400">Ambient WebGL 3D background</p>
              </div>
              <button
                onClick={() => setShow3DParticles(!show3DParticles)}
                className={`w-11 h-6 rounded-full transition-colors relative flex items-center px-0.5 ${
                  show3DParticles ? 'bg-accent-600' : 'bg-slate-700'
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-full bg-white transition-transform ${
                    show3DParticles ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Toggle 3D Tilt Cards */}
            <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-800/60 border border-slate-700/60">
              <div>
                <p className="font-bold text-white">Interactive 3D Card Tilt</p>
                <p className="text-[11px] text-slate-400">Mouse perspective depth hover</p>
              </div>
              <button
                onClick={() => setEnable3DTilt(!enable3DTilt)}
                className={`w-11 h-6 rounded-full transition-colors relative flex items-center px-0.5 ${
                  enable3DTilt ? 'bg-accent-600' : 'bg-slate-700'
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-full bg-white transition-transform ${
                    enable3DTilt ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            <div className="p-3 rounded-2xl bg-accent-500/10 border border-accent-500/20 text-[11px] text-accent-300">
              <p className="font-semibold mb-1">⚡ GPU Accelerated 3D Engine</p>
              <p>Powered by Three.js WebGL & 3D CSS Perspective transforms.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
