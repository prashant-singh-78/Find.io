import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Home,
  GraduationCap,
  Briefcase,
  Layers,
  FileText,
  FileCheck,
  FileSpreadsheet,
  Code2,
  BookOpenCheck,
  Bot,
  Database,
  ShieldAlert,
  Settings,
  ChevronLeft,
  ChevronRight,
  Flame,
  User,
  Landmark,
  Grid,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Sidebar() {
  const { user } = useAuth();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/', label: 'Home', icon: Home },
    { path: '/courses', label: 'Courses', icon: GraduationCap },
    { path: '/internships', label: 'Internships', icon: Briefcase },
    { path: '/govt', label: 'Govt Schemes', icon: Landmark },
    { path: '/apis', label: 'Free API Hub', icon: Layers },
    { path: '/datasets', label: 'Universal Datasets', icon: Database },
    { path: '/resume-builder', label: 'Resume Builder', icon: FileText },
    { path: '/ats-analyzer', label: 'ATS Analyzer', icon: FileCheck },
    { path: '/doc-summarizer', label: 'Document AI', icon: FileSpreadsheet },
    { path: '/coding', label: 'Coding Practice', icon: Code2 },
    { path: '/gate', label: 'GATE PYQs', icon: BookOpenCheck },
    { path: '/interview', label: 'Interview AI', icon: Bot },
    { path: '/profile', label: 'Profile', icon: User },
    { path: '/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <>
      {/* Desktop & Tablet Sidebar */}
      <aside
        className={`hidden md:flex flex-col justify-between border-r border-slate-800 bg-slate-900/80 backdrop-blur-xl transition-all duration-300 z-30 sticky top-0 h-screen ${
          collapsed ? 'w-20' : 'w-64'
        }`}
      >
        <div>
          {/* Logo & Toggle Header */}
          <div className="flex items-center justify-between h-16 px-4 border-b border-slate-800">
            {!collapsed && (
              <NavLink to="/dashboard" className="flex items-center gap-2.5 font-bold text-xl tracking-tight text-white">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-accent-600 to-accent-400 flex items-center justify-center text-white shadow-lg shadow-accent-500/20">
                  <Flame className="w-5 h-5" />
                </div>
                <span>find<span className="text-accent-500">.io</span></span>
              </NavLink>
            )}

            {collapsed && (
              <NavLink to="/dashboard" className="mx-auto">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-accent-600 to-accent-400 flex items-center justify-center text-white shadow-lg shadow-accent-500/20">
                  <Flame className="w-5 h-5" />
                </div>
              </NavLink>
            )}

            <button
              onClick={() => setCollapsed(!collapsed)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {collapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="p-3 space-y-1 overflow-y-auto max-h-[calc(100vh-140px)]">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 group ${
                    isActive
                      ? 'bg-accent-500/15 text-accent-400 border border-accent-500/30 font-semibold shadow-sm'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  }`}
                  title={collapsed ? item.label : undefined}
                >
                  <Icon className={`w-5 h-5 shrink-0 transition-transform group-hover:scale-110 ${isActive ? 'text-accent-400' : 'text-slate-400'}`} />
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* User Quick Pill Footer */}
        {!collapsed && user && (
          <div className="p-3 border-t border-slate-800/80">
            <div className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-800/50 border border-slate-700/50">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-9 h-9 rounded-full object-cover border border-accent-500/40"
              />
              <div className="overflow-hidden">
                <p className="text-xs font-semibold text-white truncate">{user.name}</p>
                <p className="text-[11px] text-accent-400 font-medium">🔥 {user.codingProfile?.streakDays || 1} Day Streak</p>
              </div>
            </div>
          </div>
        )}
      </aside>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-slate-900/95 backdrop-blur-xl border-t border-slate-800 flex items-center justify-around z-40 px-2">
        <NavLink to="/dashboard" className={({ isActive }) => `p-2 rounded-lg flex flex-col items-center gap-1 ${isActive ? 'text-accent-400 font-bold' : 'text-slate-400'}`}>
          <LayoutDashboard className="w-5 h-5" />
          <span className="text-[10px]">Dashboard</span>
        </NavLink>

        <NavLink to="/courses" className={({ isActive }) => `p-2 rounded-lg flex flex-col items-center gap-1 ${isActive ? 'text-accent-400 font-bold' : 'text-slate-400'}`}>
          <GraduationCap className="w-5 h-5" />
          <span className="text-[10px]">Courses</span>
        </NavLink>

        <NavLink to="/coding" className={({ isActive }) => `p-2 rounded-lg flex flex-col items-center gap-1 ${isActive ? 'text-accent-400 font-bold' : 'text-slate-400'}`}>
          <Code2 className="w-5 h-5" />
          <span className="text-[10px]">Coding</span>
        </NavLink>

        <NavLink to="/resume-builder" className={({ isActive }) => `p-2 rounded-lg flex flex-col items-center gap-1 ${isActive ? 'text-accent-400 font-bold' : 'text-slate-400'}`}>
          <FileText className="w-5 h-5" />
          <span className="text-[10px]">Resume</span>
        </NavLink>

        <button
          onClick={() => setShowMobileMenu(true)}
          className="p-2 rounded-lg flex flex-col items-center gap-1 text-slate-400 hover:text-white"
        >
          <Grid className="w-5 h-5 text-accent-400" />
          <span className="text-[10px]">All Tools</span>
        </button>
      </nav>

      {/* Slide-Up Mobile Tools Menu Drawer */}
      {showMobileMenu && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex flex-col justify-end animate-in fade-in duration-200 md:hidden">
          <div className="bg-slate-900 border-t border-slate-800 rounded-t-3xl p-6 space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="font-bold text-white text-base flex items-center gap-2">
                <Grid className="w-5 h-5 text-accent-400" /> All Platform Tools & Modules
              </span>
              <button
                onClick={() => setShowMobileMenu(false)}
                className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-xs">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() => setShowMobileMenu(false)}
                    className={`p-3 rounded-2xl border font-bold flex items-center gap-2.5 transition-all ${
                      isActive
                        ? 'bg-accent-600/20 border-accent-500 text-accent-300'
                        : 'bg-slate-950 border-slate-800 text-slate-300 hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4 text-accent-400 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </NavLink>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
