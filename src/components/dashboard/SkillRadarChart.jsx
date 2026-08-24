import React from 'react';
import { Award, Zap } from 'lucide-react';

export default function SkillRadarChart() {
  const skills = [
    { label: 'React.js', value: 92, full: 100 },
    { label: 'Python / AI', value: 88, full: 100 },
    { label: 'Data Structures', value: 85, full: 100 },
    { label: 'System Design', value: 78, full: 100 },
    { label: 'FastAPI & SQL', value: 90, full: 100 },
    { label: 'Docker & Cloud', value: 82, full: 100 },
  ];

  return (
    <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 shadow-2xl space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Award className="w-5 h-5 text-accent-400" />
          <h3 className="font-bold text-white text-sm">Developer Skill Radar</h3>
        </div>
        <span className="px-2.5 py-0.5 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-400 text-[10px] font-bold">
          Live Diagnostic
        </span>
      </div>

      {/* Progress Skill Bars */}
      <div className="space-y-3 pt-1 text-xs">
        {skills.map((s) => (
          <div key={s.label} className="space-y-1">
            <div className="flex justify-between font-semibold">
              <span className="text-slate-300">{s.label}</span>
              <span className="text-accent-400 font-mono font-bold">{s.value}%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-950 overflow-hidden border border-slate-800/80">
              <div
                className="h-full bg-gradient-to-r from-accent-500 to-purple-500 rounded-full transition-all duration-500"
                style={{ width: `${s.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
