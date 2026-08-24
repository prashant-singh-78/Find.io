import React, { useState } from 'react';
import {
  Briefcase,
  MapPin,
  Clock,
  DollarSign,
  Search,
  Bookmark,
  CheckCircle2,
  Calendar,
  ExternalLink,
  Sparkles,
  Flame,
  Globe,
  Building,
  ShieldCheck,
  Award,
  ArrowRight,
  FileText,
} from 'lucide-react';
import { useBookmarks } from '../context/BookmarkContext';
import { useNotifications } from '../context/NotificationContext';

export default function InternshipsPage() {
  const govtPortals = [
    {
      id: 'govt_niti',
      name: 'NITI Aayog Internship Scheme',
      url: 'https://workforindia.niti.gov.in/intern/InternshipEntry/?utm_source=chatgpt.com',
      badge: '🇮🇳 GOVT OF INDIA',
      location: 'New Delhi / Remote',
      stipend: 'Official Certificate & Policy Exposure',
      description:
        'Official NITI Aayog internship scheme allowing undergraduate & postgraduate students to work directly with policy divisions, domain verticals, and government strategy teams.',
      features: ['Official Govt Certificate', 'Policy & Tech Verticals', 'Monthly Application Window', 'Open to All Branches'],
    },
    {
      id: 'govt_meity',
      name: 'MeitY Digital India Internship Portal',
      url: 'https://intern.meity.gov.in/login',
      badge: '🇮🇳 MINISTRY OF ELECTRONICS & IT',
      location: 'New Delhi / Online',
      stipend: '₹10,000 / month',
      description:
        'Ministry of Electronics and Information Technology (MeitY) internship scheme for B.Tech/M.Tech students to gain hands-on experience in Cyber Security, AI, R&D, and E-Governance.',
      features: ['Monthly Stipend ₹10k', 'Cyber Security & AI Projects', 'Certificate by MeitY Secretary', 'Summer & Winter Batches'],
    },
    {
      id: 'govt_nic',
      name: 'NIC Digital India Internship Scheme',
      url: 'https://www.india.gov.in/services/details/digital-india-internship-scheme-for-nic?utm_source=chatgpt.com',
      badge: '🇮🇳 NATIONAL INFORMATICS CENTRE',
      location: 'PAN India / NIC Centres',
      stipend: '₹10,000 / month',
      description:
        'National Informatics Centre (NIC) internship for engineering & MCA students working on cloud platforms, digital infrastructure, e-Courts, and National Portals.',
      features: ['National Informatics Centre Badges', 'Cloud & E-Gov Infrastructure', 'Real-world Govt Systems', 'Mentorship by NIC Scientists'],
    },
    {
      id: 'govt_mea',
      name: 'MEA Ministry of External Affairs Internship',
      url: 'https://internship.mea.gov.in/?utm_source=chatgpt.com',
      badge: '🇮🇳 MINISTRY OF EXTERNAL AFFAIRS',
      location: 'New Delhi',
      stipend: '₹10,000 / month + Airfare',
      description:
        'Official MEA internship program for Indian citizens focusing on international relations, digital diplomacy, cyber policy, and strategic affairs.',
      features: ['Stipend ₹10k + Travel Allowance', 'Work at MEA Headquarters', 'Diplomacy & Tech Policy', 'Prestigious Credential'],
    },
  ];

  const [activeTab, setActiveTab] = useState('portals'); // 'portals' | 'embed' | 'tracker'
  const [activeEmbedUrl, setActiveEmbedUrl] = useState('https://workforindia.niti.gov.in/intern/InternshipEntry/?utm_source=chatgpt.com');
  const [searchQuery, setSearchQuery] = useState('');

  const [trackedApplications, setTrackedApplications] = useState([
    { id: 't1', name: 'NITI Aayog Internship', status: 'Applied', stipend: 'Certificate', date: '2026-08-20' },
    { id: 't2', name: 'MeitY Digital India', status: 'Shortlisted', stipend: '₹10,000/mo', date: '2026-08-18' },
  ]);

  const { isBookmarked, toggleBookmark } = useBookmarks();
  const { addToast } = useNotifications();

  const statusColumns = ['Saved', 'Applied', 'Shortlisted', 'Interview', 'Selected'];

  const handleLaunchPlatform = (url, name) => {
    addToast('Opening Official Portal 🚀', `Launching ${name}...`, 'info');
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleUpdateStatus = (id, newStatus) => {
    setTrackedApplications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
    );
  };

  const filteredPortals = govtPortals.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Official Government of India Internship Portals</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Government Internship Schemes</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Apply directly to official Govt of India portals: NITI Aayog, MeitY, NIC, and Ministry of External Affairs.
          </p>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex p-1 bg-slate-900 border border-slate-800 rounded-2xl text-xs font-semibold self-start md:self-auto">
          <button
            onClick={() => setActiveTab('portals')}
            className={`px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 ${
              activeTab === 'portals' ? 'bg-amber-500 text-slate-950 shadow-md font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Building className="w-4 h-4" />
            <span>Official Govt Portals</span>
          </button>
          <button
            onClick={() => setActiveTab('embed')}
            className={`px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 ${
              activeTab === 'embed' ? 'bg-amber-500 text-slate-950 shadow-md font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Globe className="w-4 h-4 text-emerald-400" />
            <span>Live Embedded Portals</span>
          </button>
          <button
            onClick={() => setActiveTab('tracker')}
            className={`px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 ${
              activeTab === 'tracker' ? 'bg-amber-500 text-slate-950 shadow-md font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Application Tracker</span>
          </button>
        </div>
      </div>

      {/* Featured Government Hero Banner */}
      <div className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-amber-950/60 via-slate-900 to-accent-950/40 border-2 border-amber-500/40 shadow-2xl overflow-hidden group hover:border-amber-400 transition-all">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
          <Building className="w-64 h-64 text-amber-400" />
        </div>

        <div className="relative z-10 space-y-6 max-w-3xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-amber-500 text-slate-950 text-xs font-extrabold shadow-md flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 fill-current" /> OFFICIAL GOVT OF INDIA PORTALS
            </span>
            <span className="text-xs text-slate-300 font-semibold">Stipends up to ₹10,000/month + Govt Badges</span>
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight group-hover:text-amber-300 transition-colors">
              NITI Aayog, MeitY, NIC & MEA Portals
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Gain prestigious work experience with Government of India ministries, National Informatics Centre, policy verticals, and e-governance technology teams.
            </p>
          </div>

          {/* Direct Launch Buttons for User's 4 Links */}
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={() => handleLaunchPlatform(govtPortals[0].url, govtPortals[0].name)}
              className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs shadow-md transition-all flex items-center gap-1.5"
            >
              <span>NITI Aayog Portal 🇮🇳</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => handleLaunchPlatform(govtPortals[1].url, govtPortals[1].name)}
              className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs shadow-md transition-all flex items-center gap-1.5"
            >
              <span>MeitY Digital India 🇮🇳</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => handleLaunchPlatform(govtPortals[2].url, govtPortals[2].name)}
              className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs shadow-md transition-all flex items-center gap-1.5"
            >
              <span>NIC Internship Scheme 🇮🇳</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => handleLaunchPlatform(govtPortals[3].url, govtPortals[3].name)}
              className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-extrabold text-xs shadow-md transition-all flex items-center gap-1.5"
            >
              <span>MEA Ministry Portal 🇮🇳</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Govt Portals Grid Tab */}
      {activeTab === 'portals' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-white text-lg">Official Government Portals</h3>
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Govt Portal (e.g. NITI, MeitY)..."
                className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2 pl-10 pr-4 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredPortals.map((plat) => {
              const bookmarked = isBookmarked(plat.id);
              return (
                <div
                  key={plat.id}
                  className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 hover:border-amber-500/40 transition-all flex flex-col justify-between space-y-4 group shadow-lg hover:-translate-y-1 duration-300"
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[10px] font-bold uppercase">
                          {plat.badge}
                        </span>
                        <h3 className="font-bold text-white text-lg mt-1 group-hover:text-amber-300 transition-colors">
                          {plat.name}
                        </h3>
                        <p className="text-xs text-emerald-400 font-semibold">{plat.stipend} • {plat.location}</p>
                      </div>

                      <button
                        onClick={() => toggleBookmark({ id: plat.id, type: 'internship', title: plat.name, category: 'Govt Internship' })}
                        className={`p-2 rounded-xl border transition-colors ${
                          bookmarked ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold' : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                        }`}
                      >
                        <Bookmark className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed">
                      {plat.description}
                    </p>

                    {/* Features */}
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      {plat.features.map((feat, i) => (
                        <div key={i} className="flex items-center gap-1.5 text-slate-300 text-[11px]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-800/80">
                    <button
                      onClick={() => handleLaunchPlatform(plat.url, plat.name)}
                      className="w-full py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs shadow-md shadow-amber-500/20 transition-all flex items-center justify-center gap-2 group/btn"
                    >
                      <span>Apply on Official Govt Portal</span>
                      <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Live Embedded Portals Tab */}
      {activeTab === 'embed' && (
        <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-2xl">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-800 pb-4 gap-4">
            <div>
              <h3 className="font-bold text-white text-base flex items-center gap-2">
                <Building className="w-5 h-5 text-amber-400" /> Live Official Govt Portals
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">Explore and apply directly inside SkillForge.</p>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <button
                onClick={() => setActiveEmbedUrl(govtPortals[0].url)}
                className={`px-3 py-1.5 rounded-xl font-bold transition-colors ${
                  activeEmbedUrl.includes('niti.gov.in') ? 'bg-amber-500 text-slate-950' : 'bg-slate-950 text-slate-400 border border-slate-800'
                }`}
              >
                NITI Aayog
              </button>
              <button
                onClick={() => setActiveEmbedUrl(govtPortals[1].url)}
                className={`px-3 py-1.5 rounded-xl font-bold transition-colors ${
                  activeEmbedUrl.includes('meity.gov.in') ? 'bg-blue-600 text-white' : 'bg-slate-950 text-slate-400 border border-slate-800'
                }`}
              >
                MeitY Portal
              </button>
              <button
                onClick={() => setActiveEmbedUrl(govtPortals[2].url)}
                className={`px-3 py-1.5 rounded-xl font-bold transition-colors ${
                  activeEmbedUrl.includes('india.gov.in') ? 'bg-emerald-600 text-white' : 'bg-slate-950 text-slate-400 border border-slate-800'
                }`}
              >
                NIC Scheme
              </button>
              <button
                onClick={() => setActiveEmbedUrl(govtPortals[3].url)}
                className={`px-3 py-1.5 rounded-xl font-bold transition-colors ${
                  activeEmbedUrl.includes('mea.gov.in') ? 'bg-purple-600 text-white' : 'bg-slate-950 text-slate-400 border border-slate-800'
                }`}
              >
                MEA Portal
              </button>
            </div>
          </div>

          <div className="w-full h-[650px] rounded-2xl overflow-hidden border border-slate-800 bg-white">
            <iframe
              src={activeEmbedUrl}
              title="Official Govt Internship Portal"
              className="w-full h-full border-0"
              allow="accelerometer; ambient-light-sensor; camera; encrypted-media; geolocation; gyroscope; hid; microphone; midi; payment; usb; vr; xr-spatial-tracking"
              sandbox="allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"
            />
          </div>
        </div>
      )}

      {/* 5-Stage Kanban Application Tracker */}
      {activeTab === 'tracker' && (
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 overflow-x-auto pb-4 scrollbar-none">
          {statusColumns.map((col) => {
            const colItems = trackedApplications.filter((i) => i.status === col);
            return (
              <div key={col} className="bg-slate-900/60 border border-slate-800 rounded-3xl p-4 min-w-[220px] space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <h3 className="font-bold text-white text-xs uppercase tracking-wider">{col}</h3>
                  <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 font-bold text-[10px] flex items-center justify-center">
                    {colItems.length}
                  </span>
                </div>

                <div className="space-y-3">
                  {colItems.map((item) => (
                    <div key={item.id} className="p-3 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                      <p className="font-bold text-white text-xs">{item.name}</p>
                      <p className="text-[10px] text-emerald-400 font-semibold">{item.stipend}</p>

                      <div className="pt-2 flex items-center justify-between border-t border-slate-800/60">
                        <select
                          value={item.status}
                          onChange={(e) => handleUpdateStatus(item.id, e.target.value)}
                          className="bg-slate-900 border border-slate-800 rounded px-1.5 py-0.5 text-[10px] text-slate-300 focus:outline-none"
                        >
                          {statusColumns.map((st) => (
                            <option key={st} value={st}>{st}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
