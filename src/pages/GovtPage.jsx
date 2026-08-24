import React, { useState } from 'react';
import {
  Landmark,
  ExternalLink,
  Sparkles,
  Flame,
  Globe,
  Star,
  CheckCircle2,
  BookOpen,
  Award,
  Search,
  Bookmark,
  ShieldCheck,
  Building,
  School,
  ArrowRight,
  GraduationCap,
} from 'lucide-react';
import { useNotifications } from '../context/NotificationContext';
import { useBookmarks } from '../context/BookmarkContext';

export default function GovtPage() {
  const [activeTab, setActiveTab] = useState('portals'); // 'portals' | 'embed'
  const [activeEmbedUrl, setActiveEmbedUrl] = useState('https://sathee.iitk.ac.in/');
  const [searchQuery, setSearchQuery] = useState('');

  const { addToast } = useNotifications();
  const { isBookmarked, toggleBookmark } = useBookmarks();

  const govtSchemes = [
    {
      id: 'govt_sathee',
      name: 'SATHEE Portal by IIT Kanpur',
      url: 'https://sathee.iitk.ac.in/?utm_source=chatgpt.com',
      badge: '🇮🇳 IIT KANPUR & MINISTRY OF EDUCATION',
      stipend: '100% Free Coaching & Video Lectures',
      description:
        'Self Assessment Test and Help for Entrance Exams (SATHEE) is a free initiative by Ministry of Education & IIT Kanpur providing JEE, NEET, ICAR, and GATE preparation by top IIT faculty.',
      features: [
        'Free Video Lectures by IIT Professors',
        'AI Self-Assessment Test Series',
        'NCERT & Competitive Exam Modules',
        'Live Doubt Solving Sessions',
      ],
      courses: [
        { title: 'SATHEE JEE Main & Advanced', link: 'https://sathee.iitk.ac.in/' },
        { title: 'SATHEE NEET Medical Prep', link: 'https://sathee.iitk.ac.in/' },
        { title: 'SATHEE GATE & ICAR Prep', link: 'https://sathee.iitk.ac.in/' },
      ],
    },
    {
      id: 'govt_myscheme',
      name: 'myScheme Free Coaching Scheme for SC/OBC Students',
      url: 'https://www.myscheme.gov.in/schemes/freecoach?utm_source=chatgpt.com',
      badge: '🇮🇳 GOVT OF INDIA NATIONAL SCHEME',
      stipend: 'Full Fee Waiver + Monthly Stipend',
      description:
        'Official Government of India portal for Free Coaching Scheme providing financial assistance & quality coaching for competitive exams (UPSC, GATE, SSC, Banking, JEE) to meritorious SC/OBC students.',
      features: [
        '100% Free Coaching Fee Reimbursement',
        'Monthly Student Stipend Support',
        'Empaneled Reputed Coaching Institutes',
        'Direct Financial Benefit Transfer (DBT)',
      ],
      courses: [
        { title: 'Free Coaching Guidelines', link: 'https://www.myscheme.gov.in/schemes/freecoach' },
        { title: 'Eligibility Check & Application', link: 'https://www.myscheme.gov.in/schemes/freecoach' },
      ],
    },
    {
      id: 'govt_diksha',
      name: 'DIKSHA National Digital Education Infrastructure',
      url: 'https://diksha.gov.in/?utm_source=chatgpt.com',
      badge: '🇮🇳 NCERT & MINISTRY OF EDUCATION',
      stipend: 'Free Digital Textbooks & Courses',
      description:
        'Digital Infrastructure for Knowledge Sharing (DIKSHA) is the National Portal for school education, providing interactive QR-coded textbooks, teaching aids, and learning resources across 30+ Indian languages.',
      features: [
        'NCERT & State Board E-Books',
        'Multilingual Content (30+ Languages)',
        'Teacher & Student Training Modules',
        'Interactive Quiz & Practice Sheets',
      ],
      courses: [
        { title: 'DIKSHA E-Textbooks Explorer', link: 'https://diksha.gov.in/' },
        { title: 'State Board Digital Resources', link: 'https://diksha.gov.in/' },
      ],
    },
    {
      id: 'govt_swayam',
      name: 'SWAYAM Free Online Courses & Credits',
      url: 'https://swayam.gov.in/?utm_source=chatgpt.com',
      badge: '🇮🇳 MINISTRY OF EDUCATION & NPTEL',
      stipend: 'Free University Credit Transfer',
      description:
        'Study Webs of Active-Learning for Young Aspiring Minds (SWAYAM) is the official Govt portal offering free online college courses taught by professors from IITs, IIMs, IISc, and Central Universities with credit transfer.',
      features: [
        'Proctored Exam & Pro Certificates',
        'UGC Recognized Credit Transfer',
        'Courses by IITs, IIMs & IISc',
        '100% Free Video Coursework',
      ],
      courses: [
        { title: 'SWAYAM Computer Science Courses', link: 'https://swayam.gov.in/' },
        { title: 'SWAYAM Engineering & Technology', link: 'https://swayam.gov.in/' },
        { title: 'SWAYAM Management & Data Science', link: 'https://swayam.gov.in/' },
      ],
    },
  ];

  const handleLaunchPlatform = (url, name) => {
    addToast('Opening Official Govt Scheme 🚀', `Launching ${name}...`, 'info');
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const filteredSchemes = govtSchemes.filter((s) =>
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Official Government of India Schemes & Portals</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Govt Education & Coaching Schemes</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Access official free initiatives: SATHEE IIT Kanpur, myScheme Free Coaching, DIKSHA, and SWAYAM portals.
          </p>
        </div>

        {/* Action Tabs */}
        <div className="flex p-1 bg-slate-900 border border-slate-800 rounded-2xl text-xs font-semibold self-start md:self-auto">
          <button
            onClick={() => setActiveTab('portals')}
            className={`px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 ${
              activeTab === 'portals' ? 'bg-amber-500 text-slate-950 shadow-md font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Landmark className="w-4 h-4" />
            <span>Govt Portals</span>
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
        </div>
      </div>

      {/* Featured Government Hero Banner */}
      <div className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-amber-950/60 via-slate-900 to-accent-950/40 border-2 border-amber-500/40 shadow-2xl overflow-hidden group hover:border-amber-400 transition-all">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
          <Landmark className="w-64 h-64 text-amber-400" />
        </div>

        <div className="relative z-10 space-y-6 max-w-3xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-amber-500 text-slate-950 text-xs font-extrabold shadow-md flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 fill-current" /> OFFICIAL GOVT OF INDIA INITIATIVES
            </span>
            <span className="text-xs text-slate-300 font-semibold">100% Free Coaching, Textbooks & University Credits</span>
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight group-hover:text-amber-300 transition-colors">
              SATHEE, myScheme, DIKSHA & SWAYAM Portals
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Explore national digital learning infrastructures, free competitive exam coaching by IIT Kanpur faculty, NCERT e-books, and university credit transfer.
            </p>
          </div>

          {/* Quick Govt Launch Buttons */}
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={() => handleLaunchPlatform(govtSchemes[0].url, govtSchemes[0].name)}
              className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs shadow-md transition-all flex items-center gap-1.5"
            >
              <span>SATHEE IIT Kanpur 🇮🇳</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => handleLaunchPlatform(govtSchemes[1].url, govtSchemes[1].name)}
              className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs shadow-md transition-all flex items-center gap-1.5"
            >
              <span>myScheme Free Coaching 🇮🇳</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => handleLaunchPlatform(govtSchemes[2].url, govtSchemes[2].name)}
              className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs shadow-md transition-all flex items-center gap-1.5"
            >
              <span>DIKSHA National Portal 🇮🇳</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => handleLaunchPlatform(govtSchemes[3].url, govtSchemes[3].name)}
              className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-extrabold text-xs shadow-md transition-all flex items-center gap-1.5"
            >
              <span>SWAYAM Education Portal 🇮🇳</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Portals Cards Grid */}
      {activeTab === 'portals' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-white text-lg">Official Government Education Schemes</h3>
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search scheme (e.g. SATHEE, SWAYAM)..."
                className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2 pl-10 pr-4 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredSchemes.map((plat) => {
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
                        <p className="text-xs text-emerald-400 font-semibold">{plat.stipend}</p>
                      </div>

                      <button
                        onClick={() => toggleBookmark({ id: plat.id, type: 'course', title: plat.name, category: 'Govt Scheme' })}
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

                    {/* Module Shortcuts */}
                    <div className="space-y-2">
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                        Popular Modules:
                      </span>
                      <div className="space-y-1.5">
                        {plat.courses.map((crs) => (
                          <button
                            key={crs.title}
                            onClick={() => handleLaunchPlatform(crs.link, crs.title)}
                            className="w-full p-2 rounded-xl bg-slate-950/80 hover:bg-amber-500 hover:text-slate-950 text-slate-300 border border-slate-800/80 text-xs text-left transition-colors flex items-center justify-between group/pill"
                          >
                            <span className="truncate">{crs.title}</span>
                            <ExternalLink className="w-3.5 h-3.5 text-amber-400 group-hover/pill:text-slate-950 shrink-0 ml-1" />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-800/80">
                    <button
                      onClick={() => handleLaunchPlatform(plat.url, plat.name)}
                      className="w-full py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs shadow-md shadow-amber-500/20 transition-all flex items-center justify-center gap-2 group/btn"
                    >
                      <span>Open Official Portal</span>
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
                <Landmark className="w-5 h-5 text-amber-400" /> Embedded Official Govt Schemes & Portals
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">Explore national schemes directly inside SkillForge.</p>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <button
                onClick={() => setActiveEmbedUrl('https://sathee.iitk.ac.in/')}
                className={`px-3 py-1.5 rounded-xl font-bold transition-colors ${
                  activeEmbedUrl.includes('sathee') ? 'bg-amber-500 text-slate-950' : 'bg-slate-950 text-slate-400 border border-slate-800'
                }`}
              >
                SATHEE IIT Kanpur
              </button>
              <button
                onClick={() => setActiveEmbedUrl('https://www.myscheme.gov.in/schemes/freecoach')}
                className={`px-3 py-1.5 rounded-xl font-bold transition-colors ${
                  activeEmbedUrl.includes('myscheme') ? 'bg-blue-600 text-white' : 'bg-slate-950 text-slate-400 border border-slate-800'
                }`}
              >
                myScheme Free Coaching
              </button>
              <button
                onClick={() => setActiveEmbedUrl('https://diksha.gov.in/')}
                className={`px-3 py-1.5 rounded-xl font-bold transition-colors ${
                  activeEmbedUrl.includes('diksha') ? 'bg-emerald-600 text-white' : 'bg-slate-950 text-slate-400 border border-slate-800'
                }`}
              >
                DIKSHA Portal
              </button>
              <button
                onClick={() => setActiveEmbedUrl('https://swayam.gov.in/')}
                className={`px-3 py-1.5 rounded-xl font-bold transition-colors ${
                  activeEmbedUrl.includes('swayam') ? 'bg-purple-600 text-white' : 'bg-slate-950 text-slate-400 border border-slate-800'
                }`}
              >
                SWAYAM Portal
              </button>
            </div>
          </div>

          <div className="w-full h-[650px] rounded-2xl overflow-hidden border border-slate-800 bg-white">
            <iframe
              src={activeEmbedUrl}
              title="Official Govt Education Scheme"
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
