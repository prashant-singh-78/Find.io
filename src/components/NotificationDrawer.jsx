import React, { useState } from 'react';
import { X, Bell, CheckCheck, Trash2, Sliders, Briefcase, GraduationCap, Code2, BookOpenCheck } from 'lucide-react';
import { useNotifications } from '../context/NotificationContext';

export default function NotificationDrawer({ isOpen, onClose }) {
  const { notifications, markAllAsRead, clearAll } = useNotifications();
  const [tab, setTab] = useState('all');

  if (!isOpen) return null;

  const filtered = tab === 'all' ? notifications : notifications.filter((n) => n.category === tab);

  const getIcon = (cat) => {
    switch (cat) {
      case 'internship': return Briefcase;
      case 'course': return GraduationCap;
      case 'coding': return Code2;
      case 'gate': return BookOpenCheck;
      default: return Bell;
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex justify-end animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-slate-900 border-l border-slate-800 h-full flex flex-col shadow-2xl">
        {/* Header */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-accent-400" />
            <h3 className="font-bold text-white text-base">Notifications</h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={markAllAsRead}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 text-xs flex items-center gap-1"
              title="Mark all as read"
            >
              <CheckCheck className="w-4 h-4 text-emerald-400" />
            </button>
            <button
              onClick={clearAll}
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 text-xs"
              title="Clear all"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            <button onClick={onClose} className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="px-4 py-2 bg-slate-950/60 border-b border-slate-800 flex items-center gap-2 overflow-x-auto text-xs">
          {['all', 'internship', 'coding', 'gate', 'course'].map((c) => (
            <button
              key={c}
              onClick={() => setTab(c)}
              className={`px-3 py-1 rounded-full capitalize font-medium transition-colors ${
                tab === c ? 'bg-accent-500 text-white' : 'bg-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* List */}
        <div className="p-4 overflow-y-auto flex-1 divide-y divide-slate-800/60 space-y-3">
          {filtered.length === 0 ? (
            <div className="text-center py-16 text-slate-500 text-sm">
              No notifications found in this category.
            </div>
          ) : (
            filtered.map((n) => {
              const Icon = getIcon(n.category);
              return (
                <div
                  key={n.id}
                  className={`pt-3 first:pt-0 flex items-start gap-3 p-3 rounded-2xl transition-colors ${
                    n.unread ? 'bg-accent-500/5 border border-accent-500/20' : 'hover:bg-slate-800/40'
                  }`}
                >
                  <div className="p-2 rounded-xl bg-accent-500/10 text-accent-400 shrink-0 mt-0.5">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-bold text-white">{n.title}</p>
                      <span className="text-[10px] text-slate-500">{n.time}</span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">{n.message}</p>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
