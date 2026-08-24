import React, { useState } from 'react';
import {
  FileText,
  Plus,
  Trash2,
  Printer,
  Download,
  Palette,
  Type,
  Layout,
  Save,
  Copy,
  Sparkles,
  Github,
  Linkedin,
  Globe,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  Briefcase,
  Award,
  Code2,
  CheckCircle2,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';
import { useAI } from '../context/AIContext';

export default function ResumeBuilderPage() {
  const { user } = useAuth();
  const { addToast } = useNotifications();
  const { generateAI } = useAI();

  const [activeTemplate, setActiveTemplate] = useState('modern'); // modern | executive | minimal | ats
  const [accentColor, setAccentColor] = useState('#2563EB'); // Default Royal Blue
  const [fontFamily, setFontFamily] = useState('Inter');
  const [isPolishing, setIsPolishing] = useState(false);

  // Initializing Resume State with user details
  const [resumeData, setResumeData] = useState({
    fullName: user?.name || 'Prashant Sharma',
    title: 'Full-Stack Software Engineer & AI Developer',
    email: user?.email || 'prashant@find.io',
    phone: '+91 98765 43210',
    location: 'Bengaluru, India',
    linkedin: user?.socials?.linkedin || 'linkedin.com/in/prashant-sharma',
    github: user?.socials?.github || 'github.com/prashant-dev',
    portfolio: user?.socials?.portfolio || 'prashant.dev',
    summary:
      'Results-driven Computer Science Software Engineer with hands-on expertise building scalable full-stack web applications and AI services using React, Node.js, Python, and FastAPI. Experienced in RESTful microservices, SQL databases, and cloud CI/CD deployments.',

    // Technical Skills
    skills: [
      'React.js',
      'Node.js',
      'Python',
      'FastAPI',
      'TypeScript',
      'Tailwind CSS',
      'PostgreSQL',
      'MongoDB',
      'Docker',
      'Git & GitHub',
      'REST APIs',
      'Machine Learning',
    ],

    // Education Array
    education: [
      {
        id: 'edu_1',
        degree: 'B.Tech in Computer Science & Engineering',
        institution: 'National Institute of Technology (NIT)',
        duration: '2022 - 2026',
        score: 'CGPA: 8.9 / 10.0',
      },
    ],

    // Work Experience Array
    experience: [
      {
        id: 'exp_1',
        role: 'Software Engineering Intern',
        company: 'TechFlow Solutions Inc.',
        duration: 'May 2025 - Aug 2025',
        location: 'Bengaluru, India',
        bullets: [
          'Engineered responsive modular UI components using React.js and Redux Toolkit, improving page load speed by 35% across 20,000+ active user sessions.',
          'Developed robust backend REST API microservices in Node.js and FastAPI with Redis caching, reducing server response latency by 45%.',
          'Automated containerized deployments using Docker and GitHub Actions CI/CD pipelines.',
        ],
      },
    ],

    // Projects Array
    projects: [
      {
        id: 'proj_1',
        title: 'find.io - AI-Powered Career Operating System',
        tech: 'React.js, Three.js, Node.js, Gemini AI, Tailwind CSS',
        link: 'github.com/prashant-dev/find.io',
        bullets: [
          'Architected an all-in-one developer career platform featuring 3D WebGL Web visualizer, ATS resume analyzer, and AI document summarizer.',
          'Integrated Google Gemini 3.6 AI Engine for real-time natural language query resolution and resume metric scoring.',
        ],
      },
      {
        id: 'proj_2',
        title: 'DevMatch - Real-Time Developer Networking Platform',
        tech: 'React, Express.js, Socket.io, MongoDB',
        link: 'github.com/prashant-dev/devmatch',
        bullets: [
          'Built real-time messaging and team discovery system for 5,000+ hackathon participants using WebSockets and Socket.io.',
          'Implemented JWT role-based authentication and BCrypt password encryption.',
        ],
      },
    ],

    // Certificates & Achievements Array
    certificates: [
      {
        id: 'cert_1',
        title: 'AWS Certified Cloud Practitioner',
        issuer: 'Amazon Web Services (AWS)',
        date: '2025',
        credentialUrl: 'aws.amazon.com/verify/cert123',
      },
      {
        id: 'cert_2',
        title: 'Meta Front-End Developer Professional Certificate',
        issuer: 'Meta / Coursera',
        date: '2024',
        credentialUrl: 'coursera.org/verify/meta456',
      },
    ],
  });

  const [newSkillInput, setNewSkillInput] = useState('');

  const templates = [
    { id: 'modern', name: '🔥 Modern Tech SDE' },
    { id: 'executive', name: '💼 Executive Professional' },
    { id: 'minimal', name: '🎯 Minimalist Developer' },
    { id: 'ats', name: '📄 100% ATS Clean' },
  ];

  const colors = [
    { name: 'Royal Blue', hex: '#2563EB' },
    { name: 'Purple AI', hex: '#9333EA' },
    { name: 'Emerald Green', hex: '#059669' },
    { name: 'Crimson Red', hex: '#DC2626' },
    { name: 'Dark Obsidian', hex: '#1E293B' },
  ];

  // Helper Methods for Add/Remove
  const addEducation = () => {
    const newItem = {
      id: `edu_${Date.now()}`,
      degree: 'B.Tech / M.Tech',
      institution: 'University Name',
      duration: '2023 - 2027',
      score: 'CGPA: 8.5 / 10.0',
    };
    setResumeData((prev) => ({ ...prev, education: [...prev.education, newItem] }));
  };

  const removeEducation = (id) => {
    setResumeData((prev) => ({ ...prev, education: prev.education.filter((e) => e.id !== id) }));
  };

  const addExperience = () => {
    const newItem = {
      id: `exp_${Date.now()}`,
      role: 'Software Developer',
      company: 'Company Name',
      duration: 'Jan 2025 - Present',
      location: 'Remote',
      bullets: ['Developed core backend services and React frontend features.'],
    };
    setResumeData((prev) => ({ ...prev, experience: [...prev.experience, newItem] }));
  };

  const removeExperience = (id) => {
    setResumeData((prev) => ({ ...prev, experience: prev.experience.filter((e) => e.id !== id) }));
  };

  const addProject = () => {
    const newItem = {
      id: `proj_${Date.now()}`,
      title: 'New Innovation Project',
      tech: 'React, Python, SQL',
      link: 'github.com/user/project',
      bullets: ['Engineered scalable web application using React and FastAPI.'],
    };
    setResumeData((prev) => ({ ...prev, projects: [...prev.projects, newItem] }));
  };

  const removeProject = (id) => {
    setResumeData((prev) => ({ ...prev, projects: prev.projects.filter((p) => p.id !== id) }));
  };

  const addCertificate = () => {
    const newItem = {
      id: `cert_${Date.now()}`,
      title: 'Professional Certification',
      issuer: 'Organization Name',
      date: '2025',
      credentialUrl: 'certificate-link.com',
    };
    setResumeData((prev) => ({ ...prev, certificates: [...prev.certificates, newItem] }));
  };

  const removeCertificate = (id) => {
    setResumeData((prev) => ({ ...prev, certificates: prev.certificates.filter((c) => c.id !== id) }));
  };

  const handleAddSkill = () => {
    if (!newSkillInput.trim()) return;
    const items = newSkillInput.split(',').map((s) => s.trim()).filter(Boolean);
    setResumeData((prev) => ({ ...prev, skills: [...new Set([...prev.skills, ...items])] }));
    setNewSkillInput('');
  };

  const handleRemoveSkill = (skillToRemove) => {
    setResumeData((prev) => ({ ...prev, skills: prev.skills.filter((s) => s !== skillToRemove) }));
  };

  // AI Bullet Enhancer
  const handleAIPolishBullet = async (targetType, index, bulletIdx, text) => {
    setIsPolishing(true);
    addToast('AI Enhancing...', 'Polishing bullet point with power verbs & metrics', 'info');

    const prompt = `Polish and enhance this resume accomplishment bullet point using active power verbs (Engineered, Implemented, Deployed, Automated) and quantifiable metrics: "${text}"`;

    try {
      const res = await generateAI(prompt);
      const polishedText = typeof res === 'string' ? res.trim() : text;

      if (targetType === 'exp') {
        const updated = [...resumeData.experience];
        updated[index].bullets[bulletIdx] = polishedText;
        setResumeData((prev) => ({ ...prev, experience: updated }));
      } else if (targetType === 'proj') {
        const updated = [...resumeData.projects];
        updated[index].bullets[bulletIdx] = polishedText;
        setResumeData((prev) => ({ ...prev, projects: updated }));
      }
      addToast('Bullet Polished! ✨', 'Enhanced with strong action verbs & metrics.', 'info');
    } catch {
      // Fallback
    } finally {
      setIsPolishing(false);
    }
  };

  // Copy Plain Text for ATS Copy-Pasting
  const handleCopyText = () => {
    const plainText = `${resumeData.fullName.toUpperCase()}
${resumeData.title}
Email: ${resumeData.email} | Phone: ${resumeData.phone} | Location: ${resumeData.location}
LinkedIn: ${resumeData.linkedin} | GitHub: ${resumeData.github} | Portfolio: ${resumeData.portfolio}

SUMMARY:
${resumeData.summary}

TECHNICAL SKILLS:
${resumeData.skills.join(', ')}

WORK EXPERIENCE:
${resumeData.experience
  .map((exp) => `${exp.role} - ${exp.company} (${exp.duration})\n${exp.bullets.map((b) => `- ${b}`).join('\n')}`)
  .join('\n\n')}

PROJECTS:
${resumeData.projects
  .map((p) => `${p.title} [${p.tech}]\nLink: ${p.link}\n${p.bullets.map((b) => `- ${b}`).join('\n')}`)
  .join('\n\n')}

EDUCATION:
${resumeData.education.map((edu) => `${edu.degree} - ${edu.institution} (${edu.duration}) | ${edu.score}`).join('\n')}

CERTIFICATIONS:
${resumeData.certificates.map((cert) => `${cert.title} - ${cert.issuer} (${cert.date})`).join('\n')}
`;

    navigator.clipboard.writeText(plainText);
    addToast('Copied Plain Text!', 'Resume text copied to clipboard for 1-click ATS application pasting.', 'info');
  };

  const handlePrintPDF = () => {
    window.print();
  };

  const handleSaveDraft = () => {
    localStorage.setItem('findio_saved_resume', JSON.stringify(resumeData));
    addToast('Resume Draft Saved!', 'Saved successfully to local storage.', 'info');
  };

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto space-y-6 selection:bg-accent-500 selection:text-white">
      {/* Top Header Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Advanced Resume Builder</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Build recruiter-approved, ATS-friendly tech resumes with real-time side-by-side live preview.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleCopyText}
            className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white font-semibold text-xs border border-slate-800 transition-colors flex items-center gap-1.5"
          >
            <Copy className="w-4 h-4 text-accent-400" /> Copy Text
          </button>
          <button
            onClick={handleSaveDraft}
            className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white font-semibold text-xs border border-slate-800 transition-colors flex items-center gap-1.5"
          >
            <Save className="w-4 h-4 text-emerald-400" /> Save Draft
          </button>
          <button
            onClick={handlePrintPDF}
            className="px-5 py-2.5 rounded-xl bg-accent-600 hover:bg-accent-500 text-white font-bold text-xs shadow-lg shadow-accent-500/25 transition-all flex items-center gap-2"
          >
            <Printer className="w-4 h-4" /> Download PDF / Print
          </button>
        </div>
      </div>

      {/* Builder Customization Toolbar */}
      <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-3xl flex flex-wrap items-center justify-between gap-4 text-xs backdrop-blur-xl">
        {/* Template Switcher */}
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none">
          <span className="font-bold text-slate-300 flex items-center gap-1.5 mr-1">
            <Layout className="w-4 h-4 text-accent-400" /> Template Layout:
          </span>
          {templates.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTemplate(t.id)}
              className={`px-3 py-1.5 rounded-xl font-bold shrink-0 transition-all ${
                activeTemplate === t.id
                  ? 'bg-accent-600 text-white shadow-md'
                  : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {t.name}
            </button>
          ))}
        </div>

        {/* Color Palette & Font Switcher */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-300">Accent:</span>
            <div className="flex items-center gap-1.5">
              {colors.map((c) => (
                <button
                  key={c.hex}
                  onClick={() => setAccentColor(c.hex)}
                  className={`w-5 h-5 rounded-full border transition-transform ${
                    accentColor === c.hex ? 'border-white scale-125 shadow-md' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                  style={{ backgroundColor: c.hex }}
                  title={c.name}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 border-l border-slate-800 pl-3">
            <Type className="w-4 h-4 text-slate-400" />
            <select
              value={fontFamily}
              onChange={(e) => setFontFamily(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1 text-slate-200 text-xs focus:outline-none focus:border-accent-500 font-medium"
            >
              <option value="Inter">Modern (Inter)</option>
              <option value="serif">Corporate (Serif)</option>
              <option value="monospace">Developer (Mono)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Builder Grid: Editor (Left) & Real-time Live Sheet Preview (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column: Interactive Resume Editor Form */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 space-y-6 max-h-[82vh] overflow-y-auto shadow-xl">
          {/* Section 1: Basic Information & Links */}
          <div className="space-y-3">
            <h3 className="font-bold text-white text-xs uppercase tracking-wider border-b border-slate-800 pb-2 flex items-center gap-2">
              <Mail className="w-4 h-4 text-accent-400" /> 1. Personal & Contact Details
            </h3>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Full Name *</label>
                <input
                  type="text"
                  value={resumeData.fullName}
                  onChange={(e) => setResumeData({ ...resumeData, fullName: e.target.value })}
                  placeholder="e.g. Prashant Sharma"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-accent-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Target Job Title *</label>
                <input
                  type="text"
                  value={resumeData.title}
                  onChange={(e) => setResumeData({ ...resumeData, title: e.target.value })}
                  placeholder="e.g. Full-Stack Software Engineer"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-accent-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Email Address *</label>
                <input
                  type="email"
                  value={resumeData.email}
                  onChange={(e) => setResumeData({ ...resumeData, email: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-accent-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Phone Number</label>
                <input
                  type="text"
                  value={resumeData.phone}
                  onChange={(e) => setResumeData({ ...resumeData, phone: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-accent-500"
                />
              </div>

              <div className="col-span-2">
                <label className="block text-slate-400 mb-1 font-semibold">Location / City</label>
                <input
                  type="text"
                  value={resumeData.location}
                  onChange={(e) => setResumeData({ ...resumeData, location: e.target.value })}
                  placeholder="e.g. Bengaluru, India"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-accent-500"
                />
              </div>
            </div>

            {/* Social & Professional Links */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
              <div>
                <label className="block text-slate-400 mb-1 font-semibold flex items-center gap-1">
                  <Linkedin className="w-3.5 h-3.5 text-blue-400" /> LinkedIn
                </label>
                <input
                  type="text"
                  value={resumeData.linkedin}
                  onChange={(e) => setResumeData({ ...resumeData, linkedin: e.target.value })}
                  placeholder="linkedin.com/in/user"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-white focus:outline-none focus:border-accent-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold flex items-center gap-1">
                  <Github className="w-3.5 h-3.5 text-purple-400" /> GitHub
                </label>
                <input
                  type="text"
                  value={resumeData.github}
                  onChange={(e) => setResumeData({ ...resumeData, github: e.target.value })}
                  placeholder="github.com/user"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-white focus:outline-none focus:border-accent-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold flex items-center gap-1">
                  <Globe className="w-3.5 h-3.5 text-emerald-400" /> Portfolio
                </label>
                <input
                  type="text"
                  value={resumeData.portfolio}
                  onChange={(e) => setResumeData({ ...resumeData, portfolio: e.target.value })}
                  placeholder="portfolio.dev"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-white focus:outline-none focus:border-accent-500"
                />
              </div>
            </div>

            {/* Professional Summary */}
            <div className="pt-2">
              <label className="block text-slate-400 mb-1 text-xs font-semibold">Professional Summary / Bio</label>
              <textarea
                rows={3}
                value={resumeData.summary}
                onChange={(e) => setResumeData({ ...resumeData, summary: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-accent-500 leading-relaxed"
              />
            </div>
          </div>

          {/* Section 2: Technical Skills */}
          <div className="space-y-3">
            <h3 className="font-bold text-white text-xs uppercase tracking-wider border-b border-slate-800 pb-2 flex items-center gap-2">
              <Code2 className="w-4 h-4 text-emerald-400" /> 2. Technical Skills & Tools
            </h3>

            <div className="flex flex-wrap gap-1.5">
              {resumeData.skills.map((sk) => (
                <span
                  key={sk}
                  className="px-2.5 py-1 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs font-semibold flex items-center gap-1.5 group"
                >
                  <span>{sk}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveSkill(sk)}
                    className="text-slate-500 hover:text-rose-400 transition-colors"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>

            <div className="flex gap-2 pt-1">
              <input
                type="text"
                value={newSkillInput}
                onChange={(e) => setNewSkillInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddSkill();
                  }
                }}
                placeholder="Add skills (e.g. Docker, GraphQL, Redis)..."
                className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-accent-500"
              />
              <button
                type="button"
                onClick={handleAddSkill}
                className="px-3.5 py-2 rounded-xl bg-accent-600 hover:bg-accent-500 text-white font-bold text-xs shadow-md"
              >
                Add Skill
              </button>
            </div>
          </div>

          {/* Section 3: Work Experience */}
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <h3 className="font-bold text-white text-xs uppercase tracking-wider flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-amber-400" /> 3. Work Experience
              </h3>
              <button
                type="button"
                onClick={addExperience}
                className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-semibold text-[11px] flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5 text-emerald-400" /> Add Experience
              </button>
            </div>

            <div className="space-y-4">
              {resumeData.experience.map((exp, idx) => (
                <div key={exp.id} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3 relative group">
                  <button
                    type="button"
                    onClick={() => removeExperience(exp.id)}
                    className="absolute top-3 right-3 p-1 rounded-lg bg-slate-900 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                    title="Delete Experience"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <label className="block text-slate-400 mb-0.5 text-[11px]">Role / Designation</label>
                      <input
                        type="text"
                        value={exp.role}
                        onChange={(e) => {
                          const updated = [...resumeData.experience];
                          updated[idx].role = e.target.value;
                          setResumeData({ ...resumeData, experience: updated });
                        }}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-white font-bold"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-400 mb-0.5 text-[11px]">Company Name</label>
                      <input
                        type="text"
                        value={exp.company}
                        onChange={(e) => {
                          const updated = [...resumeData.experience];
                          updated[idx].company = e.target.value;
                          setResumeData({ ...resumeData, experience: updated });
                        }}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-400 mb-0.5 text-[11px]">Duration / Dates</label>
                      <input
                        type="text"
                        value={exp.duration}
                        onChange={(e) => {
                          const updated = [...resumeData.experience];
                          updated[idx].duration = e.target.value;
                          setResumeData({ ...resumeData, experience: updated });
                        }}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-400 mb-0.5 text-[11px]">Location</label>
                      <input
                        type="text"
                        value={exp.location}
                        onChange={(e) => {
                          const updated = [...resumeData.experience];
                          updated[idx].location = e.target.value;
                          setResumeData({ ...resumeData, experience: updated });
                        }}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-white"
                      />
                    </div>
                  </div>

                  {/* Bullet Points */}
                  <div className="space-y-2 pt-1 text-xs">
                    <label className="block text-slate-400 font-semibold text-[11px]">
                      Accomplishments (1 bullet per line):
                    </label>
                    {exp.bullets.map((b, bIdx) => (
                      <div key={bIdx} className="flex gap-2">
                        <textarea
                          rows={2}
                          value={b}
                          onChange={(e) => {
                            const updated = [...resumeData.experience];
                            updated[idx].bullets[bIdx] = e.target.value;
                            setResumeData({ ...resumeData, experience: updated });
                          }}
                          className="flex-1 bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-200 text-xs leading-relaxed"
                        />
                        <button
                          type="button"
                          onClick={() => handleAIPolishBullet('exp', idx, bIdx, b)}
                          disabled={isPolishing}
                          className="p-2 rounded-lg bg-accent-600/20 hover:bg-accent-600 border border-accent-500/40 text-accent-300 hover:text-white shrink-0 self-start transition-all"
                          title="AI Polish with Action Verbs & Metrics"
                        >
                          <Sparkles className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 4: Projects */}
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <h3 className="font-bold text-white text-xs uppercase tracking-wider flex items-center gap-2">
                <Code2 className="w-4 h-4 text-purple-400" /> 4. Projects & Portfolio
              </h3>
              <button
                type="button"
                onClick={addProject}
                className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-semibold text-[11px] flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5 text-emerald-400" /> Add Project
              </button>
            </div>

            <div className="space-y-4">
              {resumeData.projects.map((proj, idx) => (
                <div key={proj.id} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3 relative">
                  <button
                    type="button"
                    onClick={() => removeProject(proj.id)}
                    className="absolute top-3 right-3 p-1 rounded-lg bg-slate-900 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <label className="block text-slate-400 mb-0.5 text-[11px]">Project Title</label>
                      <input
                        type="text"
                        value={proj.title}
                        onChange={(e) => {
                          const updated = [...resumeData.projects];
                          updated[idx].title = e.target.value;
                          setResumeData({ ...resumeData, projects: updated });
                        }}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-white font-bold"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-400 mb-0.5 text-[11px]">Tech Stack Tags</label>
                      <input
                        type="text"
                        value={proj.tech}
                        onChange={(e) => {
                          const updated = [...resumeData.projects];
                          updated[idx].tech = e.target.value;
                          setResumeData({ ...resumeData, projects: updated });
                        }}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-white"
                      />
                    </div>

                    <div className="col-span-2">
                      <label className="block text-slate-400 mb-0.5 text-[11px]">GitHub / Live Link</label>
                      <input
                        type="text"
                        value={proj.link}
                        onChange={(e) => {
                          const updated = [...resumeData.projects];
                          updated[idx].link = e.target.value;
                          setResumeData({ ...resumeData, projects: updated });
                        }}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-white"
                      />
                    </div>
                  </div>

                  <div className="space-y-2 pt-1 text-xs">
                    <label className="block text-slate-400 font-semibold text-[11px]">Project Accomplishments:</label>
                    {proj.bullets.map((b, bIdx) => (
                      <div key={bIdx} className="flex gap-2">
                        <textarea
                          rows={2}
                          value={b}
                          onChange={(e) => {
                            const updated = [...resumeData.projects];
                            updated[idx].bullets[bIdx] = e.target.value;
                            setResumeData({ ...resumeData, projects: updated });
                          }}
                          className="flex-1 bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-200 text-xs leading-relaxed"
                        />
                        <button
                          type="button"
                          onClick={() => handleAIPolishBullet('proj', idx, bIdx, b)}
                          disabled={isPolishing}
                          className="p-2 rounded-lg bg-purple-600/20 hover:bg-purple-600 border border-purple-500/40 text-purple-300 hover:text-white shrink-0 self-start transition-all"
                          title="AI Polish with Action Verbs"
                        >
                          <Sparkles className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 5: Education */}
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <h3 className="font-bold text-white text-xs uppercase tracking-wider flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-blue-400" /> 5. Education
              </h3>
              <button
                type="button"
                onClick={addEducation}
                className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-semibold text-[11px] flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5 text-emerald-400" /> Add Education
              </button>
            </div>

            <div className="space-y-3">
              {resumeData.education.map((edu, idx) => (
                <div key={edu.id} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3 relative">
                  <button
                    type="button"
                    onClick={() => removeEducation(edu.id)}
                    className="absolute top-3 right-3 p-1 rounded-lg bg-slate-900 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <label className="block text-slate-400 mb-0.5 text-[11px]">Degree / Major</label>
                      <input
                        type="text"
                        value={edu.degree}
                        onChange={(e) => {
                          const updated = [...resumeData.education];
                          updated[idx].degree = e.target.value;
                          setResumeData({ ...resumeData, education: updated });
                        }}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-white font-bold"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-400 mb-0.5 text-[11px]">Institution / College</label>
                      <input
                        type="text"
                        value={edu.institution}
                        onChange={(e) => {
                          const updated = [...resumeData.education];
                          updated[idx].institution = e.target.value;
                          setResumeData({ ...resumeData, education: updated });
                        }}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-400 mb-0.5 text-[11px]">Duration / Year</label>
                      <input
                        type="text"
                        value={edu.duration}
                        onChange={(e) => {
                          const updated = [...resumeData.education];
                          updated[idx].duration = e.target.value;
                          setResumeData({ ...resumeData, education: updated });
                        }}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-400 mb-0.5 text-[11px]">Score / CGPA</label>
                      <input
                        type="text"
                        value={edu.score}
                        onChange={(e) => {
                          const updated = [...resumeData.education];
                          updated[idx].score = e.target.value;
                          setResumeData({ ...resumeData, education: updated });
                        }}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-white"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 6: Certificates & Achievements */}
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <h3 className="font-bold text-white text-xs uppercase tracking-wider flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-400" /> 6. Certifications & Achievements
              </h3>
              <button
                type="button"
                onClick={addCertificate}
                className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-semibold text-[11px] flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5 text-emerald-400" /> Add Certificate
              </button>
            </div>

            <div className="space-y-3">
              {resumeData.certificates.map((cert, idx) => (
                <div key={cert.id} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3 relative">
                  <button
                    type="button"
                    onClick={() => removeCertificate(cert.id)}
                    className="absolute top-3 right-3 p-1 rounded-lg bg-slate-900 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <label className="block text-slate-400 mb-0.5 text-[11px]">Certificate Name</label>
                      <input
                        type="text"
                        value={cert.title}
                        onChange={(e) => {
                          const updated = [...resumeData.certificates];
                          updated[idx].title = e.target.value;
                          setResumeData({ ...resumeData, certificates: updated });
                        }}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-white font-bold"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-400 mb-0.5 text-[11px]">Issuer</label>
                      <input
                        type="text"
                        value={cert.issuer}
                        onChange={(e) => {
                          const updated = [...resumeData.certificates];
                          updated[idx].issuer = e.target.value;
                          setResumeData({ ...resumeData, certificates: updated });
                        }}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-white"
                      />
                    </div>

                    <div className="col-span-2">
                      <label className="block text-slate-400 mb-0.5 text-[11px]">Credential URL / ID</label>
                      <input
                        type="text"
                        value={cert.credentialUrl}
                        onChange={(e) => {
                          const updated = [...resumeData.certificates];
                          updated[idx].credentialUrl = e.target.value;
                          setResumeData({ ...resumeData, certificates: updated });
                        }}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-white"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Real-Time Live Printable Resume Sheet Preview */}
        <div
          className="bg-white text-slate-900 rounded-3xl p-8 shadow-2xl printable-area min-h-[850px] text-xs space-y-5 border border-slate-200"
          style={{ fontFamily }}
        >
          {/* Header Section */}
          <div
            className={`pb-4 border-b-2 ${
              activeTemplate === 'executive'
                ? 'text-center'
                : activeTemplate === 'ats'
                ? 'border-slate-300 pb-2'
                : 'flex flex-col justify-between'
            }`}
            style={{ borderColor: activeTemplate === 'ats' ? '#334155' : accentColor }}
          >
            <h1
              className="text-3xl font-black uppercase tracking-tight"
              style={{ color: activeTemplate === 'ats' ? '#0f172a' : accentColor }}
            >
              {resumeData.fullName}
            </h1>
            <p className="text-sm font-bold text-slate-700 mt-1">{resumeData.title}</p>

            <div
              className={`flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-600 mt-2.5 font-medium ${
                activeTemplate === 'executive' ? 'justify-center' : ''
              }`}
            >
              <span className="flex items-center gap-1">
                <Mail className="w-3 h-3 text-slate-500" /> {resumeData.email}
              </span>
              <span className="flex items-center gap-1">
                <Phone className="w-3 h-3 text-slate-500" /> {resumeData.phone}
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3 text-slate-500" /> {resumeData.location}
              </span>
              {resumeData.linkedin && (
                <span className="flex items-center gap-1 text-slate-700 font-semibold">
                  <Linkedin className="w-3 h-3 text-blue-600" /> {resumeData.linkedin}
                </span>
              )}
              {resumeData.github && (
                <span className="flex items-center gap-1 text-slate-700 font-semibold">
                  <Github className="w-3 h-3 text-slate-800" /> {resumeData.github}
                </span>
              )}
              {resumeData.portfolio && (
                <span className="flex items-center gap-1 text-slate-700 font-semibold">
                  <Globe className="w-3 h-3 text-emerald-600" /> {resumeData.portfolio}
                </span>
              )}
            </div>
          </div>

          {/* Summary Section */}
          {resumeData.summary && (
            <div>
              <h4
                className="font-extrabold uppercase tracking-wider text-[11px] mb-1.5 pb-1 border-b"
                style={{ color: activeTemplate === 'ats' ? '#0f172a' : accentColor, borderColor: '#e2e8f0' }}
              >
                Professional Summary
              </h4>
              <p className="text-slate-700 leading-relaxed font-sans text-xs">{resumeData.summary}</p>
            </div>
          )}

          {/* Technical Skills Section */}
          {resumeData.skills.length > 0 && (
            <div>
              <h4
                className="font-extrabold uppercase tracking-wider text-[11px] mb-2 pb-1 border-b"
                style={{ color: activeTemplate === 'ats' ? '#0f172a' : accentColor, borderColor: '#e2e8f0' }}
              >
                Technical Skills & Tools
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {resumeData.skills.map((sk) => (
                  <span
                    key={sk}
                    className="px-2.5 py-1 rounded bg-slate-100 text-slate-800 font-semibold text-[11px] border border-slate-200"
                  >
                    {sk}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Experience Section */}
          {resumeData.experience.length > 0 && (
            <div>
              <h4
                className="font-extrabold uppercase tracking-wider text-[11px] mb-3 pb-1 border-b"
                style={{ color: activeTemplate === 'ats' ? '#0f172a' : accentColor, borderColor: '#e2e8f0' }}
              >
                Work Experience
              </h4>
              <div className="space-y-3.5">
                {resumeData.experience.map((exp) => (
                  <div key={exp.id} className="space-y-1">
                    <div className="flex justify-between items-baseline font-bold text-slate-900">
                      <span className="text-xs">
                        {exp.role} — <span className="text-slate-700 font-semibold">{exp.company}</span>
                      </span>
                      <span className="text-[10px] text-slate-500 font-semibold">{exp.duration} | {exp.location}</span>
                    </div>
                    <ul className="list-disc pl-4 space-y-1 text-slate-700 text-xs">
                      {exp.bullets.map((b, i) => (
                        <li key={i} className="leading-relaxed">
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Projects Section */}
          {resumeData.projects.length > 0 && (
            <div>
              <h4
                className="font-extrabold uppercase tracking-wider text-[11px] mb-3 pb-1 border-b"
                style={{ color: activeTemplate === 'ats' ? '#0f172a' : accentColor, borderColor: '#e2e8f0' }}
              >
                Projects & Technical Works
              </h4>
              <div className="space-y-3.5">
                {resumeData.projects.map((proj) => (
                  <div key={proj.id} className="space-y-1">
                    <div className="flex justify-between items-baseline font-bold text-slate-900">
                      <span className="text-xs">
                        {proj.title} {proj.link && <span className="text-[10px] font-normal text-blue-600 underline">({proj.link})</span>}
                      </span>
                      <span className="text-[10px] text-slate-500 font-mono font-semibold">{proj.tech}</span>
                    </div>
                    <ul className="list-disc pl-4 space-y-1 text-slate-700 text-xs">
                      {proj.bullets.map((b, i) => (
                        <li key={i} className="leading-relaxed">
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education Section */}
          {resumeData.education.length > 0 && (
            <div>
              <h4
                className="font-extrabold uppercase tracking-wider text-[11px] mb-2 pb-1 border-b"
                style={{ color: activeTemplate === 'ats' ? '#0f172a' : accentColor, borderColor: '#e2e8f0' }}
              >
                Education
              </h4>
              <div className="space-y-2">
                {resumeData.education.map((edu) => (
                  <div key={edu.id} className="flex justify-between items-baseline text-slate-800">
                    <div>
                      <span className="font-bold text-xs">{edu.degree}</span>
                      <span className="text-slate-600"> — {edu.institution}</span>
                    </div>
                    <div className="text-[10px] text-slate-500 font-medium">
                      <span>{edu.duration}</span> • <span className="font-semibold text-slate-700">{edu.score}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Certificates Section */}
          {resumeData.certificates.length > 0 && (
            <div>
              <h4
                className="font-extrabold uppercase tracking-wider text-[11px] mb-2 pb-1 border-b"
                style={{ color: activeTemplate === 'ats' ? '#0f172a' : accentColor, borderColor: '#e2e8f0' }}
              >
                Certifications & Achievements
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {resumeData.certificates.map((cert) => (
                  <div key={cert.id} className="p-2 rounded bg-slate-50 border border-slate-200">
                    <p className="font-bold text-slate-900">{cert.title}</p>
                    <p className="text-[10px] text-slate-600">{cert.issuer} ({cert.date})</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
