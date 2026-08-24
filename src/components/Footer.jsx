import React from 'react';
import { NavLink } from 'react-router-dom';
import { Flame, Github, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-400 text-xs py-10 px-6 mt-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-3">
          <div className="flex items-center gap-2 font-bold text-lg text-white">
            <div className="w-8 h-8 rounded-lg bg-accent-600 flex items-center justify-center text-white">
              <Flame className="w-4 h-4" />
            </div>
            <span>find<span className="text-accent-500">.io</span></span>
          </div>
          <p className="text-slate-500 leading-relaxed">
            Everything you need to learn, practice and get hired — powered by AI & 3D WebGL visuals. One unified platform for student developers.
          </p>
        </div>

        <div>
          <h4 className="font-bold text-white mb-3 uppercase tracking-wider text-[11px]">Platform</h4>
          <ul className="space-y-2">
            <li><NavLink to="/courses" className="hover:text-accent-400 transition-colors">Courses & Certificates</NavLink></li>
            <li><NavLink to="/internships" className="hover:text-accent-400 transition-colors">Internship Finder</NavLink></li>
            <li><NavLink to="/apis" className="hover:text-accent-400 transition-colors">Free API Marketplace</NavLink></li>
            <li><NavLink to="/coding" className="hover:text-accent-400 transition-colors">Coding Practice</NavLink></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-white mb-3 uppercase tracking-wider text-[11px]">AI Career Tools</h4>
          <ul className="space-y-2">
            <li><NavLink to="/resume-builder" className="hover:text-accent-400 transition-colors">Resume Builder</NavLink></li>
            <li><NavLink to="/ats-analyzer" className="hover:text-accent-400 transition-colors">ATS Resume Analyzer</NavLink></li>
            <li><NavLink to="/doc-summarizer" className="hover:text-accent-400 transition-colors">AI Document Summarizer</NavLink></li>
            <li><NavLink to="/interview" className="hover:text-accent-400 transition-colors">AI Mock Interviews</NavLink></li>
            <li><NavLink to="/gate" className="hover:text-accent-400 transition-colors">GATE Preparation</NavLink></li>
          </ul>
        </div>

        <div className="space-y-3">
          <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">Connect</h4>
          <div className="flex items-center gap-3">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white transition-colors">
              <Github className="w-4 h-4" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white transition-colors">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white transition-colors">
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
          <p className="text-slate-500">© 2026 find.io Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
