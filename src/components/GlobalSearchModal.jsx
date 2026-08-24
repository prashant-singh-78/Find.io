import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, GraduationCap, Briefcase, Layers, Code2, BookOpenCheck, Bot, ArrowRight } from 'lucide-react';
import { COURSES, INTERNSHIPS, FREE_APIS, CODING_PROBLEMS, GATE_PYQS, INTERVIEW_QUESTIONS } from '../data/mockData';

export default function GlobalSearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        isOpen ? onClose() : null;
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Search indexing
  const results = [];
  if (query.trim().length > 0) {
    const q = query.toLowerCase();

    if (category === 'all' || category === 'courses') {
      COURSES.filter((c) => c.title.toLowerCase().includes(q) || c.category.toLowerCase().includes(q)).forEach((c) =>
        results.push({ id: c.id, title: c.title, subtitle: `Course • ${c.category}`, link: '/courses', icon: GraduationCap })
      );
    }
    if (category === 'all' || category === 'internships') {
      INTERNSHIPS.filter((i) => i.role.toLowerCase().includes(q) || i.company.toLowerCase().includes(q)).forEach((i) =>
        results.push({ id: i.id, title: `${i.role} at ${i.company}`, subtitle: `Internship • ${i.stipend}`, link: '/internships', icon: Briefcase })
      );
    }
    if (category === 'all' || category === 'apis') {
      FREE_APIS.filter((a) => a.name.toLowerCase().includes(q) || a.category.toLowerCase().includes(q)).forEach((a) =>
        results.push({ id: a.id, title: a.name, subtitle: `API • ${a.provider}`, link: '/apis', icon: Layers })
      );
    }
    if (category === 'all' || category === 'coding') {
      CODING_PROBLEMS.filter((p) => p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)).forEach((p) =>
        results.push({ id: p.id, title: p.title, subtitle: `Coding • ${p.difficulty} (${p.category})`, link: '/coding', icon: Code2 })
      );
    }
    if (category === 'all' || category === 'gate') {
      GATE_PYQS.filter((g) => g.subject.toLowerCase().includes(q) || g.topic.toLowerCase().includes(q)).forEach((g) =>
        results.push({ id: g.id, title: `${g.subject} - ${g.topic}`, subtitle: `GATE ${g.year} PYQ`, link: '/gate', icon: BookOpenCheck })
      );
    }
    if (category === 'all' || category === 'interview') {
      INTERVIEW_QUESTIONS.filter((qst) => qst.question.toLowerCase().includes(q) || qst.skill.toLowerCase().includes(q)).forEach((qst) =>
        results.push({ id: qst.id, title: qst.question, subtitle: `Interview • ${qst.skill}`, link: '/interview', icon: Bot })
      );
    }
  }

  const handleSelect = (link) => {
    onClose();
    navigate(link);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-start justify-center pt-16 sm:pt-24 px-4 animate-in fade-in duration-200">
      <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
        {/* Search Header */}
        <div className="p-4 border-b border-slate-800 flex items-center gap-3">
          <Search className="w-5 h-5 text-accent-400 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search across courses, internships, APIs, coding, GATE & AI tools..."
            className="w-full bg-transparent text-white placeholder-slate-500 focus:outline-none text-base font-medium"
            autoFocus
          />
          {query && (
            <button onClick={() => setQuery('')} className="p-1 text-slate-500 hover:text-slate-300">
              <X className="w-4 h-4" />
            </button>
          )}
          <button onClick={onClose} className="p-1 rounded-lg bg-slate-800 text-slate-400 hover:text-white text-xs px-2 py-1">
            ESC
          </button>
        </div>

        {/* Category Filters */}
        <div className="px-4 py-2 bg-slate-950/50 border-b border-slate-800 flex items-center gap-2 overflow-x-auto text-xs scrollbar-none">
          {['all', 'courses', 'internships', 'apis', 'coding', 'gate', 'interview'].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3 py-1 rounded-full font-medium capitalize transition-colors ${
                category === cat ? 'bg-accent-500 text-white' : 'bg-slate-800/80 text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Results */}
        <div className="p-3 overflow-y-auto divide-y divide-slate-800/50 min-h-[220px]">
          {query.trim().length === 0 ? (
            <div className="text-center py-10 text-slate-500 text-xs">
              <p>Type keywords to search across <span className="text-accent-400 font-semibold">1,000+</span> learning and career assets.</p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {['React', 'DSA', 'FastAPI', 'Gate OS', 'Stripe', 'Gemini API'].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setQuery(tag)}
                    className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="text-center py-10 text-slate-400 text-sm">
              No matching resources found for "<span className="text-white font-medium">{query}</span>"
            </div>
          ) : (
            results.map((res) => {
              const Icon = res.icon;
              return (
                <button
                  key={`${res.id}-${res.link}`}
                  onClick={() => handleSelect(res.link)}
                  className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-slate-800/60 transition-colors text-left group"
                >
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className="p-2.5 rounded-xl bg-accent-500/10 text-accent-400 border border-accent-500/20 group-hover:bg-accent-500 group-hover:text-white transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-sm font-semibold text-white group-hover:text-accent-400 transition-colors truncate">
                        {res.title}
                      </p>
                      <p className="text-xs text-slate-400 truncate">{res.subtitle}</p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-accent-400 group-hover:translate-x-1 transition-all shrink-0 ml-2" />
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
