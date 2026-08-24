import React, { useState } from 'react';
import {
  GraduationCap,
  Star,
  Clock,
  Users,
  Search,
  Filter,
  CheckCircle2,
  Bookmark,
  Award,
  BookOpen,
  X,
  Printer,
  ExternalLink,
  Sparkles,
  Flame,
  Globe,
  ArrowRight,
  ShieldCheck,
  Building,
  School,
  Check,
} from 'lucide-react';
import { COURSES } from '../data/mockData';
import { useBookmarks } from '../context/BookmarkContext';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';

export default function CoursesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [filterFree, setFilterFree] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCourse, setActiveCourse] = useState(null);
  const [showCertModal, setShowCertModal] = useState(null);
  const [activeTab, setActiveTab] = useState('featured'); // 'featured' | 'courses' | 'embed'
  const [activeEmbedUrl, setActiveEmbedUrl] = useState('https://skillsbuild.org/');

  const { isBookmarked, toggleBookmark } = useBookmarks();
  const { user } = useAuth();
  const { addToast } = useNotifications();

  const featuredPlatforms = [
    {
      id: 'plat_ibm',
      name: 'IBM SkillsBuild Platform',
      url: 'https://skillsbuild.org/',
      badge: '🔥 OFFICIAL IBM CERTIFICATES',
      rating: 4.95,
      learners: '2M+ Students',
      description:
        'Free tech education platform from IBM providing digital credentials, badges, and learning tracks in Artificial Intelligence, Cybersecurity, Cloud Computing, Data Analytics, and Web Development.',
      features: ['Official IBM Digital Badges', '100% Free Access', 'Career Readiness Mentorship', 'Industry Recognized'],
      courses: [
        { title: 'IBM AI Fundamentals', link: 'https://skillsbuild.org/' },
        { title: 'IBM Cybersecurity Analyst', link: 'https://skillsbuild.org/' },
        { title: 'IBM Data Science Credentials', link: 'https://skillsbuild.org/' },
        { title: 'IBM Cloud Foundations', link: 'https://skillsbuild.org/' },
      ],
    },
    {
      id: 'plat_saylor',
      name: 'Saylor Academy Free College Credit',
      url: 'https://learn.saylor.org/',
      badge: '🎓 FREE UNIVERSITY CERTIFICATES',
      rating: 4.9,
      learners: '1.5M+ Graduates',
      description:
        'Free online courses with tuition-free college credit and certificates in Computer Science, Software Engineering, Python, Data Structures, and Business.',
      features: ['Free Completion Certificates', 'College Credit Eligible', 'Self-Paced Exam Prep', 'Zero Tuition Fees'],
      courses: [
        { title: 'CS101: Introduction to CS', link: 'https://learn.saylor.org/' },
        { title: 'CS102: C++ Programming', link: 'https://learn.saylor.org/' },
        { title: 'CS201: Data Structures', link: 'https://learn.saylor.org/' },
        { title: 'CS302: Software Engineering', link: 'https://learn.saylor.org/' },
      ],
    },
    {
      id: 'plat_openlearn',
      name: 'OpenLearn by The Open University',
      url: 'https://www.open.edu/openlearn/',
      badge: '🏛️ OPEN UNIVERSITY UK BADGES',
      rating: 4.88,
      learners: '15M+ Visitors',
      description:
        'Free learning portal from The Open University UK offering 1,000+ courses, statements of participation, and digital badges across Technology, Coding, and Science.',
      features: ['Free Statement of Participation', 'Open University Credentials', 'Over 1,000 Free Courses', 'Academic Excellence'],
      courses: [
        { title: 'Introduction to Web Dev', link: 'https://www.open.edu/openlearn/' },
        { title: 'Network Security Basics', link: 'https://www.open.edu/openlearn/' },
        { title: 'Database Design Essentials', link: 'https://www.open.edu/openlearn/' },
      ],
    },
  ];

  const categories = [
    'All',
    'AI & Machine Learning',
    'Data Science',
    'Web Development',
    'Backend Development',
    'DevOps',
    'Cybersecurity',
    'Programming',
    'DSA',
    'Databases',
  ];

  const handleLaunchPlatform = (url, name) => {
    addToast('Opening Certificate Platform 🚀', `Launching ${name}...`, 'info');
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const filteredCourses = COURSES.filter((course) => {
    const matchesCat = selectedCategory === 'All' || course.category === selectedCategory;
    const matchesDiff = selectedDifficulty === 'All' || course.difficulty === selectedDifficulty;
    const matchesFree = filterFree === 'All' || (filterFree === 'Free' ? course.isFree : !course.isFree);
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) || course.instructor.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesDiff && matchesFree && matchesSearch;
  });

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto space-y-8">
      {/* Top Banner Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-400 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Free Certified Learning & University Badges</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Courses & Free Certificates</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Access free accredited certificates from IBM SkillsBuild, Saylor Academy, OpenLearn, and SkillForge verification engine.
          </p>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex p-1 bg-slate-900 border border-slate-800 rounded-2xl text-xs font-semibold self-start md:self-auto">
          <button
            onClick={() => setActiveTab('featured')}
            className={`px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 ${
              activeTab === 'featured' ? 'bg-accent-500 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Award className="w-4 h-4 text-amber-400" />
            <span>Top Certificate Platforms</span>
          </button>
          <button
            onClick={() => setActiveTab('courses')}
            className={`px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 ${
              activeTab === 'courses' ? 'bg-accent-500 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span>SkillForge Courses</span>
          </button>
          <button
            onClick={() => setActiveTab('embed')}
            className={`px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 ${
              activeTab === 'embed' ? 'bg-accent-500 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Globe className="w-4 h-4 text-emerald-400" />
            <span>Live Embedded Portals</span>
          </button>
        </div>
      </div>

      {activeTab === 'featured' && (
        <>
          {/* Featured IBM SkillsBuild Hero Banner Template */}
          <div className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-blue-950/60 via-slate-900 to-accent-950/40 border-2 border-blue-500/40 shadow-2xl overflow-hidden group hover:border-blue-400 transition-all">
            <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
              <Building className="w-64 h-64 text-blue-400" />
            </div>

            <div className="relative z-10 space-y-6 max-w-3xl">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-blue-500 text-white text-xs font-extrabold shadow-md flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 fill-current" /> {featuredPlatforms[0].badge}
                </span>
                <span className="flex items-center gap-1 text-amber-400 text-xs font-bold">
                  <Star className="w-4 h-4 fill-current" /> {featuredPlatforms[0].rating} / 5.0
                </span>
                <span className="text-xs text-slate-400 font-medium">({featuredPlatforms[0].learners})</span>
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight group-hover:text-blue-300 transition-colors">
                  {featuredPlatforms[0].name}
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {featuredPlatforms[0].description}
                </p>
              </div>

              {/* Key Features */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-xs">
                {featuredPlatforms[0].features.map((feat, i) => (
                  <div key={i} className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center gap-2 text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="text-[11px] font-semibold">{feat}</span>
                  </div>
                ))}
              </div>

              {/* Big Action Buttons for All 3 Platforms */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => handleLaunchPlatform('https://skillsbuild.org/', 'IBM SkillsBuild Official Platform')}
                  className="px-6 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs shadow-xl shadow-blue-500/25 transition-all flex items-center gap-2 group/main"
                >
                  <Building className="w-4 h-4" />
                  <span>Open IBM SkillsBuild 🚀</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => handleLaunchPlatform('https://learn.saylor.org/', 'Saylor Academy Free College Credit')}
                  className="px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs shadow-xl shadow-emerald-500/25 transition-all flex items-center gap-2"
                >
                  <School className="w-4 h-4" />
                  <span>Open Saylor Academy 🎓</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => handleLaunchPlatform('https://www.open.edu/openlearn/', 'OpenLearn by Open University')}
                  className="px-6 py-3.5 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white font-extrabold text-xs shadow-xl shadow-purple-500/25 transition-all flex items-center gap-2"
                >
                  <Globe className="w-4 h-4" />
                  <span>Open OpenLearn UK 🏛️</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Featured Platform Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredPlatforms.map((plat) => (
              <div
                key={plat.id}
                className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 hover:border-accent-500/40 transition-all flex flex-col justify-between space-y-4 group shadow-lg hover:-translate-y-1 duration-300"
              >
                <div className="space-y-4">
                  <div className="space-y-1">
                    <span className="px-2.5 py-0.5 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-400 text-[10px] font-bold uppercase">
                      {plat.badge}
                    </span>
                    <h3 className="font-bold text-white text-lg mt-1 group-hover:text-accent-400 transition-colors">
                      {plat.name}
                    </h3>
                    <p className="text-xs text-slate-400 font-medium">Rating: {plat.rating} / 5.0 • {plat.learners}</p>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
                    {plat.description}
                  </p>

                  {/* Course Track Shortcuts */}
                  <div className="space-y-2">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                      Popular Free Tracks:
                    </span>
                    <div className="space-y-1.5">
                      {plat.courses.map((crs) => (
                        <button
                          key={crs.title}
                          onClick={() => handleLaunchPlatform(crs.link, crs.title)}
                          className="w-full p-2 rounded-xl bg-slate-950/80 hover:bg-accent-600 text-slate-300 hover:text-white border border-slate-800/80 text-xs text-left transition-colors flex items-center justify-between group/pill"
                        >
                          <span className="truncate">{crs.title}</span>
                          <ExternalLink className="w-3.5 h-3.5 text-accent-400 group-hover/pill:text-white shrink-0 ml-1" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800/80">
                  <button
                    onClick={() => handleLaunchPlatform(plat.url, plat.name)}
                    className="w-full py-3 rounded-2xl bg-accent-600 hover:bg-accent-500 text-white font-extrabold text-xs shadow-md shadow-accent-500/20 transition-all flex items-center justify-center gap-2 group/btn"
                  >
                    <span>Launch {plat.name.split(' ')[0]} Platform</span>
                    <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {activeTab === 'courses' && (
        <>
          {/* Category Pills & Filters */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 overflow-x-auto text-xs pb-1 scrollbar-none">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-xl font-medium shrink-0 transition-colors ${
                    selectedCategory === cat
                      ? 'bg-accent-500 text-white shadow-md shadow-accent-500/20'
                      : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 text-xs bg-slate-900/60 p-3 rounded-2xl border border-slate-800">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 font-semibold text-slate-300">
                  <Filter className="w-3.5 h-3.5 text-accent-400" /> Filters:
                </div>

                <select
                  value={selectedDifficulty}
                  onChange={(e) => setSelectedDifficulty(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1 text-slate-300 text-xs focus:outline-none"
                >
                  <option value="All">All Difficulties</option>
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>

                <select
                  value={filterFree}
                  onChange={(e) => setFilterFree(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1 text-slate-300 text-xs focus:outline-none"
                >
                  <option value="All">All Pricing</option>
                  <option value="Free">Free Only</option>
                  <option value="Paid">Paid Only</option>
                </select>
              </div>

              {/* Search */}
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-2.5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search courses..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-1.5 pl-10 pr-4 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-accent-500"
                />
              </div>
            </div>
          </div>

          {/* Course Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => {
              const bookmarked = isBookmarked(course.id);
              return (
                <div
                  key={course.id}
                  className="bg-slate-900/60 border border-slate-800 rounded-3xl overflow-hidden flex flex-col justify-between hover:border-slate-700 transition-all group"
                >
                  <div>
                    {/* Course Image */}
                    <div className="relative h-44 overflow-hidden">
                      <img
                        src={course.image}
                        alt={course.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />

                      <button
                        onClick={() => toggleBookmark({ id: course.id, type: 'course', title: course.title, category: course.category })}
                        className={`absolute top-3 right-3 p-2 rounded-xl backdrop-blur-md border transition-colors ${
                          bookmarked ? 'bg-accent-500 text-white border-accent-400' : 'bg-slate-950/60 text-slate-300 border-slate-700 hover:text-white'
                        }`}
                      >
                        <Bookmark className="w-4 h-4" />
                      </button>

                      <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-slate-900/90 backdrop-blur-sm border border-slate-700 text-white text-[10px] font-bold">
                        {course.category}
                      </span>
                    </div>

                    {/* Course Body */}
                    <div className="p-5 space-y-3">
                      <div className="flex items-center justify-between text-xs text-slate-400">
                        <span className="flex items-center gap-1 text-amber-400 font-semibold">
                          <Star className="w-3.5 h-3.5 fill-current" /> {course.rating}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="w-3.5 h-3.5" /> {course.students.toLocaleString()}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" /> {course.duration}
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-white leading-snug group-hover:text-accent-400 transition-colors">
                        {course.title}
                      </h3>

                      <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                        {course.description}
                      </p>

                      {/* Platform External Links */}
                      <div className="flex items-center gap-2 pt-1 text-[11px]">
                        <button
                          onClick={() => handleLaunchPlatform('https://skillsbuild.org/', 'IBM SkillsBuild')}
                          className="text-accent-400 hover:underline flex items-center gap-0.5"
                        >
                          IBM SkillsBuild <ExternalLink className="w-3 h-3" />
                        </button>
                        <span className="text-slate-600">•</span>
                        <button
                          onClick={() => handleLaunchPlatform('https://learn.saylor.org/', 'Saylor Academy')}
                          className="text-emerald-400 hover:underline flex items-center gap-0.5"
                        >
                          Saylor <ExternalLink className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-slate-800/80 text-xs">
                        <span className="text-slate-400 font-medium">{course.instructor}</span>
                        <span className={`font-bold px-2 py-0.5 rounded ${course.isFree ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-purple-500/10 text-purple-400'}`}>
                          {course.isFree ? 'FREE' : 'PRO'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="p-5 pt-0 flex items-center gap-2">
                    <button
                      onClick={() => setActiveCourse(course)}
                      className="flex-1 py-2.5 rounded-xl bg-accent-600 hover:bg-accent-500 text-white font-bold text-xs shadow-md shadow-accent-500/20 transition-all flex items-center justify-center gap-1.5"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>Start Course</span>
                    </button>
                    <button
                      onClick={() => setShowCertModal(course)}
                      className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-400 border border-slate-700 transition-colors"
                      title="View Certificate Generator"
                    >
                      <Award className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* Live Embedded Platform Tab */}
      {activeTab === 'embed' && (
        <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-2xl">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-800 pb-4 gap-4">
            <div>
              <h3 className="font-bold text-white text-base flex items-center gap-2">
                <Globe className="w-5 h-5 text-emerald-400" /> Embedded Free Certificate Portals
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">Explore free certificate portals directly inside SkillForge.</p>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <button
                onClick={() => setActiveEmbedUrl('https://skillsbuild.org/')}
                className={`px-3 py-1.5 rounded-xl font-bold transition-colors ${
                  activeEmbedUrl === 'https://skillsbuild.org/' ? 'bg-blue-600 text-white' : 'bg-slate-950 text-slate-400 border border-slate-800'
                }`}
              >
                IBM SkillsBuild
              </button>
              <button
                onClick={() => setActiveEmbedUrl('https://learn.saylor.org/')}
                className={`px-3 py-1.5 rounded-xl font-bold transition-colors ${
                  activeEmbedUrl === 'https://learn.saylor.org/' ? 'bg-emerald-600 text-white' : 'bg-slate-950 text-slate-400 border border-slate-800'
                }`}
              >
                Saylor Academy
              </button>
              <button
                onClick={() => setActiveEmbedUrl('https://www.open.edu/openlearn/')}
                className={`px-3 py-1.5 rounded-xl font-bold transition-colors ${
                  activeEmbedUrl === 'https://www.open.edu/openlearn/' ? 'bg-purple-600 text-white' : 'bg-slate-950 text-slate-400 border border-slate-800'
                }`}
              >
                OpenLearn UK
              </button>
            </div>
          </div>

          <div className="w-full h-[650px] rounded-2xl overflow-hidden border border-slate-800 bg-white">
            <iframe
              src={activeEmbedUrl}
              title="Free Certificate Platform"
              className="w-full h-full border-0"
              allow="accelerometer; ambient-light-sensor; camera; encrypted-media; geolocation; gyroscope; hid; microphone; midi; payment; usb; vr; xr-spatial-tracking"
              sandbox="allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"
            />
          </div>
        </div>
      )}

      {/* Course Detail Modal */}
      {activeCourse && (
        <CourseDetailModal course={activeCourse} onClose={() => setActiveCourse(null)} onGetCert={() => setShowCertModal(activeCourse)} />
      )}

      {/* Certificate Generator Modal */}
      {showCertModal && (
        <CertificateModal course={showCertModal} studentName={user?.name || 'Alex Rivera'} onClose={() => setShowCertModal(null)} />
      )}
    </div>
  );
}

function CourseDetailModal({ course, onClose, onGetCert }) {
  const [activeTab, setActiveTab] = useState('curriculum');
  const [selectedQuizAnswers, setSelectedQuizAnswers] = useState({});

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl my-8">
        <div className="p-6 border-b border-slate-800 flex items-start justify-between bg-slate-950/50">
          <div>
            <span className="px-2.5 py-0.5 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-400 text-[10px] font-bold uppercase">
              {course.category}
            </span>
            <h2 className="text-xl font-bold text-white mt-1">{course.title}</h2>
            <p className="text-xs text-slate-400 mt-1">Taught by {course.instructor} • {course.duration}</p>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-800 text-xs font-semibold px-6 bg-slate-950/30">
          {['curriculum', 'quiz', 'notes'].map((t) => (
            <button
              key={t}
              onClick={() => setActiveTab(t)}
              className={`py-3 px-4 border-b-2 capitalize transition-colors ${
                activeTab === t ? 'border-accent-500 text-accent-400 font-bold' : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="p-6 space-y-4 max-h-[50vh] overflow-y-auto">
          {activeTab === 'curriculum' && (
            <div className="space-y-4">
              {course.curriculum.map((module) => (
                <div key={module.id} className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-2">
                  <h4 className="font-bold text-white text-xs">{module.title}</h4>
                  <ul className="space-y-1.5 text-xs text-slate-400 pl-4 list-disc">
                    {module.lessons.map((lesson, idx) => (
                      <li key={idx} className="hover:text-white transition-colors cursor-pointer">
                        {lesson}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'quiz' && (
            <div className="space-y-4">
              {course.quiz ? (
                course.quiz.map((q, idx) => (
                  <div key={q.id} className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-3">
                    <p className="text-xs font-bold text-white">Q{idx + 1}. {q.question}</p>
                    <div className="space-y-2">
                      {q.options.map((opt, optIdx) => (
                        <button
                          key={optIdx}
                          onClick={() => setSelectedQuizAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                          className={`w-full text-left p-2.5 rounded-xl border text-xs transition-colors ${
                            selectedQuizAnswers[q.id] === optIdx
                              ? optIdx === q.correct
                                ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400 font-bold'
                                : 'bg-rose-500/20 border-rose-500 text-rose-400 font-bold'
                              : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-xs text-slate-400">No quizzes available for this course.</p>
              )}
            </div>
          )}

          {activeTab === 'notes' && (
            <div>
              <textarea
                placeholder="Take notes during your study session..."
                className="w-full h-36 bg-slate-950 border border-slate-800 rounded-2xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-accent-500"
              />
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-800 flex items-center justify-between bg-slate-950/50">
          <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
            <CheckCircle2 className="w-4 h-4" /> 100% Free Certificate Included
          </span>
          <button
            onClick={() => {
              onClose();
              onGetCert();
            }}
            className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-md"
          >
            <Award className="w-4 h-4" /> Generate Certificate
          </button>
        </div>
      </div>
    </div>
  );
}

function CertificateModal({ course, studentName, onClose }) {
  const certId = `SF-CERT-2026-${Math.floor(1000 + Math.random() * 9000)}`;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col">
        {/* Top Control Bar */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950">
          <span className="text-xs font-bold text-white">Certificate Verification Engine</span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="px-3 py-1.5 rounded-xl bg-accent-600 hover:bg-accent-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm"
            >
              <Printer className="w-4 h-4" /> Print / PDF
            </button>
            <button onClick={onClose} className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Certificate Template */}
        <div className="p-8 sm:p-12 bg-white text-slate-900 printable-area text-center space-y-6 relative overflow-hidden border-8 border-accent-600 m-4 rounded-2xl shadow-inner">
          <div className="flex justify-center mb-2">
            <div className="w-12 h-12 rounded-2xl bg-accent-600 flex items-center justify-center text-white font-black text-xl">
              SF
            </div>
          </div>

          <div>
            <p className="text-xs font-bold tracking-widest text-accent-600 uppercase">SkillForge Platform Certificate of Completion</p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-2 font-serif">CERTIFICATE OF MASTERY</h2>
          </div>

          <p className="text-xs text-slate-600 italic">This is proudly awarded to</p>

          <h3 className="text-2xl sm:text-3xl font-bold text-accent-700 underline decoration-accent-300 underline-offset-8">
            {studentName}
          </h3>

          <p className="text-xs text-slate-600 max-w-lg mx-auto leading-relaxed">
            for successfully demonstrating proficiency and completing all coursework, practical assignments, and evaluations in
          </p>

          <h4 className="text-lg sm:text-xl font-extrabold text-slate-900">{course.title}</h4>

          <div className="pt-6 border-t border-slate-200 flex justify-between items-end text-[11px] text-slate-500 font-mono">
            <div>
              <p>Issue Date: August 24, 2026</p>
              <p>Certificate ID: {certId}</p>
            </div>
            <div>
              <p>Verify: https://skillforge.io/verify/{certId}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
