import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  Flame,
  GraduationCap,
  Briefcase,
  FileCheck,
  Code2,
  BookOpenCheck,
  Bot,
  ArrowUpRight,
  Play,
  CheckCircle2,
  Award,
  Box,
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { useAuth } from '../context/AuthContext';
import Tilt3DCard from '../components/3d/Tilt3DCard';
import SkillRadarChart from '../components/dashboard/SkillRadarChart';

export default function DashboardPage() {
  const { user } = useAuth();

  const activityData = [
    { day: 'Mon', problems: 4, hours: 2.5 },
    { day: 'Tue', problems: 6, hours: 3.0 },
    { day: 'Wed', problems: 3, hours: 1.8 },
    { day: 'Thu', problems: 8, hours: 4.2 },
    { day: 'Fri', problems: 5, hours: 2.9 },
    { day: 'Sat', problems: 10, hours: 5.5 },
    { day: 'Sun', problems: 7, hours: 3.8 },
  ];

  const gateSubjectData = [
    { subject: 'OS', accuracy: 85 },
    { subject: 'Algo', accuracy: 72 },
    { subject: 'DBMS', accuracy: 90 },
    { subject: 'TOC', accuracy: 65 },
    { subject: 'CN', accuracy: 78 },
  ];

  const metrics = [
    { title: 'Learning Progress', value: '68%', icon: GraduationCap, color: 'bg-blue-500/10 text-blue-400' },
    { title: 'Coding Streak', value: '14 Days', icon: Flame, color: 'bg-amber-500/10 text-amber-400' },
    { title: 'Resume ATS Score', value: '84 / 100', icon: FileCheck, color: 'bg-rose-500/10 text-rose-400' },
    { title: 'Applications', value: '6 Active', icon: Briefcase, color: 'bg-emerald-500/10 text-emerald-400' },
    { title: 'Interview Readiness', value: '85%', icon: Bot, color: 'bg-purple-500/10 text-purple-400' },
    { title: 'GATE PYQs', value: '42 Solved', icon: BookOpenCheck, color: 'bg-cyan-500/10 text-cyan-400' },
  ];

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto space-y-8">
      {/* Welcome Banner in 3D */}
      <Tilt3DCard maxTilt={8} scale={1.01}>
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-slate-800/80 to-accent-950/40 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-2xl relative overflow-hidden">
          <div className="space-y-2 max-w-xl" style={{ transform: 'translateZ(20px)' }}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-400 text-xs font-semibold">
              <Flame className="w-3.5 h-3.5 fill-current" />
              <span>14 Day Active Coding Streak!</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              Good morning, <span className="bg-gradient-to-r from-accent-400 to-indigo-300 bg-clip-text text-transparent">{user?.name}</span> 👋
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              You've completed <span className="text-white font-semibold">68%</span> of your Full-Stack Web Development track this week. Keep pushing!
            </p>
          </div>

          <NavLink
            to="/courses"
            className="px-5 py-3 rounded-2xl bg-accent-600 hover:bg-accent-500 text-white font-bold text-xs shadow-lg shadow-accent-500/25 transition-all flex items-center gap-2 shrink-0 hover:scale-105"
            style={{ transform: 'translateZ(30px)' }}
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Resume Course</span>
          </NavLink>
        </div>
      </Tilt3DCard>

      {/* 6 Key Metric Cards with 3D Tilt */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {metrics.map((m) => {
          const Icon = m.icon;
          return (
            <Tilt3DCard key={m.title} maxTilt={12} scale={1.04}>
              <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2 h-full shadow-lg">
                <div className={`p-2 w-fit rounded-xl ${m.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <p className="text-xl font-bold text-white">{m.value}</p>
                <p className="text-[11px] text-slate-400 font-medium truncate">{m.title}</p>
              </div>
            </Tilt3DCard>
          );
        })}
      </div>

      {/* Progress Charts & Interactive Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Coding Activity Chart */}
        <div className="lg:col-span-2 p-6 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-4 shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-white">Weekly Learning & Coding Activity</h3>
              <p className="text-xs text-slate-400">Problems solved and study hours logged per day</p>
            </div>
            <div className="flex items-center gap-2 text-xs text-accent-400 font-semibold">
              <span>+24% this week</span>
            </div>
          </div>
          <div className="h-64 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={activityData}>
                <defs>
                  <linearGradient id="colorProblems" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" stroke="#64748b" fontSize={12} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff' }} />
                <Area type="monotone" dataKey="problems" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorProblems)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* GATE Subject Proficiency & Skill Radar Chart */}
        <div className="space-y-6">
          <SkillRadarChart />
        </div>
      </div>

      {/* Daily Challenges Widgets in 3D */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Daily Coding Challenge */}
        <Tilt3DCard maxTilt={12} scale={1.02}>
          <div className="p-6 rounded-3xl bg-slate-900/70 border border-slate-800 space-y-3 flex flex-col justify-between h-full shadow-lg">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[11px] font-semibold">
                <Code2 className="w-3.5 h-3.5" /> Daily Coding Challenge
              </div>
              <h4 className="text-base font-bold text-white">Two Sum</h4>
              <p className="text-xs text-slate-400">Arrays • Easy • 52.4% Acceptance</p>
            </div>
            <NavLink
              to="/coding"
              className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs text-center border border-slate-700 transition-colors block"
            >
              Solve Challenge
            </NavLink>
          </div>
        </Tilt3DCard>

        {/* GATE Question of the Day */}
        <Tilt3DCard maxTilt={12} scale={1.02}>
          <div className="p-6 rounded-3xl bg-slate-900/70 border border-slate-800 space-y-3 flex flex-col justify-between h-full shadow-lg">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 text-[11px] font-semibold">
                <BookOpenCheck className="w-3.5 h-3.5" /> GATE Question of the Day
              </div>
              <h4 className="text-base font-bold text-white">Process Synchronization</h4>
              <p className="text-xs text-slate-400">Operating Systems • GATE 2024 • 2 Marks</p>
            </div>
            <NavLink
              to="/gate"
              className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs text-center border border-slate-700 transition-colors block"
            >
              Attempt GATE PYQ
            </NavLink>
          </div>
        </Tilt3DCard>

        {/* Interview QOTD */}
        <Tilt3DCard maxTilt={12} scale={1.02}>
          <div className="p-6 rounded-3xl bg-slate-900/70 border border-slate-800 space-y-3 flex flex-col justify-between h-full shadow-lg">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-purple-500/10 text-purple-400 text-[11px] font-semibold">
                <Bot className="w-3.5 h-3.5" /> Interview Question of the Day
              </div>
              <h4 className="text-base font-bold text-white">useMemo vs useCallback</h4>
              <p className="text-xs text-slate-400">React • Technical • Intermediate</p>
            </div>
            <NavLink
              to="/interview"
              className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs text-center border border-slate-700 transition-colors block"
            >
              Start AI Interview
            </NavLink>
          </div>
        </Tilt3DCard>
      </div>
    </div>
  );
}
