import React from 'react';
import {
  Settings,
  Palette,
  Bot,
  Sun,
  Moon,
  Laptop,
  CheckCircle2,
  Key,
  Sliders,
  Sparkles,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAI } from '../context/AIContext';
import { useNotifications } from '../context/NotificationContext';

export default function SettingsPage() {
  const { mode, setMode, accent, setAccent, preset, setPreset, ACCENT_COLORS, THEME_PRESETS } = useTheme();
  const { config, updateConfig, PROVIDERS } = useAI();
  const { addToast } = useNotifications();

  const activeProviderObj = PROVIDERS.find((p) => p.id === config.provider) || PROVIDERS[0];

  const handleSaveAIConfig = (e) => {
    e.preventDefault();
    addToast('Settings Saved!', 'AI Provider configuration updated.', 'info');
  };

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Platform Settings & Customization</h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">Configure theme aesthetics, color accents, and AI Provider service models.</p>
      </div>

      {/* Theme & Color System Card */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
        <h3 className="font-bold text-white text-base border-b border-slate-800 pb-3 flex items-center gap-2">
          <Palette className="w-5 h-5 text-accent-400" /> Theme & Accent Color System
        </h3>

        {/* Modes */}
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-slate-300">Appearance Mode</label>
          <div className="flex flex-wrap gap-3">
            {[
              { id: 'dark', name: 'Dark Mode', icon: Moon },
              { id: 'light', name: 'Light Mode', icon: Sun },
              { id: 'system', name: 'System Default', icon: Laptop },
            ].map((m) => {
              const Icon = m.icon;
              return (
                <button
                  key={m.id}
                  onClick={() => setMode(m.id)}
                  className={`px-4 py-2.5 rounded-2xl border text-xs font-bold flex items-center gap-2 transition-all ${
                    mode === m.id
                      ? 'bg-accent-500 text-white border-accent-400 shadow-md shadow-accent-500/20'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" /> {m.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Accent Colors */}
        <div className="space-y-2 pt-2">
          <label className="block text-xs font-semibold text-slate-300">Accent Palette</label>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            {ACCENT_COLORS.map((c) => (
              <button
                key={c.id}
                onClick={() => setAccent(c.id)}
                className={`p-3 rounded-2xl border text-left flex items-center justify-between transition-all ${
                  accent === c.id ? 'border-white bg-slate-950 shadow-lg scale-105' : 'border-slate-800 bg-slate-950/60 opacity-80 hover:opacity-100'
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full" style={{ backgroundColor: c.hex }} />
                  <span className="text-xs font-semibold text-white">{c.name}</span>
                </div>
                {accent === c.id && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
              </button>
            ))}
          </div>
        </div>

        {/* Preset Themes */}
        <div className="space-y-2 pt-2">
          <label className="block text-xs font-semibold text-slate-300">Preset Theme Palettes</label>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {THEME_PRESETS.map((p) => (
              <button
                key={p.id}
                onClick={() => setPreset(p.id)}
                className={`p-3 rounded-2xl border text-xs font-semibold text-left transition-all ${
                  preset === p.id ? 'border-accent-500 bg-slate-950 text-white shadow-md' : 'border-slate-800 bg-slate-950/60 text-slate-400 hover:text-white'
                }`}
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* AI Provider Configuration System Card */}
      <form onSubmit={handleSaveAIConfig} className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
        <h3 className="font-bold text-white text-base border-b border-slate-800 pb-3 flex items-center gap-2">
          <Bot className="w-5 h-5 text-accent-400" /> AI Service & LLM Provider Engine
        </h3>

        <div className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-300 mb-2">Active LLM Provider</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {PROVIDERS.map((p) => (
                <button
                  type="button"
                  key={p.id}
                  onClick={() => updateConfig({ provider: p.id, model: p.defaultModel })}
                  className={`p-3 rounded-2xl border text-left font-bold transition-all ${
                    config.provider === p.id
                      ? 'bg-accent-500 text-white border-accent-400 shadow-md shadow-accent-500/20'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {p.name}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div>
              <label className="block font-semibold text-slate-300 mb-1">Target Model</label>
              <select
                value={config.model}
                onChange={(e) => updateConfig({ model: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-accent-500"
              >
                {activeProviderObj.models.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-300 mb-1">API Key (Optional / Private)</label>
              <div className="relative">
                <Key className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                <input
                  type="password"
                  value={config.apiKey}
                  onChange={(e) => updateConfig({ apiKey: e.target.value })}
                  placeholder="Paste provider key (e.g. AIzaSy...)"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 pl-9 pr-3 text-xs text-white focus:outline-none focus:border-accent-500"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div>
              <label className="block font-semibold text-slate-300 mb-1">Temperature: {config.temperature}</label>
              <input
                type="range"
                min="0.0"
                max="1.0"
                step="0.1"
                value={config.temperature}
                onChange={(e) => updateConfig({ temperature: parseFloat(e.target.value) })}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg accent-accent-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-300 mb-1">Max Token Limit: {config.maxTokens}</label>
              <input
                type="range"
                min="512"
                max="4096"
                step="256"
                value={config.maxTokens}
                onChange={(e) => updateConfig({ maxTokens: parseInt(e.target.value) })}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg accent-accent-500"
              />
            </div>
          </div>
        </div>

        <div className="pt-4 flex justify-end">
          <button
            type="submit"
            className="px-6 py-3 rounded-2xl bg-accent-600 hover:bg-accent-500 text-white font-bold text-xs shadow-lg shadow-accent-500/20"
          >
            Save AI Provider Settings
          </button>
        </div>
      </form>
    </div>
  );
}
