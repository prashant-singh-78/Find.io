import React, { useState } from 'react';
import {
  Bot,
  Sparkles,
  ExternalLink,
  CheckCircle2,
  Award,
  Mic,
  ArrowRight,
  Zap,
  Globe,
  ShieldCheck,
  Play,
  Maximize2,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AIInterviewPage() {
  const { user } = useAuth();
  const [showEmbedded, setShowEmbedded] = useState(false);
  const targetUrl = 'https://mockmate-sandy.vercel.app/';

  const handleLaunchExternal = () => {
    window.open(targetUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto space-y-8 selection:bg-purple-500 selection:text-white">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-semibold mb-3">
            <Sparkles className="w-4 h-4 animate-pulse text-purple-400" />
            <span>MockMate Voice & Technical AI Interviewer</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            AI Skill-Specific Mock Interview
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Simulate real-world voice & technical interviews with live AI evaluation powered by <strong className="text-purple-300 font-mono">MockMate AI</strong>.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleLaunchExternal}
            className="px-6 py-3.5 rounded-2xl bg-purple-600 hover:bg-purple-500 active:scale-95 text-white font-extrabold text-xs shadow-xl shadow-purple-500/30 transition-all flex items-center gap-2"
          >
            <span>Launch MockMate (New Tab)</span>
            <ExternalLink className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Interactive Hero Launch Card */}
      <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-purple-950/60 via-slate-900 to-slate-950 border border-purple-500/30 shadow-2xl relative overflow-hidden group">
        {/* Background Glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl group-hover:bg-purple-500/20 transition-all pointer-events-none" />

        <div className="max-w-2xl space-y-5 relative z-10">
          <div className="w-14 h-14 rounded-2xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-400 shadow-xl shadow-purple-500/20">
            <Bot className="w-7 h-7" />
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-snug">
            Ready to crack your next Technical & HR Interview?
          </h2>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Practice System Design, React, Node.js, Python, Data Structures & Behavioral interviews with real-time audio voice analysis, instant feedback scores, and skill gap reports on <strong className="text-purple-300">MockMate AI</strong>.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={handleLaunchExternal}
              className="px-8 py-4 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white font-extrabold text-sm shadow-2xl shadow-purple-500/40 transition-all transform hover:scale-105 flex items-center gap-2"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Start Interview Now (mockmate-sandy.vercel.app)</span>
              <ExternalLink className="w-4 h-4" />
            </button>

            <button
              onClick={() => setShowEmbedded(!showEmbedded)}
              className="px-6 py-4 rounded-2xl bg-slate-800/80 hover:bg-slate-700 text-slate-200 font-bold text-sm border border-slate-700 transition-colors flex items-center gap-2"
            >
              <Maximize2 className="w-4 h-4 text-purple-400" />
              <span>{showEmbedded ? 'Hide Embedded Window' : 'Open Embedded Window Below'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Feature Highlights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center font-bold">
            <Mic className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-white text-base">Real-Time Voice AI</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Speak your answers naturally using Speech Recognition and receive instant AI phonetic evaluation.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center font-bold">
            <Zap className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-white text-base">Skill-Specific Questions</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Tailored question sets for Full-Stack, Frontend, Backend, Machine Learning, and GATE CS streams.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
            <Award className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-white text-base">Instant Performance Score</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Get structured scorecards breaking down technical correctness, depth, communication, and key missing terms.
          </p>
        </div>
      </div>

      {/* Embedded Web Window Viewer */}
      {showEmbedded && (
        <div className="bg-slate-900/90 border border-purple-500/40 rounded-3xl p-4 shadow-2xl space-y-3 animate-in fade-in duration-300">
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-300">
              <Globe className="w-4 h-4 text-purple-400" />
              <span>Embedded View: <strong className="text-white font-mono">{targetUrl}</strong></span>
            </div>
            <button
              onClick={handleLaunchExternal}
              className="px-3 py-1 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center gap-1"
            >
              <span>Open Fullscreen</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="w-full h-[650px] rounded-2xl overflow-hidden border border-slate-800 bg-slate-950">
            <iframe
              src={targetUrl}
              title="MockMate AI Interview Simulator"
              className="w-full h-full border-0"
              allow="microphone; camera; clipboard-write;"
            />
          </div>
        </div>
      )}
    </div>
  );
}
