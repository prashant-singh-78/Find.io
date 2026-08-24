import React, { useState, useEffect } from 'react';
import { Terminal, Copy, Check, Play, Sparkles } from 'lucide-react';

export default function GlowingTerminal() {
  const codeLines = [
    '// 🚀 Welcome to find.io v2.0 AI Career Operating System',
    'import { GeminiAI, ATSAnalyzer, MockMate } from "@findio/core";',
    '',
    'const candidate = await findio.initCandidate({',
    '  domain: "Full-Stack Software Engineer & AI Specialist",',
    '  skills: ["React.js", "Python", "FastAPI", "Docker", "Machine Learning"],',
    '});',
    '',
    '// 1. Scan ATS Resume Score',
    'const atsScore = await ATSAnalyzer.scan(candidate.resume);',
    'console.log(`✨ ATS Compatibility Score: ${atsScore}% (Excellent Match)`);',
    '',
    '// 2. Launch Voice AI Mock Interview',
    'const session = await MockMate.startVoiceSession({ level: "Senior SDE" });',
    'console.log(`🎙️ MockMate Interview Ready: ${session.status}`);',
    '',
    '// 🚀 Result: Ready to Get Hired!',
  ];

  const [displayedText, setDisplayedText] = useState('');
  const [lineIdx, setLineIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (lineIdx < codeLines.length) {
      const timer = setTimeout(() => {
        setDisplayedText((prev) => prev + (prev ? '\n' : '') + codeLines[lineIdx]);
        setLineIdx((prev) => prev + 1);
      }, 120);
      return () => clearTimeout(timer);
    }
  }, [lineIdx]);

  const handleCopy = () => {
    navigator.clipboard.writeText(codeLines.join('\n'));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full rounded-3xl bg-slate-950 border border-amber-500/30 shadow-2xl overflow-hidden font-mono text-xs text-left relative group">
      {/* Top Header Bar */}
      <div className="h-10 bg-slate-900/90 px-4 flex items-center justify-between border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-rose-500/80" />
          <div className="w-3 h-3 rounded-full bg-amber-500/80" />
          <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
          <span className="text-[11px] text-slate-400 font-semibold ml-2 flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-accent-400" /> findio-ai-engine.ts
          </span>
        </div>

        <button
          onClick={handleCopy}
          className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-[11px] font-semibold flex items-center gap-1 transition-colors"
        >
          {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>

      {/* Code Typewriter Container */}
      <div className="p-5 overflow-x-auto min-h-[220px] bg-slate-950/95 leading-relaxed text-slate-300">
        <pre className="whitespace-pre-wrap font-mono">
          {displayedText}
          <span className="inline-block w-2 h-4 bg-accent-400 ml-1 animate-pulse" />
        </pre>
      </div>

      {/* Terminal Footer Status Bar */}
      <div className="px-4 py-2 bg-slate-900/70 border-t border-slate-800/80 flex items-center justify-between text-[10px] text-slate-400">
        <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
          <Play className="w-3 h-3 fill-current" /> Live Execution Output OK
        </span>
        <span className="flex items-center gap-1 font-mono text-accent-400">
          <Sparkles className="w-3 h-3" /> Gemini 3.6 Engine
        </span>
      </div>
    </div>
  );
}
