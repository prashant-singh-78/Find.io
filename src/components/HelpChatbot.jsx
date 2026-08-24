import React, { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, Sparkles, MessageSquare, ChevronRight, RefreshCw, User, HelpCircle } from 'lucide-react';
import { NavLink } from 'react-router-dom';

export default function HelpChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputMessage, setInputMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 'msg_1',
      sender: 'bot',
      text: 'Hello! 👋 I am your find.io AI Help Assistant. Ask me anything about courses, internships, 3D WebGL features, resume builder, or coding practice!',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  // Pre-defined Quick Questions & AI Knowledge Base
  const quickQuestions = [
    { text: '📄 How to build an ATS Resume?', action: 'resume' },
    { text: '💻 Where to practice coding?', action: 'coding' },
    { text: '✨ How do 3D effects work?', action: '3d' },
    { text: '💼 How to find paid internships?', action: 'internships' },
    { text: '🎓 How to prepare for GATE CS?', action: 'gate' },
  ];

  const getAIResponse = (userText) => {
    const text = userText.toLowerCase();

    if (text.includes('resume') || text.includes('ats')) {
      return {
        reply: 'You can craft ATS-optimized resumes in our Advanced Resume Builder (/resume-builder) or analyze your existing resume match score in the ATS Analyzer (/ats-analyzer)!',
        link: '/resume-builder',
        linkText: 'Open Resume Builder ➔',
      };
    }
    if (text.includes('code') || text.includes('leetcode') || text.includes('problem')) {
      return {
        reply: 'We have 850+ LeetCode-style coding problems in Python, C++, Java, and JavaScript with an instant WebGL test runner and daily streak tracker!',
        link: '/coding',
        linkText: 'Go to Coding Practice ➔',
      };
    }
    if (text.includes('3d') || text.includes('canvas') || text.includes('effect') || text.includes('blink')) {
      return {
        reply: 'find.io uses Three.js WebGL graphics! You can interact with the 3D Hero scene on the home page or click the "3D Effects" floating widget in the bottom-left corner to switch 3D shapes (Sphere, Torus, Matrix Cubes) and toggle 3D tilt cards!',
        link: '/',
        linkText: 'Explore 3D Hero Canvas ➔',
      };
    }
    if (text.includes('intern') || text.includes('job') || text.includes('career')) {
      return {
        reply: 'Check out our Internship Discovery hub (/internships) for curated paid software engineering & data science internships with a 1-click application tracker!',
        link: '/internships',
        linkText: 'Find Internships ➔',
      };
    }
    if (text.includes('gate') || text.includes('pyq') || text.includes('exam')) {
      return {
        reply: 'Our GATE CS Prep module (/gate) includes 2,500+ topic-wise past year questions from 2015-2025 with step-by-step detailed solutions!',
        link: '/gate',
        linkText: 'Practice GATE PYQs ➔',
      };
    }
    if (text.includes('interview') || text.includes('mock') || text.includes('ai')) {
      return {
        reply: 'Launch our voice & technical AI Interview Simulator (MockMate AI: mockmate-sandy.vercel.app) to practice React, Python, and HR interviews with real-time scoring!',
        link: '/interview',
        linkText: 'Launch MockMate AI Interview ➔',
      };
    }
    if (text.includes('api') || text.includes('free api')) {
      return {
        reply: 'Explore over 30+ free developer APIs for Weather, Finance, Maps, and AI models with zero hidden fees in our Free API Marketplace (/apis)!',
        link: '/apis',
        linkText: 'Browse Free APIs ➔',
      };
    }
    if (text.includes('hello') || text.includes('hi') || text.includes('hey')) {
      return {
        reply: 'Hello there! 👋 How can I assist your career and developer journey on find.io today?',
      };
    }

    return {
      reply: 'Thanks for reaching out! You can explore courses, internships, resume builders, 850+ coding problems, and AI interview simulators on find.io.',
      link: '/dashboard',
      linkText: 'Go to Dashboard ➔',
    };
  };

  const handleSendMessage = (textToSend) => {
    const messageContent = textToSend || inputMessage;
    if (!messageContent.trim()) return;

    const userMsg = {
      id: `user_${Date.now()}`,
      sender: 'user',
      text: messageContent,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputMessage('');
    setIsTyping(true);

    setTimeout(() => {
      const aiRes = getAIResponse(messageContent);
      const botMsg = {
        id: `bot_${Date.now()}`,
        sender: 'bot',
        text: aiRes.reply,
        link: aiRes.link,
        linkText: aiRes.linkText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 600);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Blinking Floating Chatbot Trigger Button */}
      <div className="relative group">
        {/* Continuous Pulsing 3D Glow Aura */}
        <span className="absolute -inset-1 rounded-full bg-gradient-to-r from-accent-500 via-indigo-500 to-purple-500 opacity-75 blur-md animate-pulse group-hover:opacity-100 transition duration-300" />
        
        {/* Blinking Ping Ring */}
        <span className="absolute -top-1 -right-1 flex h-4 w-4 z-20">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 border-2 border-slate-900" />
        </span>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative px-4 py-3.5 rounded-full bg-slate-900 border border-accent-500/50 shadow-2xl text-white font-bold text-xs flex items-center gap-2.5 transition-all transform hover:scale-105 active:scale-95"
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-accent-600 to-indigo-500 flex items-center justify-center text-white shadow-md animate-bounce">
            <Bot className="w-4 h-4" />
          </div>
          <span className="hidden sm:inline font-semibold text-slate-100">AI Help Assistant</span>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        </button>
      </div>

      {/* Interactive Chat Drawer Window */}
      {isOpen && (
        <div className="absolute bottom-16 right-0 w-[350px] sm:w-[400px] h-[520px] rounded-3xl bg-slate-900/95 border border-slate-700 shadow-2xl backdrop-blur-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-6 duration-200 z-50">
          {/* Header */}
          <div className="p-4 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-accent-600 to-indigo-500 flex items-center justify-center text-white shadow-lg">
                  <Bot className="w-5 h-5" />
                </div>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-slate-900" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-white flex items-center gap-1.5">
                  <span>find.io Help AI</span>
                  <Sparkles className="w-3.5 h-3.5 text-accent-400 animate-pulse" />
                </h3>
                <p className="text-[10px] text-emerald-400 font-medium">● Online 24/7 Support</p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3.5 text-xs">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'bot' && (
                  <div className="w-7 h-7 rounded-xl bg-accent-600/30 border border-accent-500/40 flex items-center justify-center text-accent-400 shrink-0">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`max-w-[80%] p-3 rounded-2xl space-y-1.5 ${
                    msg.sender === 'user'
                      ? 'bg-accent-600 text-white rounded-br-none shadow-md'
                      : 'bg-slate-800/80 border border-slate-700/60 text-slate-200 rounded-bl-none shadow-sm'
                  }`}
                >
                  <p className="leading-relaxed">{msg.text}</p>
                  {msg.link && (
                    <div className="pt-1">
                      <NavLink
                        to={msg.link}
                        onClick={() => setIsOpen(false)}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-accent-400 hover:text-accent-300 underline"
                      >
                        {msg.linkText}
                      </NavLink>
                    </div>
                  )}
                  <p className="text-[9px] text-slate-400 text-right opacity-75">{msg.timestamp}</p>
                </div>

                {msg.sender === 'user' && (
                  <div className="w-7 h-7 rounded-xl bg-slate-700 flex items-center justify-center text-slate-300 shrink-0">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-2 items-center text-slate-400 text-[11px] italic">
                <Bot className="w-4 h-4 animate-spin text-accent-400" />
                <span>find.io AI is typing...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestion Chips */}
          <div className="px-3 py-2 bg-slate-950/40 border-t border-slate-800/60 flex gap-1.5 overflow-x-auto text-[10px] scrollbar-none">
            {quickQuestions.map((q) => (
              <button
                key={q.text}
                onClick={() => handleSendMessage(q.text)}
                className="px-2.5 py-1 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/60 whitespace-nowrap transition-colors"
              >
                {q.text}
              </button>
            ))}
          </div>

          {/* Input Footer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="p-3 bg-slate-950/80 border-t border-slate-800 flex items-center gap-2"
          >
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Ask find.io AI Assistant..."
              className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-accent-500"
            />
            <button
              type="submit"
              disabled={!inputMessage.trim()}
              className="p-2 rounded-xl bg-accent-600 hover:bg-accent-500 disabled:opacity-40 text-white transition-all shadow-md"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
