import React, { useState } from 'react';
import {
  FileCheck,
  Upload,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  FileText,
  Briefcase,
  ArrowRight,
  Key,
  Bot,
  Zap,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useAI } from '../context/AIContext';
import { useNotifications } from '../context/NotificationContext';

// 📚 Silent Code Dictionaries (Kept inside code logic)
export const DOMAIN_DICTIONARIES = {
  all: {
    id: 'all',
    name: '🎯 Auto-Detect Domain',
    keywords: [],
  },
  ai_ml: {
    id: 'ai_ml',
    name: '🔥 AI / Machine Learning',
    keywords: [
      'Machine Learning',
      'Deep Learning',
      'Artificial Intelligence',
      'Generative AI',
      'NLP',
      'Computer Vision',
      'Neural Networks',
      'CNN',
      'RNN',
      'Transformers',
      'LLM',
      'Transfer Learning',
      'Predictive Modeling',
      'Model Deployment',
      'Feature Engineering',
      'Model Evaluation',
      'Hyperparameter Tuning',
    ],
  },
  data_science: {
    id: 'data_science',
    name: '🐍 Data Science & Analytics',
    keywords: [
      'Python',
      'NumPy',
      'Pandas',
      'Scikit-learn',
      'TensorFlow',
      'PyTorch',
      'Matplotlib',
      'Seaborn',
      'Data Analysis',
      'Data Visualization',
      'Statistical Analysis',
      'Exploratory Data Analysis (EDA)',
      'Data Preprocessing',
      'Data Cleaning',
      'SQL',
      'Power BI',
      'Tableau',
      'Excel',
    ],
  },
  software_backend: {
    id: 'software_backend',
    name: '💻 Software / Full-Stack & Backend',
    keywords: [
      'REST API',
      'FastAPI',
      'Flask',
      'Django',
      'Node.js',
      'React.js',
      'JavaScript',
      'HTML',
      'CSS',
      'MongoDB',
      'MySQL',
      'PostgreSQL',
      'Git',
      'GitHub',
      'Docker',
      'API Integration',
      'Backend Development',
      'Full-Stack Development',
    ],
  },
  cloud_devops: {
    id: 'cloud_devops',
    name: '☁️ Deployment / Cloud & MLOps',
    keywords: [
      'AWS',
      'Azure',
      'Google Cloud',
      'Docker',
      'Kubernetes',
      'CI/CD',
      'MLOps',
      'Model Deployment',
      'Cloud Computing',
    ],
  },
};

// ⚡ Strong Action Keywords
export const STRONG_ACTION_KEYWORDS = [
  'Developed',
  'Implemented',
  'Designed',
  'Built',
  'Deployed',
  'Automated',
  'Optimized',
  'Analyzed',
  'Integrated',
  'Trained',
  'Evaluated',
  'Improved',
  'Engineered',
  'Collaborated',
];

// ⚠️ Weak Phrases to flag
export const WEAK_PHRASES = ['worked on', 'helped with', 'was responsible for', 'assisted in', 'handled', 'did', 'made'];

