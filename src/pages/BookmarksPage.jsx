import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Bookmark, Trash2, ArrowRight, Layers, GraduationCap, Briefcase, Code2, BookOpenCheck } from 'lucide-react';
import { useBookmarks } from '../context/BookmarkContext';

export default function BookmarksPage() {
  const { bookmarks, toggleBookmark } = useBookmarks();
  const [filterType, setFilterType] = useState('all');

  const filtered = filterType === 'all' ? bookmarks : bookmarks.filter((b) => b.type === filterType);

  const getIcon = (type) => {
    switch (type) {
      case 'course': return GraduationCap;
      case 'internship': return Briefcase;
      case 'api': return Layers;
      case 'coding': return Code2;
      case 'gate': return BookOpenCheck;
      default: return Bookmark;
    }
  };

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">My Universal Bookmarks</h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Access all your saved courses, internships, free APIs, coding problems, and GATE questions in one place.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto text-xs pb-1 scrollbar-none">
        {['all', 'course', 'internship', 'api', 'coding', 'gate'].map((t) => (
          <button
            key={t}
            onClick={() => setFilterType(t)}
            className={`px-3.5 py-1.5 rounded-xl capitalize font-medium shrink-0 transition-colors ${
              filterType === t
                ? 'bg-accent-500 text-white shadow-md'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.length === 0 ? (
          <div className="col-span-full text-center py-20 text-slate-500 text-sm">
            No bookmarked items found in this category.
          </div>
        ) : (
          filtered.map((item) => {
            const Icon = getIcon(item.type);
            return (
              <div
                key={item.id}
                className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="p-2 rounded-xl bg-accent-500/10 text-accent-400 border border-accent-500/20">
                      <Icon className="w-4 h-4" />
                    </div>
                    <button
                      onClick={() => toggleBookmark(item)}
                      className="p-2 rounded-xl bg-slate-950 text-slate-400 hover:text-rose-400 border border-slate-800 transition-colors"
                      title="Remove Bookmark"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <h3 className="font-bold text-white text-base leading-snug">{item.title}</h3>
                  <p className="text-xs text-slate-400 capitalize">{item.category}</p>
                </div>

                <NavLink
                  to={`/${item.type === 'api' ? 'apis' : item.type === 'course' ? 'courses' : item.type === 'internship' ? 'internships' : item.type === 'coding' ? 'coding' : 'gate'}`}
                  className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs text-center border border-slate-700 transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>Open Resource</span>
                  <ArrowRight className="w-4 h-4" />
                </NavLink>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
