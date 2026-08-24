import React, { useState } from 'react';
import {
  Database,
  Sparkles,
  ExternalLink,
  Search,
  Globe,
  Layers,
  Zap,
  Download,
  BarChart3,
  Maximize2,
} from 'lucide-react';

export default function UniversalDatasetsPage() {
  const [showEmbedded, setShowEmbedded] = useState(false);
  const targetUrl = 'https://deta-hub.vercel.app/';

  const handleLaunchExternal = () => {
    window.open(targetUrl, '_blank', 'noopener,noreferrer');
  };

  const datasetCategories = [
    { title: '🔥 AI & LLM Fine-Tuning Datasets', desc: 'Curated JSONL and Parquet datasets for training LLMs, Instruction Tuning, and RAG pipelines.', count: '1,200+ Datasets' },
    { title: '📊 Computer Vision & Image Corpora', desc: 'Annotated bounding box, segmentation, and classification image sets for YOLO and OpenCV.', count: '850+ Datasets' },
    { title: '📈 Financial & Market Time-Series', desc: 'Historical stock prices, crypto telemetry, sentiment feeds, and macroeconomic indicator sets.', count: '640+ Datasets' },
    { title: '🌐 NLP & Text Analytics Corpora', desc: 'Multilingual text corpora, sentiment analysis sets, and translation parallel texts in Hindi & English.', count: '950+ Datasets' },
  ];

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto space-y-8 selection:bg-cyan-500 selection:text-slate-950">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold mb-3">
            <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
            <span>DataHub Universal Open Datasets</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Universal AI & Data Science Datasets
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Access thousands of curated machine learning, NLP, computer vision, and analytics datasets powered by <strong className="text-cyan-300 font-mono">DataHub</strong>.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleLaunchExternal}
            className="px-6 py-3.5 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-xs shadow-xl shadow-cyan-500/30 transition-all flex items-center gap-2"
          >
            <span>Launch DataHub (New Tab)</span>
            <ExternalLink className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Interactive Hero Launch Banner */}
      <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-cyan-950/70 via-slate-900 to-slate-950 border border-cyan-500/30 shadow-2xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl group-hover:bg-cyan-500/20 transition-all pointer-events-none" />

        <div className="max-w-2xl space-y-5 relative z-10">
          <div className="w-14 h-14 rounded-2xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400 shadow-xl shadow-cyan-500/20">
            <Database className="w-7 h-7" />
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-snug">
            Explore Open Data & AI Training Corpora on DataHub
          </h2>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Download CSV, Parquet, JSONL, and Image datasets for Machine Learning models, Exploratory Data Analysis, and Academic Research directly on <strong className="text-cyan-300">deta-hub.vercel.app</strong>.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={handleLaunchExternal}
              className="px-8 py-4 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-sm shadow-2xl shadow-cyan-500/40 transition-all transform hover:scale-105 flex items-center gap-2"
            >
              <Database className="w-4 h-4" />
              <span>Open Universal Datasets (deta-hub.vercel.app)</span>
              <ExternalLink className="w-4 h-4" />
            </button>

            <button
              onClick={() => setShowEmbedded(!showEmbedded)}
              className="px-6 py-4 rounded-2xl bg-slate-800/80 hover:bg-slate-700 text-slate-200 font-bold text-sm border border-slate-700 transition-colors flex items-center gap-2"
            >
              <Maximize2 className="w-4 h-4 text-cyan-400" />
              <span>{showEmbedded ? 'Hide Embedded Explorer' : 'Open Embedded Explorer Below'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Dataset Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {datasetCategories.map((cat) => (
          <div
            key={cat.title}
            onClick={handleLaunchExternal}
            className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 hover:border-cyan-500/50 transition-all cursor-pointer group shadow-xl flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-[10px] font-bold uppercase">
                  {cat.count}
                </span>
                <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-all" />
              </div>

              <h3 className="font-bold text-white text-base group-hover:text-cyan-400 transition-colors">
                {cat.title}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">{cat.desc}</p>
            </div>

            <div className="pt-4 flex items-center gap-2 text-xs font-bold text-cyan-400">
              <span>Explore Category on DataHub</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </div>
          </div>
        ))}
      </div>

      {/* Embedded Web Viewer */}
      {showEmbedded && (
        <div className="bg-slate-900/90 border border-cyan-500/40 rounded-3xl p-4 shadow-2xl space-y-3 animate-in fade-in duration-300">
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-300">
              <Globe className="w-4 h-4 text-cyan-400" />
              <span>Embedded View: <strong className="text-white font-mono">{targetUrl}</strong></span>
            </div>
            <button
              onClick={handleLaunchExternal}
              className="px-3 py-1 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs flex items-center gap-1"
            >
              <span>Open Fullscreen</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="w-full h-[650px] rounded-2xl overflow-hidden border border-slate-800 bg-slate-950">
            <iframe
              src={targetUrl}
              title="DataHub Universal Datasets Explorer"
              className="w-full h-full border-0"
              allow="clipboard-write;"
            />
          </div>
        </div>
      )}
    </div>
  );
}
