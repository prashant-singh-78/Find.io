import React from 'react';
import Tilt3DCard from './Tilt3DCard';
import { Sparkles, Code2, Bot, Layers, CheckCircle2, Trophy, ShieldCheck, Flame, ArrowUpRight } from 'lucide-react';
import { NavLink } from 'react-router-dom';

export default function Floating3DShowcase() {
  return (
    <div className="w-full max-w-6xl mx-auto my-12 px-4">
      <div className="text-center mb-10">
        <span className="px-3.5 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/30 text-accent-400 text-xs font-semibold uppercase tracking-wider">
          Interactive 3D Workspace
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">
          Experience Next-Gen 3D Career Tools
        </h2>
        <p className="text-slate-400 text-sm max-w-xl mx-auto mt-2">
          Hover over elements to feel responsive 3D depth, specular lighting, and live interactive feature previews.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Card 1: AI Code Simulator */}
        <Tilt3DCard maxTilt={18} scale={1.04} className="h-full">
          <div className="h-full p-6 rounded-3xl bg-gradient-to-b from-slate-900/90 via-slate-950 to-slate-900 border border-cyan-500/30 shadow-2xl shadow-cyan-500/10 flex flex-col justify-between relative overflow-hidden group">
            {/* Top Glow Accent */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl group-hover:bg-cyan-500/25 transition-all" />

            <div style={{ transform: 'translateZ(30px)' }}>
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400 mb-6 shadow-lg shadow-cyan-500/20">
                <Code2 className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-full border border-cyan-500/20">
                3D Interactive Playground
              </span>
              <h3 className="text-xl font-bold text-white mt-3 mb-2">LeetCode 3D Runner</h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-6">
                Solve 850+ coding problems in Python, C++, Java & JS with real-time test case execution and 3D visual progress telemetry.
              </p>
            </div>

            {/* Floating 3D Stats Badge */}
            <div
              className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex items-center justify-between"
              style={{ transform: 'translateZ(40px)' }}
            >
              <div>
                <p className="text-xs font-semibold text-slate-300">Daily Streak</p>
                <p className="text-lg font-black text-cyan-400 flex items-center gap-1">
                  <Flame className="w-4 h-4 text-cyan-400 fill-cyan-400/20" />
                  <span>14 Days</span>
                </p>
              </div>
              <NavLink
                to="/coding"
                className="p-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white transition-all shadow-md flex items-center gap-1 text-xs font-bold"
              >
                <span>Launch</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </NavLink>
            </div>
          </div>
        </Tilt3DCard>

        {/* Card 2: AI Mock Interview Center */}
        <Tilt3DCard maxTilt={18} scale={1.04} className="h-full">
          <div className="h-full p-6 rounded-3xl bg-gradient-to-b from-slate-900/90 via-slate-950 to-slate-900 border border-purple-500/30 shadow-2xl shadow-purple-500/10 flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl group-hover:bg-purple-500/25 transition-all" />

            <div style={{ transform: 'translateZ(30px)' }}>
              <div className="w-12 h-12 rounded-2xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-400 mb-6 shadow-lg shadow-purple-500/20">
                <Bot className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-purple-400 bg-purple-500/10 px-2.5 py-1 rounded-full border border-purple-500/20">
                AI Voice & Text Voicebot
              </span>
              <h3 className="text-xl font-bold text-white mt-3 mb-2">3D AI Interviewer</h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-6">
                Simulate System Design, React, & HR interviews with real-time feedback scores, instant transcripts, and skill gap reports.
              </p>
            </div>

            <div
              className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex items-center justify-between"
              style={{ transform: 'translateZ(40px)' }}
            >
              <div>
                <p className="text-xs font-semibold text-slate-300">Match Score</p>
                <p className="text-lg font-black text-purple-400 flex items-center gap-1">
                  <Trophy className="w-4 h-4 text-purple-400" />
                  <span>94.8% Top Tier</span>
                </p>
              </div>
              <NavLink
                to="/interview"
                className="p-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white transition-all shadow-md flex items-center gap-1 text-xs font-bold"
              >
                <span>Practice</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </NavLink>
            </div>
          </div>
        </Tilt3DCard>

        {/* Card 3: ATS Resume Optimizer */}
        <Tilt3DCard maxTilt={18} scale={1.04} className="h-full">
          <div className="h-full p-6 rounded-3xl bg-gradient-to-b from-slate-900/90 via-slate-950 to-slate-900 border border-emerald-500/30 shadow-2xl shadow-emerald-500/10 flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl group-hover:bg-emerald-500/25 transition-all" />

            <div style={{ transform: 'translateZ(30px)' }}>
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 mb-6 shadow-lg shadow-emerald-500/20">
                <Layers className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                Smart ATS Engine
              </span>
              <h3 className="text-xl font-bold text-white mt-3 mb-2">Resume & ATS 3D Scanner</h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-6">
                Parse job descriptions against your resume with deep keyword match algorithms, bullet point polishers, and 1-click PDF exports.
              </p>
            </div>

            <div
              className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex items-center justify-between"
              style={{ transform: 'translateZ(40px)' }}
            >
              <div>
                <p className="text-xs font-semibold text-slate-300">Recruiter Index</p>
                <p className="text-lg font-black text-emerald-400 flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Pass Tier A</span>
                </p>
              </div>
              <NavLink
                to="/ats-analyzer"
                className="p-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white transition-all shadow-md flex items-center gap-1 text-xs font-bold"
              >
                <span>Analyze</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </NavLink>
            </div>
          </div>
        </Tilt3DCard>
      </div>
    </div>
  );
}
