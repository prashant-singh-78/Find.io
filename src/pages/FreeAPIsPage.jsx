import React, { useState } from 'react';
import {
  Layers,
  ExternalLink,
  Sparkles,
  Flame,
  Globe,
  Star,
  CheckCircle2,
  Copy,
  Check,
  Search,
  Bookmark,
  ShieldCheck,
  Github,
  Code2,
  Table,
  Grid,
  Info,
  X,
  ArrowRight,
  Database,
  Cloud,
  DollarSign,
  Cpu,
  MapPin,
  BookOpen,
} from 'lucide-react';
import { FREE_APIS } from '../data/mockData';
import { useBookmarks } from '../context/BookmarkContext';
import { useNotifications } from '../context/NotificationContext';

export default function FreeAPIsPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('templates'); // 'templates' | 'matrix' | 'live'
  const [copiedId, setCopiedId] = useState(null);
  const [showEnvModal, setShowEnvModal] = useState(false);

  const { isBookmarked, toggleBookmark } = useBookmarks();
  const { addToast } = useNotifications();

  const featuredPlatform = {
    name: 'Public API Lists - 1,000+ Free Developer APIs',
    url: 'https://github.com/public-api-lists/public-api-lists',
    badge: '🔥 WORLD\'S LARGEST FREE API COLLECTION',
    rating: 4.98,
    stars: '55,000+ GitHub Stars',
    description:
      'A collective list of free APIs for use in software and web development. Categorized into AI, Business, Cryptocurrency, Development, Finance, Geocoding, Music, Science, Weather, and Security.',
    features: [
      '1,000+ Verified Free APIs',
      'No API Key Required Options',
      'Categorized & Searchable',
      'Community Maintained & Open Source',
    ],
  };

  const apiCategories = [
    {
      id: 'cat_ai',
      name: 'AI & LLM APIs',
      icon: Cpu,
      count: '85+ APIs',
      color: 'from-purple-500 to-violet-600',
      link: 'https://github.com/public-api-lists/public-api-lists#artificial-intelligence',
      apis: [
        { name: 'Google Gemini Pro', link: 'https://github.com/public-api-lists/public-api-lists#artificial-intelligence' },
        { name: 'Hugging Face Inference', link: 'https://github.com/public-api-lists/public-api-lists#artificial-intelligence' },
        { name: 'Groq Llama 3', link: 'https://github.com/public-api-lists/public-api-lists#artificial-intelligence' },
      ],
    },
    {
      id: 'cat_weather',
      name: 'Weather & Climate',
      icon: Cloud,
      count: '42+ APIs',
      color: 'from-blue-500 to-indigo-600',
      link: 'https://github.com/public-api-lists/public-api-lists#weather',
      apis: [
        { name: 'OpenWeatherMap', link: 'https://github.com/public-api-lists/public-api-lists#weather' },
        { name: 'WeatherAPI', link: 'https://github.com/public-api-lists/public-api-lists#weather' },
        { name: 'Open-Meteo Free API', link: 'https://github.com/public-api-lists/public-api-lists#weather' },
      ],
    },
    {
      id: 'cat_finance',
      name: 'Finance & Crypto',
      icon: DollarSign,
      count: '95+ APIs',
      color: 'from-emerald-500 to-teal-600',
      link: 'https://github.com/public-api-lists/public-api-lists#finance',
      apis: [
        { name: 'CoinGecko Crypto', link: 'https://github.com/public-api-lists/public-api-lists#cryptocurrency' },
        { name: 'CoinCap Market Data', link: 'https://github.com/public-api-lists/public-api-lists#finance' },
        { name: 'Exchange Rates API', link: 'https://github.com/public-api-lists/public-api-lists#currency-exchange' },
      ],
    },
    {
      id: 'cat_open',
      name: 'Open Data & Geo',
      icon: Database,
      count: '110+ APIs',
      color: 'from-amber-500 to-orange-600',
      link: 'https://github.com/public-api-lists/public-api-lists#geocoding',
      apis: [
        { name: 'REST Countries', link: 'https://github.com/public-api-lists/public-api-lists#geocoding' },
        { name: 'NASA Open Data', link: 'https://github.com/public-api-lists/public-api-lists#science' },
        { name: 'OpenStreetMap Nominatim', link: 'https://github.com/public-api-lists/public-api-lists#geocoding' },
      ],
    },
    {
      id: 'cat_dev',
      name: 'Developer & Mock Tools',
      icon: Code2,
      count: '75+ APIs',
      color: 'from-cyan-500 to-blue-600',
      link: 'https://github.com/public-api-lists/public-api-lists#development',
      apis: [
        { name: 'JSONPlaceholder', link: 'https://github.com/public-api-lists/public-api-lists#development' },
        { name: 'ReqRes Mock Data', link: 'https://github.com/public-api-lists/public-api-lists#development' },
        { name: 'DummyJSON Suite', link: 'https://github.com/public-api-lists/public-api-lists#development' },
      ],
    },
    {
      id: 'cat_edu',
      name: 'Education & Science',
      icon: BookOpen,
      count: '65+ APIs',
      color: 'from-rose-500 to-pink-600',
      link: 'https://github.com/public-api-lists/public-api-lists#science',
      apis: [
        { name: 'arXiv Papers API', link: 'https://github.com/public-api-lists/public-api-lists#science' },
        { name: 'OpenAlex Scholarly', link: 'https://github.com/public-api-lists/public-api-lists#science' },
        { name: 'PubMed Literature', link: 'https://github.com/public-api-lists/public-api-lists#science' },
      ],
    },
  ];

  const apiPortals = [
    {
      id: 'port_gh',
      name: 'Public API Lists (GitHub)',
      url: 'https://github.com/public-api-lists/public-api-lists',
      category: 'GitHub Repository',
      rating: 4.98,
      desc: 'Official github.com/public-api-lists collection of free APIs for developer projects.',
    },
    {
      id: 'port_dev',
      name: 'PublicAPIs.dev Directory',
      url: 'https://publicapis.dev/',
      category: 'Web Marketplace',
      rating: 4.9,
      desc: 'Searchable directory with interactive endpoint testers and rate limit summaries.',
    },
    {
      id: 'port_postman',
      name: 'Postman Public API Network',
      url: 'https://www.postman.com/explore',
      category: 'API Network',
      rating: 4.85,
      desc: 'Official collections and environment templates for testing APIs in Postman.',
    },
    {
      id: 'port_rapid',
      name: 'RapidAPI Free Hub',
      url: 'https://rapidapi.com/hub',
      category: 'API Marketplace',
      rating: 4.8,
      desc: 'Largest API marketplace with SDK generators and latency analytics.',
    },
  ];

  const handleLaunchLink = (url, name) => {
    addToast('Opening API Collection 🚀', `Launching ${name}...`, 'info');
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopyEndpoint = (id, endpoint) => {
    navigator.clipboard.writeText(endpoint);
    setCopiedId(id);
    addToast('Copied to Clipboard!', endpoint, 'info');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredCategories = apiCategories.filter((cat) => {
    const matchesSearch = cat.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = activeCategory === 'All' || cat.name === activeCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto space-y-8">
      {/* Top Banner Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-400 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Free Developer API Marketplace & Repositories</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Free API Hub & Public Lists</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Discover, compare, and integrate 1,000+ free public APIs for your full-stack projects.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowEnvModal(true)}
            className="px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-amber-500/40 text-amber-400 text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <ShieldCheck className="w-4 h-4" /> Security Rules
          </button>

          {/* View Mode Switcher */}
          <div className="flex p-1 bg-slate-900 border border-slate-800 rounded-2xl text-xs font-semibold">
            <button
              onClick={() => setViewMode('templates')}
              className={`px-3 py-1.5 rounded-xl transition-all flex items-center gap-1 ${
                viewMode === 'templates' ? 'bg-accent-500 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Grid className="w-4 h-4" />
              <span>Public Lists</span>
            </button>
            <button
              onClick={() => setViewMode('matrix')}
              className={`px-3 py-1.5 rounded-xl transition-all flex items-center gap-1 ${
                viewMode === 'matrix' ? 'bg-accent-500 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Table className="w-4 h-4" />
              <span>API Matrix</span>
            </button>
            <button
              onClick={() => setViewMode('live')}
              className={`px-3 py-1.5 rounded-xl transition-all flex items-center gap-1 ${
                viewMode === 'live' ? 'bg-accent-500 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Github className="w-4 h-4 text-amber-400" />
              <span>GitHub Repo</span>
            </button>
          </div>
        </div>
      </div>

      {viewMode === 'templates' && (
        <>
          {/* Featured Public API Lists GitHub Banner Template */}
          <div className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-purple-950/50 to-accent-950/40 border-2 border-purple-500/40 shadow-2xl overflow-hidden group hover:border-purple-400 transition-all">
            <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
              <Github className="w-64 h-64 text-purple-400" />
            </div>

            <div className="relative z-10 space-y-6 max-w-3xl">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-purple-500 text-white text-xs font-extrabold shadow-md flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 fill-current" /> {featuredPlatform.badge}
                </span>
                <span className="flex items-center gap-1 text-amber-400 text-xs font-bold">
                  <Star className="w-4 h-4 fill-current" /> {featuredPlatform.stars}
                </span>
                <span className="text-xs text-slate-400 font-medium">({featuredPlatform.rating} / 5.0 Rating)</span>
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight group-hover:text-purple-300 transition-colors">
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
                  className="px-8 py-4 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white font-extrabold text-sm shadow-xl shadow-purple-500/25 transition-all flex items-center gap-2 group/main"
                >
                  <Github className="w-5 h-5" />
                  <span>Open Public API Lists Repository Now</span>
                  <ArrowRight className="w-4 h-4 group-hover/main:translate-x-1 transition-transform" />
                </button>

                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" /> Open Source Free API Directory
                </span>
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <h3 className="font-bold text-white text-lg">Categorized Free API Collections</h3>
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search API categories (e.g. AI, Weather)..."
                className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2 pl-10 pr-4 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-accent-500"
              />
            </div>
          </div>

          {/* Category Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCategories.map((cat) => {
              const Icon = cat.icon;
              const bookmarked = isBookmarked(cat.id);

              return (
                <div
                  key={cat.id}
                  className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 hover:border-accent-500/40 transition-all flex flex-col justify-between space-y-4 group shadow-lg hover:-translate-y-1 duration-300"
                >
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${cat.color} flex items-center justify-center text-white shadow-md`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="font-bold text-white text-base group-hover:text-accent-400 transition-colors">
                            {cat.name}
                          </h3>
                          <span className="text-[11px] text-slate-400 font-medium">{cat.count}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => toggleBookmark({ id: cat.id, type: 'api', title: cat.name, category: 'API Category' })}
                        className={`p-2 rounded-xl border transition-colors ${
                          bookmarked ? 'bg-accent-500 text-white border-accent-400' : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                        }`}
                      >
                        <Bookmark className="w-4 h-4" />
                      </button>
                    </div>

                    {/* API Shortcut Pills */}
                    <div className="space-y-2">
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                        Popular Free APIs:
                      </span>
                      <div className="space-y-1.5">
                        {cat.apis.map((api) => (
                          <button
                            key={api.name}
                            onClick={() => handleLaunchLink(api.link, `${cat.name} - ${api.name}`)}
                            className="w-full p-2 rounded-xl bg-slate-950/80 hover:bg-accent-600 text-slate-300 hover:text-white border border-slate-800/80 text-xs text-left transition-colors flex items-center justify-between group/pill"
                          >
                            <span className="truncate">{api.name}</span>
                            <ExternalLink className="w-3.5 h-3.5 text-accent-400 group-hover/pill:text-white shrink-0 ml-1" />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Direct Launch Button */}
                  <div className="pt-3 border-t border-slate-800/80">
                    <button
                      onClick={() => handleLaunchLink(cat.link, `${cat.name} on Public API Lists`)}
                      className="w-full py-3 rounded-2xl bg-accent-600 hover:bg-accent-500 text-white font-extrabold text-xs shadow-md shadow-accent-500/20 transition-all flex items-center justify-center gap-2 group/btn"
                    >
                      <span>Explore {cat.name.split(' ')[0]} APIs</span>
                      <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* Comparison Matrix Table View */}
      {viewMode === 'matrix' && (
        <div className="bg-slate-900/60 border border-slate-800 rounded-3xl overflow-x-auto shadow-xl">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-950/80 border-b border-slate-800 text-slate-400 font-semibold uppercase tracking-wider">
                <th className="p-4">API & Provider</th>
                <th className="p-4">Category</th>
                <th className="p-4">Free Tier</th>
                <th className="p-4">Rate Limits</th>
                <th className="p-4">Authentication</th>
                <th className="p-4">Best For</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {FREE_APIS.map((api) => (
                <tr key={api.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="p-4">
                    <p className="font-bold text-white text-xs">{api.name}</p>
                    <p className="text-[11px] text-slate-400">{api.provider}</p>
                  </td>
                  <td className="p-4 text-accent-400 font-semibold">{api.category}</td>
                  <td className="p-4 text-slate-300">{api.freeTier}</td>
                  <td className="p-4 text-slate-300">{api.rateLimits}</td>
                  <td className="p-4">
                    <span className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-300 font-medium">
                      {api.authType}
                    </span>
                  </td>
                  <td className="p-4 text-slate-400 max-w-xs truncate">{api.bestFor}</td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => handleCopyEndpoint(api.id, api.endpoint)}
                      className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 hover:text-white border border-slate-700 text-[11px] font-medium"
                    >
                      Copy
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Live Embedded Public API Lists Repository Tab */}
      {viewMode === 'live' && (
        <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-2xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <h3 className="font-bold text-white text-base flex items-center gap-2">
                <Github className="w-5 h-5 text-purple-400" /> Embedded Public API Lists GitHub Repository
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">Explore 1,000+ free APIs directly inside SkillForge.</p>
            </div>

            <button
              onClick={() => handleLaunchLink(featuredPlatform.url, featuredPlatform.name)}
              className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md"
            >
              <span>Open Repository on GitHub</span>
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>

          <div className="w-full h-[650px] rounded-2xl overflow-hidden border border-slate-800 bg-white">
            <iframe
              src={featuredPlatform.url}
              title="Public API Lists GitHub Repository"
              className="w-full h-full border-0"
              allow="accelerometer; ambient-light-sensor; camera; encrypted-media; geolocation; gyroscope; hid; microphone; midi; payment; usb; vr; xr-spatial-tracking"
              sandbox="allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"
            />
          </div>
        </div>
      )}

      {/* Security Guidance Modal */}
      {showEnvModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                <ShieldCheck className="w-5 h-5" /> API Key Security Architecture
              </div>
              <button onClick={() => setShowEnvModal(false)} className="p-1 rounded-lg text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-300 leading-relaxed">
              <p className="font-semibold text-white">CRITICAL SECURITY RULE:</p>
              <p className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300">
                Never commit or expose private API keys in client-side frontend code. All sensitive API keys must be proxied through backend environment variables.
              </p>

              <p className="font-semibold text-white pt-2">Recommended Setup (`.env`):</p>
              <pre className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-mono text-emerald-400 overflow-x-auto text-[11px]">
                {`# Backend .env
DATABASE_URL=mongodb://localhost:27017/skillforge
JWT_SECRET=super_secret_jwt_key_2026
GEMINI_API_KEY=AIzaSyD_your_private_gemini_key

# Frontend .env
VITE_API_URL=http://localhost:5000/api`}
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
