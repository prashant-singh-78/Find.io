import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  Sun,
  Moon,
  Laptop,
  Palette,
  User,
  Settings,
  LogOut,
  Bell,
  Flame,
  Check,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useNotifications } from '../context/NotificationContext';

export default function Navbar({ onOpenNotifications }) {
  const { user, logout, isAuthenticated } = useAuth();
  const { mode, setMode, accent, setAccent, preset, applyPreset, ACCENT_COLORS, THEME_PRESETS } = useTheme();
  const { unreadCount } = useNotifications();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showThemeModal, setShowThemeModal] = useState(false);

  return (
    <header className="h-16 border-b border-slate-800 bg-slate-900/60 backdrop-blur-md sticky top-0 z-20 px-4 md:px-6 flex items-center justify-between">
      {/* Brand / Title Indicator */}
      <div className="flex items-center gap-3">
        <NavLink to="/" className="flex items-center gap-2 font-black text-lg text-white">
          <span className="bg-gradient-to-r from-accent-400 to-purple-400 bg-clip-text text-transparent">find.io</span>
        </NavLink>

        {/* Live System Status Indicator Pills */}
        <div className="hidden lg:flex items-center gap-2 text-[10px] font-bold">
          <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>850+ Live Coding Qs</span>
          </span>
          <span className="px-2.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
            <span>Gemini 3.6 Active</span>
          </span>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Theme & Palette Switcher Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowThemeModal(!showThemeModal)}
            className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800 transition-all flex items-center gap-1.5 text-xs font-semibold"
            title="Theme & Mode Selector"
          >
            <Palette className="w-4 h-4 text-accent-400" />
            <span className="hidden sm:inline capitalize">{preset.replace('-', ' ')}</span>
          </button>

          {showThemeModal && (
            <div className="absolute right-0 mt-2 w-64 p-4 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl z-50 space-y-4 animate-in fade-in duration-200">
              {/* Mode Selector */}
              <div>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Display Mode</p>
                <div className="grid grid-cols-3 gap-1.5 text-xs font-semibold">
                  <button
                    onClick={() => {
                      setMode('dark');
                      setShowThemeModal(false);
                    }}
                    className={`py-2 rounded-xl flex items-center justify-center gap-1.5 transition-all ${
                      mode === 'dark' ? 'bg-accent-600 text-white shadow-md' : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                    }`}
                  >
                    <Moon className="w-3.5 h-3.5" /> Dark
                  </button>

                  <button
                    onClick={() => {
                      setMode('light');
                      setShowThemeModal(false);
                    }}
                    className={`py-2 rounded-xl flex items-center justify-center gap-1.5 transition-all ${
                      mode === 'light' ? 'bg-accent-600 text-white shadow-md' : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                    }`}
                  >
                    <Sun className="w-3.5 h-3.5 text-amber-400" /> Light
                  </button>

                  <button
                    onClick={() => {
                      setMode('system');
                      setShowThemeModal(false);
                    }}
                    className={`py-2 rounded-xl flex items-center justify-center gap-1.5 transition-all ${
                      mode === 'system' ? 'bg-accent-600 text-white shadow-md' : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                    }`}
                  >
                    <Laptop className="w-3.5 h-3.5 text-cyan-400" /> Auto
                  </button>
                </div>
              </div>

              {/* Signature Classic Presets */}
              <div>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Signature Themes</p>
                <div className="space-y-1.5 text-xs">
                  {THEME_PRESETS.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => {
                        applyPreset(p.id);
                        setShowThemeModal(false);
                      }}
                      className={`w-full p-2.5 rounded-xl text-left font-bold transition-all flex items-center justify-between border ${
                        preset === p.id
                          ? 'bg-accent-600/20 border-accent-500 text-accent-300'
                          : 'bg-slate-950 border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800'
                      }`}
                    >
                      <span>{p.name}</span>
                      {preset === p.id && <Check className="w-4 h-4 text-accent-400" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Accent Color Palette */}
              <div>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Accent Highlights</p>
                <div className="grid grid-cols-6 gap-1.5">
                  {ACCENT_COLORS.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => {
                        setAccent(c.id);
                        setShowThemeModal(false);
                      }}
                      className={`h-7 rounded-lg flex items-center justify-center border transition-all ${
                        accent === c.id ? 'border-white scale-110 shadow-md' : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                      style={{ backgroundColor: c.hex }}
                      title={c.name}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Quick Mode Toggle Icon */}
        <button
          onClick={() => {
            if (mode === 'dark') setMode('light');
            else setMode('dark');
          }}
          className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800 transition-all"
          title={`Toggle Mode: currently ${mode.toUpperCase()}`}
        >
          {mode === 'dark' ? <Moon className="w-5 h-5 text-accent-400" /> : <Sun className="w-5 h-5 text-amber-400" />}
        </button>

        {/* Notification Bell */}
        <button
          onClick={onOpenNotifications}
          className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800 transition-all relative"
          title="Notifications"
        >
          <Bell className="w-5 h-5" />
          {unreadCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-accent-500 ring-4 ring-slate-900 animate-pulse" />
          )}
        </button>

        {/* User Profile Menu */}
        {isAuthenticated && user ? (
          <div className="relative">
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center gap-2 p-1 rounded-xl hover:bg-slate-800 transition-colors"
            >
              <img
                src={user.avatar}
                alt={user.name}
                className="w-8 h-8 rounded-full object-cover border-2 border-accent-500/40"
              />
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-56 p-2 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl z-50 divide-y divide-slate-800/60">
                <div className="p-3">
                  <p className="text-sm font-bold text-white truncate">{user.name}</p>
                  <p className="text-xs text-slate-400 truncate">{user.email}</p>
                  <div className="mt-2 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-accent-500/10 text-accent-400 border border-accent-500/20 text-[10px] font-semibold">
                    <Flame className="w-3 h-3" /> {user.codingProfile.streakDays} Day Streak
                  </div>
                </div>

                <div className="py-1">
                  <NavLink
                    to="/profile"
                    onClick={() => setShowProfileMenu(false)}
                    className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800/80 rounded-xl"
                  >
                    <User className="w-4 h-4 text-accent-400" /> View Profile
                  </NavLink>
                  <NavLink
                    to="/settings"
                    onClick={() => setShowProfileMenu(false)}
                    className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800/80 rounded-xl"
                  >
                    <Settings className="w-4 h-4 text-slate-400" /> Platform Settings
                  </NavLink>
                </div>

                <div className="pt-1">
                  <button
                    onClick={() => {
                      logout();
                      setShowProfileMenu(false);
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-rose-400 hover:bg-rose-500/10 rounded-xl transition-colors"
                  >
                    <LogOut className="w-4 h-4" /> Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <NavLink
            to="/auth"
            className="px-4 py-2 rounded-xl bg-accent-600 hover:bg-accent-500 text-white font-medium text-xs shadow-lg shadow-accent-500/20 transition-all"
          >
            Sign In
          </NavLink>
        )}
      </div>
    </header>
  );
}
