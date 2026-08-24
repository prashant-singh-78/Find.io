import React, { useState } from 'react';
import {
  Code2,
  ExternalLink,
  Sparkles,
  Flame,
  Globe,
  Star,
  CheckCircle2,
  BookOpen,
  Terminal,
  Zap,
  Layers,
  Search,
  Bookmark,
  Play,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { useNotifications } from '../context/NotificationContext';
import { useBookmarks } from '../context/BookmarkContext';

export default function CodingPracticePage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('platforms'); // 'platforms' | 'w3embed'
  const { addToast } = useNotifications();
  const { isBookmarked, toggleBookmark } = useBookmarks();

  const codingPlatforms = [
    {
      id: 'plat_w3',
      name: 'W3Schools Online Coding & Tutorials',
      url: 'https://www.w3schools.com/',
      featured: true,
      logo: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=400',
      badge: '🔥 RECOMMENDED FOR STUDENTS',
      category: 'Web & Programming',
      rating: 4.9,
      students: '70M+ Monthly Learners',
      description:
        'The world\'s largest web developer site. Practice HTML, CSS, JavaScript, Python, C++, Java, SQL, and DSA with instant try-it-yourself online editors and step-by-step interactive tutorials.',
      topics: [
        { title: 'Python Practice', link: 'https://www.w3schools.com/python/' },
        { title: 'JavaScript Editor', link: 'https://www.w3schools.com/js/' },
        { title: 'SQL Playground', link: 'https://www.w3schools.com/sql/' },
        { title: 'HTML & CSS', link: 'https://www.w3schools.com/html/' },
        { title: 'C++ Tutorials', link: 'https://www.w3schools.com/cpp/' },
        { title: 'Java Basics', link: 'https://www.w3schools.com/java/' },
      ],
      features: ['Try-It-Yourself Code Editor', 'Zero Setup Required', 'Free Certificates', 'Beginner to Advanced'],
    },
    {
      id: 'plat_leetcode',
      name: 'LeetCode Interview Practice',
      url: 'https://leetcode.com/',
      featured: false,
      logo: 'https://images.unsplash.com/photo-1516116211223-48a989688656?auto=format&fit=crop&q=80&w=400',
      badge: 'FAANG INTERVIEWS',
      category: 'DSA & Algorithms',
      rating: 4.8,
      students: '10M+ Engineers',
      description:
        'Over 3,000+ coding problems covering Data Structures, Dynamic Programming, System Design, and company-tagged interview question sets.',
      topics: [
        { title: 'Top 150 Interview Qs', link: 'https://leetcode.com/problem-list/top-interview-questions/' },
        { title: 'Algorithm Contests', link: 'https://leetcode.com/contest/' },
      ],
      features: ['Multi-language Support', 'Global Leaderboards', 'Mock Interview Mode'],
    },
    {
      id: 'plat_gfg',
      name: 'GeeksforGeeks Coding Hub',
      url: 'https://www.geeksforgeeks.org/',
      featured: false,
      logo: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=400',
      badge: 'CS FOUNDATION',
      category: 'Computer Science',
      rating: 4.85,
      students: '25M+ Students',
      description:
        'Comprehensive computer science portal offering articles, coding practice IDE, GATE preparation notes, and company interview experiences.',
      topics: [
        { title: 'DSA Self Paced', link: 'https://www.geeksforgeeks.org/data-structures/' },
        { title: 'Practice Problems', link: 'https://practice.geeksforgeeks.org/' },
      ],
      features: ['Detailed Explanations', 'Topic-wise PYQs', 'Company Tags'],
    },
    {
      id: 'plat_hackerrank',
      name: 'HackerRank Skill Certification',
      url: 'https://www.hackerrank.com/',
      featured: false,
      logo: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=400',
      badge: 'SKILL BADGES',
      category: 'Skills & Certifications',
      rating: 4.75,
      students: '18M+ Developers',
      description:
        'Practice coding skills, earn verified skill certificates in Problem Solving, Python, React, and SQL, and get matched with recruiters.',
      topics: [
        { title: 'Problem Solving', link: 'https://www.hackerrank.com/domains/python' },
        { title: 'Skill Certifications', link: 'https://www.hackerrank.com/skills-verification' },
      ],
      features: ['Verified Badges', 'Company Assessments', 'Domain Tracks'],
    },
    {
      id: 'plat_freecodecamp',
      name: 'freeCodeCamp Full-Stack',
      url: 'https://www.freecodecamp.org/',
      featured: false,
      logo: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&q=80&w=400',
      badge: '100% FREE',
      category: 'Project-Based Learning',
      rating: 4.9,
      students: '40M+ Learners',
      description:
        'Build real-world full-stack web applications, responsive designs, algorithms, and microservices while earning 100% free certifications.',
      topics: [
        { title: 'Responsive Web Design', link: 'https://www.freecodecamp.org/learn/2022/responsive-web-design/' },
        { title: 'JS Algorithms', link: 'https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures-v8/' },
      ],
      features: ['Hands-on Projects', 'Active Community', 'Free Certificates'],
    },
    {
      id: 'plat_codechef',
      name: 'CodeChef Competitive Arena',
      url: 'https://www.codechef.com/',
      featured: false,
      logo: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=400',
      badge: 'CONTESTS & RATINGS',
      category: 'Competitive Programming',
      rating: 4.7,
      students: '5M+ Programmers',
      description:
        'Host of weekly star-rated coding contests, starter challenges, and algorithmic problem sets for competitive programmers.',
      topics: [
        { title: 'Starters Contest', link: 'https://www.codechef.com/contests' },
        { title: 'Practice Problems', link: 'https://www.codechef.com/practice' },
      ],
      features: ['Star Rating System', 'Live Leaderboards', 'Discussion Forums'],
    },
  ];

  const categories = ['All', 'Web & Programming', 'DSA & Algorithms', 'Computer Science', 'Skills & Certifications', 'Project-Based Learning'];

  const filteredPlatforms = codingPlatforms.filter((p) => {
    const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleLaunchPlatform = (url, name) => {
    addToast('Opening Platform 🚀', `Launching ${name} in a new tab...`, 'info');
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto space-y-8">
      {/* Top Banner Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-400 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Coding & Practice Hub</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Coding Practice Platforms</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Access world-class coding environments, W3Schools tutorials, algorithm arenas, and live try-it-yourself code editors.
          </p>
        </div>

        {/* Action Tabs */}
        <div className="flex p-1 bg-slate-900 border border-slate-800 rounded-2xl text-xs font-semibold self-start md:self-auto">
          <button
            onClick={() => setActiveTab('platforms')}
            className={`px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 ${
              activeTab === 'platforms' ? 'bg-accent-500 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Globe className="w-4 h-4" />
            <span>All Platforms</span>
          </button>
          <button
            onClick={() => setActiveTab('w3embed')}
            className={`px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 ${
              activeTab === 'w3embed' ? 'bg-accent-500 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Terminal className="w-4 h-4 text-amber-400" />
            <span>Live W3Schools Editor</span>
          </button>
        </div>
      </div>

      {activeTab === 'platforms' && (
        <>
          {/* Featured W3Schools Hero Banner Template */}
          {codingPlatforms[0] && (
            <div className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-emerald-950/60 via-slate-900 to-accent-950/40 border-2 border-emerald-500/40 shadow-2xl overflow-hidden group hover:border-emerald-400 transition-all">
              <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                <Code2 className="w-64 h-64 text-emerald-400" />
              </div>

              <div className="relative z-10 space-y-6 max-w-3xl">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-3 py-1 rounded-full bg-emerald-500 text-slate-950 text-xs font-extrabold shadow-md flex items-center gap-1.5">
                    <Flame className="w-3.5 h-3.5 fill-current" /> {codingPlatforms[0].badge}
                  </span>
                  <span className="flex items-center gap-1 text-amber-400 text-xs font-bold">
                    <Star className="w-4 h-4 fill-current" /> {codingPlatforms[0].rating} / 5.0
                  </span>
                  <span className="text-xs text-slate-400 font-medium">({codingPlatforms[0].students})</span>
                </div>

                <div className="space-y-2">
                  <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight group-hover:text-emerald-300 transition-colors">
                    {codingPlatforms[0].name}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {codingPlatforms[0].description}
                  </p>
                </div>

                {/* Topics Quick Access Shortcuts */}
                <div className="space-y-2">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                    Quick Practice Shortcuts:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {codingPlatforms[0].topics.map((topic) => (
                      <button
                        key={topic.title}
                        onClick={() => handleLaunchPlatform(topic.link, topic.title)}
                        className="px-3 py-1.5 rounded-xl bg-slate-950/80 hover:bg-emerald-600 text-slate-200 hover:text-white border border-slate-800 text-xs font-semibold transition-all flex items-center gap-1.5 group/btn shadow-sm"
                      >
                        <span>{topic.title}</span>
                        <ExternalLink className="w-3 h-3 text-emerald-400 group-hover/btn:text-white" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Big Launch Button */}
                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    onClick={() => handleLaunchPlatform('https://www.w3schools.com/', 'W3Schools Official Platform')}
                    className="px-8 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm shadow-xl shadow-emerald-500/25 transition-all flex items-center gap-2 group/main"
                  >
                    <Globe className="w-5 h-5" />
                    <span>Open W3Schools Platform Now</span>
                    <ArrowRight className="w-4 h-4 group-hover/main:translate-x-1 transition-transform" />
                  </button>

                  <span className="text-xs text-slate-400 flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" /> Free Try-It-Yourself Code Playground
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Search & Category Filter Pills */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <h3 className="font-bold text-white text-lg">Curated Developer Platforms</h3>
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search platform (e.g. W3Schools, LeetCode)..."
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2 pl-10 pr-4 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-accent-500"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto text-xs pb-1 scrollbar-none">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-xl font-medium shrink-0 transition-colors ${
                    selectedCategory === cat
                      ? 'bg-accent-500 text-white shadow-md'
                      : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Platform Templates Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPlatforms.map((plat) => {
              const bookmarked = isBookmarked(plat.id);
              return (
                <div
                  key={plat.id}
                  className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 hover:border-accent-500/40 transition-all flex flex-col justify-between space-y-4 group shadow-lg hover:-translate-y-1 duration-300"
                >
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <img
                          src={plat.logo}
                          alt={plat.name}
                          className="w-12 h-12 rounded-2xl object-cover border border-slate-700 shadow-md"
                        />
                        <div>
                          <span className="px-2 py-0.5 rounded bg-accent-500/10 border border-accent-500/20 text-accent-400 text-[10px] font-bold">
                            {plat.category}
                          </span>
                          <h3 className="font-bold text-white text-base mt-1 group-hover:text-accent-400 transition-colors line-clamp-1">
                            {plat.name}
                          </h3>
                        </div>
                      </div>

                      <button
                        onClick={() => toggleBookmark({ id: plat.id, type: 'coding', title: plat.name, category: plat.category })}
                        className={`p-2 rounded-xl border transition-colors ${
                          bookmarked ? 'bg-accent-500 text-white border-accent-400' : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                        }`}
                      >
                        <Bookmark className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                      {plat.description}
                    </p>

                    {/* Features List */}
                    <div className="space-y-1 text-xs">
                      {plat.features.map((feat, i) => (
                        <div key={i} className="flex items-center gap-1.5 text-slate-300 text-[11px]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Direct Launch Button */}
                  <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
                    <button
                      onClick={() => handleLaunchPlatform(plat.url, plat.name)}
                      className="w-full py-3 rounded-2xl bg-accent-600 hover:bg-accent-500 text-white font-extrabold text-xs shadow-md shadow-accent-500/20 transition-all flex items-center justify-center gap-2 group/launch"
                    >
                      <span>Practice on {plat.name.split(' ')[0]}</span>
                      <ExternalLink className="w-4 h-4 group-hover/launch:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* Embedded Live W3Schools Web Sandbox Tab */}
      {activeTab === 'w3embed' && (
        <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-2xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <h3 className="font-bold text-white text-base flex items-center gap-2">
                <Terminal className="w-5 h-5 text-emerald-400" /> Embedded W3Schools Live Interactive Editor
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">Practice code directly inside SkillForge or open official platform.</p>
            </div>

            <button
              onClick={() => handleLaunchPlatform('https://www.w3schools.com/', 'W3Schools Full Portal')}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md"
            >
              <span>Open W3Schools in New Tab</span>
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>

          <div className="w-full h-[650px] rounded-2xl overflow-hidden border border-slate-800 bg-white">
            <iframe
              src="https://www.w3schools.com/"
              title="W3Schools Coding Platform"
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
