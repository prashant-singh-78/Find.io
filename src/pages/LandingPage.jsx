import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  Flame,
  ArrowRight,
  Sparkles,
  GraduationCap,
  Briefcase,
  Layers,
  FileText,
  FileCheck,
  FileSpreadsheet,
  Code2,
  BookOpenCheck,
  Bot,
  Box,
  Star,
  Users,
  Award,
  Zap,
  Globe,
  Database,
  ShieldCheck,
  Play,
  Cpu,
} from 'lucide-react';
import { PLATFORM_STATS } from '../data/mockData';

// 3D WebGL Components
import Hero3DCanvas from '../components/3d/Hero3DCanvas';
import Tilt3DCard from '../components/3d/Tilt3DCard';
import Floating3DShowcase from '../components/3d/Floating3DShowcase';
import Background3DParticles from '../components/3d/Background3DParticles';
import ThreeDWidget from '../components/3d/ThreeDWidget';

export default function LandingPage() {
  const [show3DParticles, setShow3DParticles] = useState(true);
  const [enable3DTilt, setEnable3DTilt] = useState(true);

  const featureCards = [
    { title: 'AI Resume Builder', desc: 'Craft recruiter-approved tech resumes with live side-by-side preview and AI bullet polishers.', icon: FileText, color: 'from-blue-500 to-indigo-600', link: '/resume-builder' },
    { title: 'ATS Resume Analyzer', desc: 'Scan your resume against domain-specific technical dictionaries and action verb checkers.', icon: FileCheck, color: 'from-amber-500 to-orange-600', link: '/ats-analyzer' },
    { title: 'MockMate AI Interview', desc: 'Voice & technical interview simulator with real-time AI phonetic scoring and feedback.', icon: Bot, color: 'from-purple-500 to-fuchsia-600', link: '/interview' },
    { title: 'Universal Datasets (DataHub)', desc: 'Explore thousands of open ML, NLP, computer vision, and financial datasets on DataHub.', icon: Database, color: 'from-cyan-500 to-blue-600', link: '/datasets' },
    { title: 'LeetCode Coding Practice', desc: 'Solve 850+ coding problems in Python, C++, Java & JS with test case runner and streak tracking.', icon: Code2, color: 'from-emerald-500 to-green-600', link: '/coding' },
    { title: 'GATE CS PYQs & Solutions', desc: 'Topic-wise and year-wise GATE CS past year questions (2015-2025) with detailed solutions.', icon: BookOpenCheck, color: 'from-indigo-600 to-purple-600', link: '/gate' },
    { title: 'Courses & Certificates', desc: 'Structured learning paths with verifiable certificates upon module completion.', icon: GraduationCap, color: 'from-rose-500 to-pink-600', link: '/courses' },
    { title: 'Paid Internship Discovery', desc: 'Curated software engineering & data science internships with 1-click application tracker.', icon: Briefcase, color: 'from-teal-500 to-emerald-600', link: '/internships' },
    { title: 'AI Document Summarizer', desc: 'Summarize research PDFs and lecture notes into plain English or Hindi key points.', icon: FileSpreadsheet, color: 'from-sky-500 to-cyan-600', link: '/doc-summarizer' },
  ];

  const CardWrapper = enable3DTilt ? Tilt3DCard : 'div';

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-accent-500 selection:text-white relative overflow-x-hidden">
      {/* 3D Background Particles Starfield */}
      {show3DParticles && <Background3DParticles particleCount={250} />}

      {/* Floating 3D Control Widget */}
      <ThreeDWidget
        show3DParticles={show3DParticles}
        setShow3DParticles={setShow3DParticles}
        enable3DTilt={enable3DTilt}
        setEnable3DTilt={setEnable3DTilt}
      />

      {/* Futuristic Glass Top Header */}
      <header className="max-w-7xl mx-auto h-20 px-6 flex items-center justify-between border-b border-slate-800/60 sticky top-0 bg-slate-950/80 backdrop-blur-xl z-40">
        <NavLink to="/" className="flex items-center gap-2.5 font-black text-2xl tracking-tight text-white group">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-accent-600 via-purple-600 to-accent-400 flex items-center justify-center text-white shadow-xl shadow-accent-500/25 group-hover:rotate-12 transition-transform">
            <Flame className="w-6 h-6" />
          </div>
          <span>find<span className="text-accent-400">.io</span></span>
        </NavLink>

        <div className="flex items-center gap-4">
          <NavLink to="/auth" className="text-xs font-semibold text-slate-300 hover:text-white transition-colors hidden sm:block">
            Sign In
          </NavLink>
          <NavLink
            to="/dashboard"
            className="px-5 py-2.5 rounded-2xl bg-accent-600 hover:bg-accent-500 text-white font-extrabold text-xs shadow-xl shadow-accent-500/25 transition-all transform hover:scale-105 flex items-center gap-2"
          >
            <span>Launch Platform</span>
            <ArrowRight className="w-4 h-4" />
          </NavLink>
        </div>
      </header>

      {/* Hero Section with 3D WebGL Canvas */}
      <section className="relative pt-10 pb-16 px-6 max-w-7xl mx-auto text-center z-10">
        {/* Glow Light Ambient Beam */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-accent-600/15 rounded-full blur-[140px] pointer-events-none" />

        {/* Hero Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/90 border border-accent-500/40 text-accent-300 text-xs font-semibold mb-6 shadow-xl backdrop-blur-md animate-pulse">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>Interactive 3D WebGL Engine & Gemini 3.6 AI</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-white tracking-tight leading-[1.1] mb-6 max-w-5xl mx-auto">
          Learn. Build. <span className="bg-gradient-to-r from-accent-400 via-amber-300 to-purple-400 bg-clip-text text-transparent">Get Hired in 3D.</span>
        </h1>

        <p className="text-base sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed mb-10 font-normal">
          The next-generation career operating system featuring interactive Three.js 3D graphics, ATS resume scoring, MockMate AI interviews, DataHub datasets, and coding practice.
        </p>

        {/* Quick Launch Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 mb-12">
          <NavLink
            to="/dashboard"
            className="px-7 py-4 rounded-2xl bg-accent-600 hover:bg-accent-500 text-white font-extrabold text-xs shadow-2xl shadow-accent-500/30 transition-all transform hover:scale-105 flex items-center gap-2"
          >
            <Zap className="w-4 h-4 fill-current text-amber-300" />
            <span>Launch Dashboard</span>
          </NavLink>

          <NavLink
            to="/resume-builder"
            className="px-6 py-4 rounded-2xl bg-slate-900/90 hover:bg-slate-800 text-white font-bold text-xs border border-slate-800 shadow-xl transition-all hover:scale-105 flex items-center gap-2"
          >
            <FileText className="w-4 h-4 text-accent-400" />
            <span>AI Resume Builder</span>
          </NavLink>

          <NavLink
            to="/interview"
            className="px-6 py-4 rounded-2xl bg-purple-600/90 hover:bg-purple-500 text-white font-bold text-xs shadow-xl shadow-purple-500/20 transition-all hover:scale-105 flex items-center gap-2"
          >
            <Bot className="w-4 h-4 text-purple-200" />
            <span>MockMate AI Interview</span>
          </NavLink>

          <NavLink
            to="/datasets"
            className="px-6 py-4 rounded-2xl bg-cyan-600/90 hover:bg-cyan-500 text-white font-bold text-xs shadow-xl shadow-cyan-500/20 transition-all hover:scale-105 flex items-center gap-2"
          >
            <Database className="w-4 h-4 text-cyan-200" />
            <span>Universal Datasets</span>
          </NavLink>
        </div>

        {/* 3D WebGL Canvas Interactive Scene */}
        <div className="max-w-5xl mx-auto rounded-3xl border border-slate-800/80 bg-slate-900/40 p-2 shadow-2xl backdrop-blur-md">
          <Hero3DCanvas height="420px" />
        </div>
      </section>

      {/* Floating 3D Showcase */}
      <section className="relative z-10">
        <Floating3DShowcase />
      </section>

      {/* Platform Statistics Bar */}
      <section className="py-12 border-y border-slate-800/80 bg-slate-900/40 backdrop-blur-lg relative z-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 text-center">
          <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800/60">
            <p className="text-3xl font-black text-white mb-1">{PLATFORM_STATS.courses}</p>
            <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Courses</p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800/60">
            <p className="text-3xl font-black text-accent-400 mb-1">{PLATFORM_STATS.internships}</p>
            <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Internships</p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800/60">
            <p className="text-3xl font-black text-emerald-400 mb-1">{PLATFORM_STATS.codingProblems}</p>
            <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Coding Problems</p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800/60">
            <p className="text-3xl font-black text-purple-400 mb-1">{PLATFORM_STATS.interviewQuestions}</p>
            <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Interview Qs</p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800/60 col-span-2 sm:col-span-1">
            <p className="text-3xl font-black text-amber-400 mb-1">{PLATFORM_STATS.gatePyqs}</p>
            <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">GATE PYQs</p>
          </div>
        </div>
      </section>

      {/* Feature Cards Grid with 3D Mouse Tilt */}
      <section className="py-20 px-6 max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-400 text-xs font-semibold mb-3">
            <Cpu className="w-4 h-4" />
            <span>Interactive 3D Cards</span>
          </div>
          <h2 className="text-3xl font-black text-white mb-3">All-In-One Developer Toolkit</h2>
          <p className="text-slate-400 text-xs sm:text-sm">Hover over any card below to experience 3D perspective mouse tilt depth.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featureCards.map((feat) => {
            const Icon = feat.icon;
            return (
              <CardWrapper key={feat.title} maxTilt={15} scale={1.03}>
                <NavLink
                  to={feat.link}
                  className="p-6 sm:p-7 rounded-3xl bg-slate-900/70 border border-slate-800 hover:border-accent-500/50 transition-all duration-300 group shadow-xl hover:shadow-accent-500/10 flex flex-col justify-between h-full block"
                >
                  <div style={{ transform: enable3DTilt ? 'translateZ(25px)' : 'none' }}>
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${feat.color} flex items-center justify-center text-white mb-5 shadow-lg`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-accent-400 transition-colors">{feat.title}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed mb-6 font-sans">{feat.desc}</p>
                  </div>

                  <div
                    className="flex items-center gap-2 text-xs font-bold text-accent-400 group-hover:translate-x-1.5 transition-transform"
                    style={{ transform: enable3DTilt ? 'translateZ(35px)' : 'none' }}
                  >
                    <span>Launch Feature</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </NavLink>
              </CardWrapper>
            );
          })}
        </div>
      </section>

      {/* CTA Bottom Banner */}
      <section className="py-16 px-6 max-w-6xl mx-auto relative z-10">
        <Tilt3DCard maxTilt={10} scale={1.02}>
          <div className="p-10 rounded-3xl bg-gradient-to-r from-accent-950/70 via-slate-900 to-purple-950/70 border border-accent-500/30 text-center relative overflow-hidden shadow-2xl">
            <h2 className="text-3xl font-black text-white mb-4">Ready to Level Up Your Tech Career?</h2>
            <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto mb-8 leading-relaxed">
              Join students and developers mastering full-stack skills, coding practice, MockMate AI interviews, and ATS resume tools today.
            </p>
            <NavLink
              to="/dashboard"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-accent-600 hover:bg-accent-500 text-white font-extrabold text-xs shadow-xl shadow-accent-500/30 transition-all hover:scale-105"
            >
              <span>Get Started Free</span>
              <ArrowRight className="w-4 h-4" />
            </NavLink>
          </div>
        </Tilt3DCard>
      </section>
    </div>
  );
}