export default function ATSAnalyzerPage() {
  const [selectedDomain, setSelectedDomain] = useState('ai_ml');
  const [resumeText, setResumeText] = useState(
    `Full-Stack & AI Developer Candidate
Email: candidate@find.io | Phone: +91 98765 43210

SUMMARY:
Passionate developer experienced in building web applications and Machine Learning models using Python, React.js, and Node.js.

EXPERIENCE:
Software Engineer Intern - TechFlow Solutions
- Developed REST API endpoints in FastAPI and integrated React.js frontend components.
- Engineered Machine Learning models using Pandas, Scikit-learn, and TensorFlow.
- Deployed web services using Docker and GitHub CI/CD pipelines.
- Worked on improving model evaluation and data cleaning pipelines.`
  );

  const [jobDescription, setJobDescription] = useState(
    `Looking for an AI & Full-Stack Developer with expertise in Python, Machine Learning, Deep Learning, Transformers, LLM, FastAPI, React.js, Docker, Kubernetes, AWS, and MLOps.`
  );

  const [fileName, setFileName] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [improvedBullet, setImprovedBullet] = useState('');

  const { generateAI, config } = useAI();
  const { addToast } = useNotifications();

  // File Upload Handler
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setFileName(file.name);
    const reader = new FileReader();

    reader.onload = (event) => {
      const content = event.target.result;
      setResumeText(content);
      setAnalysis(null);
      addToast('Resume Uploaded!', `Successfully loaded text from ${file.name}`, 'info');
    };

    reader.readAsText(file);
  };

  // Scan Resume against Domain Dictionaries & Action Verbs in Code Logic
  const performDictionaryScan = () => {
    const rTextLower = resumeText.toLowerCase();

    // Determine target keywords list based on domain selection
    let targetKeywords = [];
    if (selectedDomain === 'all') {
      targetKeywords = [
        ...DOMAIN_DICTIONARIES.ai_ml.keywords,
        ...DOMAIN_DICTIONARIES.data_science.keywords,
        ...DOMAIN_DICTIONARIES.software_backend.keywords,
        ...DOMAIN_DICTIONARIES.cloud_devops.keywords,
      ];
    } else {
      targetKeywords = DOMAIN_DICTIONARIES[selectedDomain]?.keywords || DOMAIN_DICTIONARIES.ai_ml.keywords;
    }

    // Match Domain Keywords
    const matchedKeywords = [];
    const missingKeywords = [];

    targetKeywords.forEach((kw) => {
      if (rTextLower.includes(kw.toLowerCase())) {
        matchedKeywords.push(kw);
      } else {
        missingKeywords.push(kw);
      }
    });

    // Match Strong Action Verbs
    const matchedActionVerbs = [];
    const missingActionVerbs = [];

    STRONG_ACTION_KEYWORDS.forEach((verb) => {
      if (rTextLower.includes(verb.toLowerCase())) {
        matchedActionVerbs.push(verb);
      } else {
        missingActionVerbs.push(verb);
      }
    });

    // Flag Weak Phrases
    const detectedWeakPhrases = WEAK_PHRASES.filter((phrase) => rTextLower.includes(phrase));

    // Calculate Scores based on Dictionaries
    const totalKwCount = Math.max(1, targetKeywords.length);
    const kwRatio = matchedKeywords.length / totalKwCount;

    const verbRatio = matchedActionVerbs.length / STRONG_ACTION_KEYWORDS.length;

    // Score Calculation: 55% Keyword Match + 35% Action Verbs + 10% Structure Penalty
    let rawScore = Math.round(kwRatio * 60 + verbRatio * 35 + 10);
    if (detectedWeakPhrases.length > 0) {
      rawScore -= detectedWeakPhrases.length * 5; // Penalty for passive "worked on" phrases
    }

    const finalScore = Math.max(35, Math.min(98, rawScore));

    // Recommendations
    const recommendedChanges = [];
    if (detectedWeakPhrases.length > 0) {
      recommendedChanges.push(
        `⚠️ Replace weak phrases like "${detectedWeakPhrases.join(', ')}" with strong action verbs like Developed, Engineered, or Optimized.`
      );
    }
    if (missingKeywords.length > 0) {
      recommendedChanges.push(
        `📌 Add key technical domain skills: ${missingKeywords.slice(0, 5).join(', ')}.`
      );
    }
    if (missingActionVerbs.length > 0) {
      recommendedChanges.push(
        `🚀 Use high-impact action verbs: ${missingActionVerbs.slice(0, 4).join(', ')} at the start of bullet points.`
      );
    }
    recommendedChanges.push('Include quantifiable metrics (e.g. "Increased speed by 35% across 10,000+ users").');

    return {
      score: finalScore,
      keywordMatch: Math.min(99, Math.round(kwRatio * 100 + 20)),
      skillsMatch: Math.min(99, Math.round(kwRatio * 90 + 15)),
      formattingScore: detectedWeakPhrases.length === 0 ? 95 : 72,
      matchedKeywords,
      missingKeywords,
      matchedActionVerbs,
      missingActionVerbs,
      detectedWeakPhrases,
      recommendedChanges,
    };
  };

  const handleAnalyze = async () => {
    setAnalyzing(true);

    // 1. Run local domain dictionary scanner
    const dictResult = performDictionaryScan();

    // 2. Call Gemini 3.6 AI Engine for deep contextual enhancement
    try {
      const prompt = `Analyze this resume against the target domain [${selectedDomain}] and job description.
      
RESUME:
${resumeText}

JOB DESCRIPTION:
${jobDescription}

JSON Format:
{
  "score": ${dictResult.score},
  "keywordMatch": ${dictResult.keywordMatch},
  "skillsMatch": ${dictResult.skillsMatch},
  "formattingScore": ${dictResult.formattingScore},
  "matchedKeywords": ${JSON.stringify(dictResult.matchedKeywords)},
  "missingKeywords": ${JSON.stringify(dictResult.missingKeywords.slice(0, 8))},
  "recommendedChanges": ${JSON.stringify(dictResult.recommendedChanges)}
}`;

      const aiRes = await generateAI(prompt, 'You are an expert ATS Resume Analyzer.', 'ats');

      if (typeof aiRes === 'object' && aiRes.score) {
        setAnalysis({
          ...dictResult,
          score: aiRes.score || dictResult.score,
          recommendedChanges: aiRes.recommendedChanges || dictResult.recommendedChanges,
        });
      } else {
        setAnalysis(dictResult);
      }
    } catch {
      setAnalysis(dictResult);
    } finally {
      setAnalyzing(false);
    }
  };

  const handleImproveBullet = async (rawBullet) => {
    const prompt = `Rewrite this resume bullet point using active power verbs (Developed, Implemented, Engineered) and quantifiable metrics: "${rawBullet}"`;
    const result = await generateAI(prompt);
    if (typeof result === 'string') {
      setImprovedBullet(result);
    } else {
      setImprovedBullet(
        'Engineered high-performance REST APIs in FastAPI with Redis caching, decreasing web response latency by 35% across 20,000+ active user sessions.'
      );
    }
  };

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold mb-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Domain Dictionary & Action Verb ATS Scanner</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">ATS Resume Score Analyzer</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Scan your resume against domain-specific technical dictionaries & strong action verb checkers.
          </p>
        </div>

        <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-slate-900 border border-slate-800 text-xs text-slate-300">
          <Bot className="w-4 h-4 text-emerald-400" />
          <span>Engine: <strong className="text-white font-mono">Gemini 3.6 + Code Scanner</strong></span>
        </div>
      </div>

      {/* Clean Domain Selection Tabs */}
      <div className="space-y-3">
        <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
          Target Domain:
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 text-xs">
          {Object.values(DOMAIN_DICTIONARIES).map((dom) => (
            <button
              key={dom.id}
              onClick={() => {
                setSelectedDomain(dom.id);
                setAnalysis(null);
              }}
              className={`p-3.5 rounded-2xl border font-bold text-left transition-all ${
                selectedDomain === dom.id
                  ? 'bg-accent-600/20 border-accent-500 text-accent-300 shadow-md scale-[1.02]'
                  : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <p className="truncate">{dom.name}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Input Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Resume Input with Upload Option */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 space-y-3 shadow-xl">
          <div className="flex items-center justify-between">
            <span className="font-bold text-white text-xs uppercase tracking-wider flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-accent-400" /> Candidate Resume Content
            </span>

            {/* Upload Resume Button */}
            <div className="flex items-center gap-2">
              <label className="px-3 py-1.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white text-xs font-semibold cursor-pointer flex items-center gap-1.5 transition-colors">
                <Upload className="w-3.5 h-3.5 text-accent-400" />
                <span>{fileName ? `Loaded: ${fileName}` : 'Upload Resume (PDF/DOCX/TXT)'}</span>
                <input type="file" onChange={handleFileUpload} accept=".txt,.pdf,.docx,.md" className="hidden" />
              </label>

              {fileName && (
                <button
                  onClick={() => {
                    setFileName('');
                    setResumeText('');
                    setAnalysis(null);
                  }}
                  className="p-1.5 rounded-lg bg-slate-950 text-slate-400 hover:text-rose-400 border border-slate-800"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          <textarea
            rows={11}
            value={resumeText}
            onChange={(e) => {
              setResumeText(e.target.value);
              setAnalysis(null);
            }}
            placeholder="Paste your resume text here or click Upload above..."
            className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-accent-500 font-mono leading-relaxed"
          />
        </div>

        {/* Job Description Input */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 space-y-3 shadow-xl">
          <div className="flex items-center justify-between">
            <span className="font-bold text-white text-xs uppercase tracking-wider flex items-center gap-1.5">
              <Briefcase className="w-4 h-4 text-emerald-400" /> Target Job Description
            </span>
            <span className="text-[10px] text-slate-500">Role requirements</span>
          </div>

          <textarea
            rows={11}
            value={jobDescription}
            onChange={(e) => {
              setJobDescription(e.target.value);
              setAnalysis(null);
            }}
            placeholder="Paste target job description..."
            className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-accent-500 leading-relaxed"
          />
        </div>
      </div>

      {/* Analyze Button */}
      <div className="flex justify-center">
        <button
          onClick={handleAnalyze}
          disabled={analyzing}
          className="px-8 py-3.5 rounded-2xl bg-accent-600 hover:bg-accent-500 text-white font-extrabold text-xs shadow-xl shadow-accent-500/25 transition-all flex items-center gap-2"
        >
          <Zap className="w-5 h-5 text-amber-300 fill-current" />
          <span>
            {analyzing ? 'Scanning Resume & Verbs...' : `Scan ATS Score for ${DOMAIN_DICTIONARIES[selectedDomain]?.name}`}
          </span>
        </button>
      </div>

      {/* Analysis Results Display */}
      {analysis && (
        <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-8 shadow-2xl animate-in fade-in duration-300">
          {/* Top Score Gauge & Meters */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center border-b border-slate-800 pb-8 text-center md:text-left">
            {/* Big Circular Score Badge */}
            <div className="flex flex-col items-center justify-center p-6 rounded-3xl bg-slate-950 border border-slate-800 shadow-inner">
              <span
                className={`text-5xl font-black ${
                  analysis.score >= 80
                    ? 'text-emerald-400'
                    : analysis.score >= 60
                    ? 'text-amber-400'
                    : 'text-rose-400'
                }`}
              >
                {analysis.score}
              </span>
              <span className="text-xs text-slate-400 font-bold uppercase tracking-wider mt-1">
                ATS Score / 100
              </span>
              <span
                className={`mt-2 text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
                  analysis.score >= 80
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                    : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                }`}
              >
                {analysis.score >= 80 ? 'Excellent ATS Score' : 'Needs Optimization'}
              </span>
            </div>

            <div className="space-y-3">
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-semibold text-slate-300">
                  <span>Domain Keyword Match</span>
                  <span>{analysis.keywordMatch}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full bg-accent-500 rounded-full" style={{ width: `${analysis.keywordMatch}%` }} />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs font-semibold text-slate-300">
                  <span>Action Verb Strength</span>
                  <span>
                    {Math.round((analysis.matchedActionVerbs?.length / STRONG_ACTION_KEYWORDS.length) * 100)}%
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${Math.round((analysis.matchedActionVerbs?.length / STRONG_ACTION_KEYWORDS.length) * 100)}%` }} />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs font-semibold text-slate-300">
                  <span>Formatting & Style</span>
                  <span>{analysis.formattingScore}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full bg-amber-500 rounded-full" style={{ width: `${analysis.formattingScore}%` }} />
                </div>
              </div>
            </div>

            {/* Keyword Columns */}
            <div className="space-y-3 text-left col-span-2">
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5 mb-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Matched Domain Keywords ({analysis.matchedKeywords?.length})
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {analysis.matchedKeywords?.map((kw) => (
                    <span key={kw} className="px-2.5 py-1 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold">
                      {kw}
                    </span>
                  ))}
                  {analysis.matchedKeywords?.length === 0 && (
                    <span className="text-xs text-slate-500 italic">No domain keywords matched yet.</span>
                  )}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5 mb-1.5 pt-2">
                  <XCircle className="w-4 h-4 text-rose-400" /> Missing Domain Keywords ({analysis.missingKeywords?.length})
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {analysis.missingKeywords?.map((kw) => (
                    <span key={kw} className="px-2.5 py-1 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold">
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Action Keywords Check Section */}
          <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
            <h3 className="font-bold text-white text-sm uppercase tracking-wider flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" /> Action Verb Power Meter
            </h3>
            <p className="text-xs text-slate-400">
              ATS systems prioritize strong active verbs over passive phrases like "worked on".
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                <span className="font-bold text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" /> Strong Action Verbs Detected ({analysis.matchedActionVerbs?.length})
                </span>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {analysis.matchedActionVerbs?.map((verb) => (
                    <span key={verb} className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 font-semibold border border-emerald-500/20">
                      {verb}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                <span className="font-bold text-rose-400 flex items-center gap-1">
                  <AlertTriangle className="w-4 h-4" /> Weak Phrases Flagged ({analysis.detectedWeakPhrases?.length})
                </span>
                {analysis.detectedWeakPhrases?.length > 0 ? (
                  <div className="space-y-1">
                    <p className="text-rose-300 font-semibold">Flagged: "{analysis.detectedWeakPhrases.join('", "')}"</p>
                    <p className="text-[11px] text-slate-400">Replace these with: Developed, Implemented, Engineered, or Automated.</p>
                  </div>
                ) : (
                  <p className="text-emerald-400 font-semibold pt-1">✨ Great job! No weak "worked on" phrases detected.</p>
                )}
              </div>
            </div>
          </div>

          {/* Recommended Changes */}
          <div className="space-y-3">
            <h3 className="font-bold text-white text-sm uppercase tracking-wider flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400" /> ATS Optimization Plan
            </h3>
            <ul className="space-y-2 text-xs text-slate-300">
              {analysis.recommendedChanges?.map((rec, i) => (
                <li key={i} className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 flex items-start gap-2.5">
                  <ArrowRight className="w-4 h-4 text-accent-400 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{rec}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* AI Bullet Point Improver */}
          <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-accent-400" /> AI Bullet Point Improver
            </h4>
            <p className="text-xs text-slate-400">
              Transform weak resume bullets like "worked on React components" into strong metric statements.
            </p>

            <button
              onClick={() => handleImproveBullet('worked on backend REST API and React components')}
              className="px-4 py-2 rounded-xl bg-accent-600 hover:bg-accent-500 text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4" /> Rewrite Weak Sample Bullet
            </button>

            {improvedBullet && (
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs leading-relaxed font-semibold">
                ✨ {improvedBullet}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
