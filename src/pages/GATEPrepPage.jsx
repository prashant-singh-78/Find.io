import React, { useState } from 'react';
import {
  BookOpenCheck,
  ExternalLink,
  Sparkles,
  Flame,
  Globe,
  Star,
  CheckCircle2,
  BookOpen,
  Award,
  Layers,
  Search,
  Bookmark,
  Clock,
  ArrowRight,
  ShieldCheck,
  Cpu,
  Database,
  Network,
  Binary,
  Calculator,
  Terminal,
} from 'lucide-react';
import { useNotifications } from '../context/NotificationContext';
import { useBookmarks } from '../context/BookmarkContext';

export default function GATEPrepPage() {
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('topics'); // 'topics' | 'portals' | 'live'
  const { addToast } = useNotifications();
  const { isBookmarked, toggleBookmark } = useBookmarks();

  const featuredPlatform = {
    name: 'PracticePaper GATE CSE Topic-Wise PYQs',
    url: 'https://practicepaper.in/gate-cse/topic-wise-practice-of-gate-cse-previous-year-papers',
    badge: '🔥 BEST FOR TOPIC-WISE GATE CS PRACTICE',
    rating: 4.95,
    students: '150,000+ GATE Aspirants',
    description:
      'Comprehensive topic-wise practice of GATE CSE previous year papers (2015-2025). Practice question-by-question with step-by-step solutions, mark breakdowns, and instant feedback.',
    features: [
      'Topic-Wise & Subject-Wise Organization',
      'Previous 20+ Years Solved Papers',
      '100% Free Practice Questions',
      'Official Answer Keys & Explanations',
    ],
  };

  const gateSubjects = [
    {
      id: 'sub_os',
      name: 'Operating Systems',
      icon: Cpu,
      pyqCount: '240+ Questions',
      color: 'from-blue-500 to-indigo-600',
      link: 'https://practicepaper.in/gate-cse/topic-wise-practice-of-gate-cse-previous-year-papers',
      topics: [
        { name: 'Process Synchronization', link: 'https://practicepaper.in/gate-cse/topic-wise-practice-of-gate-cse-previous-year-papers' },
        { name: 'CPU Scheduling', link: 'https://practicepaper.in/gate-cse/topic-wise-practice-of-gate-cse-previous-year-papers' },
        { name: 'Virtual Memory & Paging', link: 'https://practicepaper.in/gate-cse/topic-wise-practice-of-gate-cse-previous-year-papers' },
        { name: 'Deadlocks', link: 'https://practicepaper.in/gate-cse/topic-wise-practice-of-gate-cse-previous-year-papers' },
      ],
    },
    {
      id: 'sub_algo',
      name: 'Algorithms & Data Structures',
      icon: Terminal,
      pyqCount: '310+ Questions',
      color: 'from-emerald-500 to-teal-600',
      link: 'https://practicepaper.in/gate-cse/topic-wise-practice-of-gate-cse-previous-year-papers',
      topics: [
        { name: 'Dynamic Programming', link: 'https://practicepaper.in/gate-cse/topic-wise-practice-of-gate-cse-previous-year-papers' },
        { name: 'Graph Algorithms & BFS/DFS', link: 'https://practicepaper.in/gate-cse/topic-wise-practice-of-gate-cse-previous-year-papers' },
        { name: 'Sorting & Searching', link: 'https://practicepaper.in/gate-cse/topic-wise-practice-of-gate-cse-previous-year-papers' },
        { name: 'Trees & Heaps', link: 'https://practicepaper.in/gate-cse/topic-wise-practice-of-gate-cse-previous-year-papers' },
      ],
    },
    {
      id: 'sub_dbms',
      name: 'Database Management Systems (DBMS)',
      icon: Database,
      pyqCount: '210+ Questions',
      color: 'from-purple-500 to-violet-600',
      link: 'https://practicepaper.in/gate-cse/topic-wise-practice-of-gate-cse-previous-year-papers',
      topics: [
        { name: 'Normalization & BCNF', link: 'https://practicepaper.in/gate-cse/topic-wise-practice-of-gate-cse-previous-year-papers' },
        { name: 'Transactions & Concurrency', link: 'https://practicepaper.in/gate-cse/topic-wise-practice-of-gate-cse-previous-year-papers' },
        { name: 'SQL Queries & Relational Algebra', link: 'https://practicepaper.in/gate-cse/topic-wise-practice-of-gate-cse-previous-year-papers' },
        { name: 'Indexing & B+ Trees', link: 'https://practicepaper.in/gate-cse/topic-wise-practice-of-gate-cse-previous-year-papers' },
      ],
    },
    {
      id: 'sub_cn',
      name: 'Computer Networks',
      icon: Network,
      pyqCount: '220+ Questions',
      color: 'from-cyan-500 to-blue-600',
      link: 'https://practicepaper.in/gate-cse/topic-wise-practice-of-gate-cse-previous-year-papers',
      topics: [
        { name: 'TCP/IP Header & Flow Control', link: 'https://practicepaper.in/gate-cse/topic-wise-practice-of-gate-cse-previous-year-papers' },
        { name: 'IP Subnetting & Routing', link: 'https://practicepaper.in/gate-cse/topic-wise-practice-of-gate-cse-previous-year-papers' },
        { name: 'Data Link Layer & CSMA/CD', link: 'https://practicepaper.in/gate-cse/topic-wise-practice-of-gate-cse-previous-year-papers' },
        { name: 'Application Layer (DNS/HTTP)', link: 'https://practicepaper.in/gate-cse/topic-wise-practice-of-gate-cse-previous-year-papers' },
      ],
    },
    {
      id: 'sub_toc',
      name: 'Theory of Computation (TOC)',
      icon: Binary,
      pyqCount: '195+ Questions',
      color: 'from-amber-500 to-orange-600',
      link: 'https://practicepaper.in/gate-cse/topic-wise-practice-of-gate-cse-previous-year-papers',
      topics: [
        { name: 'Regular Expressions & DFA', link: 'https://practicepaper.in/gate-cse/topic-wise-practice-of-gate-cse-previous-year-papers' },
        { name: 'Context-Free Languages & PDA', link: 'https://practicepaper.in/gate-cse/topic-wise-practice-of-gate-cse-previous-year-papers' },
        { name: 'Turing Machines & Decidability', link: 'https://practicepaper.in/gate-cse/topic-wise-practice-of-gate-cse-previous-year-papers' },
      ],
    },
    {
      id: 'sub_math',
      name: 'Engineering Mathematics',
      icon: Calculator,
      pyqCount: '280+ Questions',
      color: 'from-rose-500 to-pink-600',
      link: 'https://practicepaper.in/gate-cse/topic-wise-practice-of-gate-cse-previous-year-papers',
      topics: [
        { name: 'Linear Algebra & Eigenvalues', link: 'https://practicepaper.in/gate-cse/topic-wise-practice-of-gate-cse-previous-year-papers' },
        { name: 'Calculus & Limits', link: 'https://practicepaper.in/gate-cse/topic-wise-practice-of-gate-cse-previous-year-papers' },
        { name: 'Probability & Distributions', link: 'https://practicepaper.in/gate-cse/topic-wise-practice-of-gate-cse-previous-year-papers' },
        { name: 'Discrete Mathematics', link: 'https://practicepaper.in/gate-cse/topic-wise-practice-of-gate-cse-previous-year-papers' },
      ],
    },
  ];

  const gatePortals = [
    {
      id: 'port_pp',
      name: 'PracticePaper GATE CSE Portal',
      url: 'https://practicepaper.in/gate-cse/topic-wise-practice-of-gate-cse-previous-year-papers',
      category: 'Topic-Wise PYQs',
      rating: 4.95,
      desc: 'Official practicepaper.in portal for topic-wise GATE Computer Science past year questions and tests.',
    },
    {
      id: 'port_go',
      name: 'GATE Overflow Community',
      url: 'https://gateoverflow.in/',
      category: 'Q&A & Discussion',
      rating: 4.9,
      desc: 'Peer-reviewed GATE CS questions with detailed mathematical proofs and community discussions.',
    },
    {
      id: 'port_gfg_gate',
      name: 'GeeksforGeeks GATE CS Notes',
      url: 'https://www.geeksforgeeks.org/gate-cs-notes-gq/',
      category: 'Revision Notes',
      rating: 4.85,
      desc: 'Topic-wise short notes, formula sheets, and practice quizzes for GATE Computer Science.',
    },
    {
      id: 'port_nptel',
      name: 'NPTEL GATE Portal',
      url: 'https://gate.nptel.ac.in/',
      category: 'IIT Video Lectures',
      rating: 4.8,
      desc: 'Official video lectures and assignment questions prepared by IIT professors.',
    },
  ];

  const handleLaunchLink = (url, name) => {
    addToast('Opening GATE Resource 🚀', `Launching ${name}...`, 'info');
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const filteredSubjects = gateSubjects.filter((s) => {
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = selectedSubject === 'All' || s.name === selectedSubject;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto space-y-8">
      {/* Top Banner Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-400 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>GATE Computer Science PYQs & Topic Practice</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">GATE CSE Topic-Wise PYQs</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Master GATE CS previous year questions organized by subject and topic with instant solutions.
          </p>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex p-1 bg-slate-900 border border-slate-800 rounded-2xl text-xs font-semibold self-start md:self-auto">
          <button
            onClick={() => setActiveTab('topics')}
            className={`px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 ${
              activeTab === 'topics' ? 'bg-accent-500 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <BookOpenCheck className="w-4 h-4" />
            <span>Topic-Wise Practice</span>
          </button>
          <button
            onClick={() => setActiveTab('portals')}
            className={`px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 ${
              activeTab === 'portals' ? 'bg-accent-500 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Globe className="w-4 h-4" />
            <span>GATE Portals</span>
          </button>
          <button
            onClick={() => setActiveTab('live')}
            className={`px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 ${
              activeTab === 'live' ? 'bg-accent-500 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <BookOpen className="w-4 h-4 text-emerald-400" />
            <span>Live PracticePaper Embed</span>
          </button>
        </div>
      </div>

      {activeTab === 'topics' && (
        <>
          {/* Featured PracticePaper Banner Template */}
          <div className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-accent-950/60 via-slate-900 to-purple-950/40 border-2 border-accent-500/40 shadow-2xl overflow-hidden group hover:border-accent-400 transition-all">
            <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
              <BookOpenCheck className="w-64 h-64 text-accent-400" />
            </div>

            <div className="relative z-10 space-y-6 max-w-3xl">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-accent-500 text-white text-xs font-extrabold shadow-md flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 fill-current" /> {featuredPlatform.badge}
                </span>
                <span className="flex items-center gap-1 text-amber-400 text-xs font-bold">
                  <Star className="w-4 h-4 fill-current" /> {featuredPlatform.rating} / 5.0
                </span>
                <span className="text-xs text-slate-400 font-medium">({featuredPlatform.students})</span>
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight group-hover:text-accent-300 transition-colors">
                  {featuredPlatform.name}
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {featuredPlatform.description}
                </p>
              </div>

              {/* Key Features */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-xs">
                {featuredPlatform.features.map((feat, i) => (
                  <div key={i} className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center gap-2 text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="text-[11px] font-semibold">{feat}</span>
                  </div>
                ))}
              </div>

              {/* Big Launch Button */}
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => handleLaunchLink(featuredPlatform.url, featuredPlatform.name)}
                  className="px-8 py-4 rounded-2xl bg-accent-500 hover:bg-accent-400 text-white font-extrabold text-sm shadow-xl shadow-accent-500/25 transition-all flex items-center gap-2 group/main"
                >
                  <Globe className="w-5 h-5" />
                  <span>Start PracticePaper GATE PYQs Now</span>
                  <ArrowRight className="w-4 h-4 group-hover/main:translate-x-1 transition-transform" />
                </button>

                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" /> Direct Topic-Wise Practice Portal
                </span>
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <h3 className="font-bold text-white text-lg">GATE CSE Subjects & Topic Modules</h3>
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search subject (e.g. Operating Systems)..."
                className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2 pl-10 pr-4 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-accent-500"
              />
            </div>
          </div>

          {/* Subject Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSubjects.map((sub) => {
              const Icon = sub.icon;
              const bookmarked = isBookmarked(sub.id);

              return (
                <div
                  key={sub.id}
                  className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 hover:border-accent-500/40 transition-all flex flex-col justify-between space-y-4 group shadow-lg hover:-translate-y-1 duration-300"
                >
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${sub.color} flex items-center justify-center text-white shadow-md`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="font-bold text-white text-base group-hover:text-accent-400 transition-colors">
                            {sub.name}
                          </h3>
                          <span className="text-[11px] text-slate-400 font-medium">{sub.pyqCount}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => toggleBookmark({ id: sub.id, type: 'gate', title: sub.name, category: 'GATE Subject' })}
                        className={`p-2 rounded-xl border transition-colors ${
                          bookmarked ? 'bg-accent-500 text-white border-accent-400' : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                        }`}
                      >
                        <Bookmark className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Topic Shortcut Pills */}
                    <div className="space-y-2">
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                        Topic Shortcuts:
                      </span>
                      <div className="space-y-1.5">
                        {sub.topics.map((t) => (
                          <button
                            key={t.name}
                            onClick={() => handleLaunchLink(t.link, `${sub.name} - ${t.name}`)}
                            className="w-full p-2 rounded-xl bg-slate-950/80 hover:bg-accent-600 text-slate-300 hover:text-white border border-slate-800/80 text-xs text-left transition-colors flex items-center justify-between group/pill"
                          >
                            <span className="truncate">{t.name}</span>
                            <ExternalLink className="w-3.5 h-3.5 text-accent-400 group-hover/pill:text-white shrink-0 ml-1" />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Direct Launch Button */}
                  <div className="pt-3 border-t border-slate-800/80">
                    <button
                      onClick={() => handleLaunchLink(sub.link, `${sub.name} PracticePaper PYQs`)}
                      className="w-full py-3 rounded-2xl bg-accent-600 hover:bg-accent-500 text-white font-extrabold text-xs shadow-md shadow-accent-500/20 transition-all flex items-center justify-center gap-2 group/btn"
                    >
                      <span>Practice {sub.name.split(' ')[0]} PYQs</span>
                      <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* Portals Grid */}
      {activeTab === 'portals' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {gatePortals.map((port) => (
            <div key={port.id} className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-4 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="px-2.5 py-0.5 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-400 text-[10px] font-bold uppercase">
                  {port.category}
                </span>
                <h3 className="font-bold text-white text-lg">{port.name}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{port.desc}</p>
              </div>

              <button
                onClick={() => handleLaunchLink(port.url, port.name)}
                className="w-full py-3 rounded-2xl bg-accent-600 hover:bg-accent-500 text-white font-extrabold text-xs shadow-md flex items-center justify-center gap-2"
              >
                <span>Launch {port.name}</span>
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Live Embedded PracticePaper Tab */}
      {activeTab === 'live' && (
        <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-2xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <h3 className="font-bold text-white text-base flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-emerald-400" /> Embedded PracticePaper GATE CSE Portal
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">Solve topic-wise previous year papers directly inside SkillForge.</p>
            </div>

            <button
              onClick={() => handleLaunchLink(featuredPlatform.url, featuredPlatform.name)}
              className="px-4 py-2 rounded-xl bg-accent-600 hover:bg-accent-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md"
            >
              <span>Open in New Tab</span>
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>

          <div className="w-full h-[650px] rounded-2xl overflow-hidden border border-slate-800 bg-white">
            <iframe
              src={featuredPlatform.url}
              title="PracticePaper GATE CSE Topic-Wise PYQs"
              className="w-full h-full border-0"
              allow="accelerometer; ambient-light-sensor; camera; encrypted-media; geolocation; gyroscope; hid; microphone; midi; payment; usb; vr; xr-spatial-tracking"
              sandbox="allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"
            />
          </div>
        </div>
      )}
    </div>
  );
}
