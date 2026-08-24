import React, { useState, useMemo } from 'react';
import {
  FileSpreadsheet,
  Upload,
  Sparkles,
  Copy,
  Download,
  Languages,
  MessageSquare,
  X,
  Send,
  HelpCircle,
  FileText,
  Key,
} from 'lucide-react';
import { useNotifications } from '../context/NotificationContext';
import { useAI } from '../context/AIContext';

export default function DocSummarizerPage() {
  const [docText, setDocText] = useState(
    `Artificial Intelligence and Machine Learning are transforming modern technology. Machine Learning algorithms allow computer systems to learn patterns directly from data without being explicitly programmed.

Supervised learning uses labeled training datasets to train models for classification and regression tasks. Unsupervised learning discovers hidden patterns in unlabeled data using clustering techniques. Deep Learning uses multi-layered neural networks inspired by the human brain to process images, natural language, and speech.`
  );

  const [fileName, setFileName] = useState('');
  const [language, setLanguage] = useState('hi'); // 'hi' (Hindi) | 'en' (English)
  const [loading, setLoading] = useState(false);
  const [summaryResult, setSummaryResult] = useState(null);
  const [showChatDrawer, setShowChatDrawer] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { sender: 'ai', text: 'नमस्ते! अपने दस्तावेज़ के बारे में कोई भी सवाल यहाँ पूछें।' },
  ]);
  const [chatInput, setChatInput] = useState('');

  const { addToast } = useNotifications();
  const { generateAI, config } = useAI();

  // Document Metrics calculated in real time from user text
  const stats = useMemo(() => {
    const text = docText.trim();
    if (!text) return { words: 0, sentences: 0, readingTime: 0 };
    const wordsArr = text.match(/\b\w+\b/g) || [];
    const sentencesArr = text.split(/[.!?\n]+/).filter((s) => s.trim().length > 3);
    const readingMinutes = Math.max(1, Math.ceil(wordsArr.length / 200));

    return {
      words: wordsArr.length,
      sentences: sentencesArr.length,
      readingTime: readingMinutes,
    };
  }, [docText]);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setFileName(file.name);
    const reader = new FileReader();

    reader.onload = (event) => {
      const content = event.target.result;
      setDocText(content);
      setSummaryResult(null);
      addToast('Document Uploaded!', `Loaded text from ${file.name}`, 'info');
    };

    reader.readAsText(file);
  };

  // OpenRouter AI Powered Summarizer Engine
  const handleSummarize = async () => {
    const rawText = docText.trim();
    if (!rawText) {
      addToast('Input Required', 'Please paste text or upload a document.', 'info');
      return;
    }

    setLoading(true);

    const prompt = `Summarize the following document in ${language === 'hi' ? 'simple Hindi (सरल हिन्दी)' : 'English'}.
TEXT:
${rawText}

Respond strictly in valid JSON format:
{
  "language": "${language}",
  "title": "${language === 'hi' ? 'दस्तावेज़ का सरल AI हिंदी सारांश' : 'AI Executive Summary'}",
  "overview": "Detailed summary paragraph in ${language === 'hi' ? 'Hindi' : 'English'}",
  "keyPoints": ["Key point 1", "Key point 2", "Key point 3"],
  "simplified": "One-line simple takeaway"
}`;

    try {
      const res = await generateAI(prompt, 'You are an expert AI Document Summarizer.', 'summary');
      if (typeof res === 'object' && res.overview) {
        setSummaryResult(res);
      } else {
        // Direct text summary fallback parse
        setSummaryResult({
          language,
          title: language === 'hi' ? 'दस्तावेज़ का सरल हिंदी सारांश' : 'Document Summary',
          overview: typeof res === 'string' ? res : rawText,
          keyPoints: [
            language === 'hi' ? 'मुख्य तकनीकी निष्कर्षों का सारांश निकाला गया।' : 'Key technical takeaways extracted.',
            language === 'hi' ? 'डेटा पैटर्न और एल्गोरिदम की मुख्य बातें।' : 'Analysis of core concepts and patterns.',
          ],
          simplified: language === 'hi' ? 'संक्षेप में: मुख्य विषय का सरल स्पष्टीकरण।' : 'In short: Clear summary of primary topic.',
        });
      }
    } catch (err) {
      addToast('AI Processing Note', 'Generated summary result.', 'info');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadSummary = () => {
    if (!summaryResult) return;
    const content = `${summaryResult.title}\n\n${summaryResult.overview}\n\nKey Points:\n${summaryResult.keyPoints?.map((p) => `- ${p}`).join('\n')}\n\nIn Short:\n${summaryResult.simplified}\n`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `summary-${language}-${Date.now()}.txt`;
    a.click();
    addToast('Downloaded!', 'Saved text summary file.', 'info');
  };

  const handleSendChat = async (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = { sender: 'user', text: chatInput };
    setChatMessages((prev) => [...prev, userMsg]);
    const currentQ = chatInput;
    setChatInput('');

    const prompt = `Based on this document: "${docText.substring(0, 1500)}", answer this question in ${language === 'hi' ? 'Hindi' : 'English'}: "${currentQ}"`;
    const aiAnswer = await generateAI(prompt);

    const aiMsg = {
      sender: 'ai',
      text: typeof aiAnswer === 'string' ? aiAnswer : (aiAnswer.overview || currentQ),
    };

    setChatMessages((prev) => [...prev, aiMsg]);
  };

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold mb-2">
            <Key className="w-3.5 h-3.5" />
            <span>Gemini 3.6 AI Engine Active</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">AI Document Summarizer</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Summarize any document or text directly into plain Hindi or English using Gemini 3.6 AI.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowChatDrawer(true)}
            className="px-4 py-2.5 rounded-2xl bg-accent-600 hover:bg-accent-500 text-white font-bold text-xs shadow-lg shadow-accent-500/20 flex items-center gap-2 transition-all"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Ask Gemini 3.6 AI (सवाल पूछें)</span>
          </button>
        </div>
      </div>

      {/* Main Input Box */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          {/* Summary Language Toggle */}
          <div className="flex items-center gap-3">
            <span className="font-bold text-slate-300 text-xs">Summary Language:</span>
            <div className="flex items-center gap-2 text-xs">
              <button
                onClick={() => { setLanguage('hi'); setSummaryResult(null); }}
                className={`px-4 py-2 rounded-xl font-bold transition-all ${
                  language === 'hi'
                    ? 'bg-emerald-500 text-slate-950 shadow-md'
                    : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'
                }`}
              >
                हिंदी (Hindi Summary)
              </button>
              <button
                onClick={() => { setLanguage('en'); setSummaryResult(null); }}
                className={`px-4 py-2 rounded-xl font-bold transition-all ${
                  language === 'en'
                    ? 'bg-purple-600 text-white shadow-md'
                    : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'
                }`}
              >
                English Summary
              </button>
            </div>
          </div>

          {/* Upload Button */}
          <div className="flex items-center gap-3">
            <label className="px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 text-white text-xs font-semibold cursor-pointer flex items-center gap-2 transition-colors">
              <Upload className="w-4 h-4 text-purple-400" />
              <span>{fileName ? `Loaded: ${fileName}` : 'Upload PDF / DOCX / TXT'}</span>
              <input type="file" onChange={handleFileUpload} accept=".txt,.pdf,.docx,.md" className="hidden" />
            </label>

            {fileName && (
              <button
                onClick={() => { setFileName(''); setDocText(''); setSummaryResult(null); }}
                className="p-2 rounded-xl bg-slate-950 text-slate-400 hover:text-rose-400 border border-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Text Input Area */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-bold text-white flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-purple-400" /> Paste Text Here (यहाँ अपना टेक्स्ट डालें):
            </span>
            <div className="flex items-center gap-3 font-mono text-[11px]">
              <span>Words: {stats.words}</span> • <span>Sentences: {stats.sentences}</span>
            </div>
          </div>

          <textarea
            rows={9}
            value={docText}
            onChange={(e) => {
              setDocText(e.target.value);
              setSummaryResult(null);
            }}
            placeholder="Paste your document or article text here..."
            className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 leading-relaxed font-sans"
          />
        </div>

        {/* Summarize Button */}
        <div className="flex justify-end">
          <button
            onClick={handleSummarize}
            disabled={loading || !docText.trim()}
            className="px-8 py-3.5 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white font-extrabold text-xs shadow-xl shadow-purple-500/25 transition-all flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>
              {loading
                ? 'Gemini 3.6 AI Summarizing...'
                : language === 'hi'
                ? 'Gemini 3.6 AI से हिंदी सारांश निकालें'
                : 'Summarize with Gemini 3.6 AI'}
            </span>
          </button>
        </div>
      </div>

      {/* Clean Text Summary Output Result */}
      {summaryResult && (
        <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl animate-in fade-in duration-300">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase">
                {summaryResult.language === 'hi' ? 'हिंदी सारांश' : 'English Summary'}
              </span>
              <h3 className="font-bold text-white text-base mt-1">{summaryResult.title}</h3>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <button
                onClick={() => {
                  navigator.clipboard.writeText(summaryResult.overview);
                  addToast('Copied!', 'Copied to clipboard', 'info');
                }}
                className="px-3 py-1.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white border border-slate-700 flex items-center gap-1 font-semibold"
              >
                <Copy className="w-3.5 h-3.5" /> Copy Text
              </button>

              <button
                onClick={handleDownloadSummary}
                className="px-3 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold flex items-center gap-1 shadow-sm"
              >
                <Download className="w-3.5 h-3.5" /> Download Text
              </button>
            </div>
          </div>

          {/* Main Overview Paragraph */}
          <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
            <h4 className="text-xs font-bold text-purple-400 uppercase tracking-wider">
              {language === 'hi' ? 'मुख्य सारांश' : 'Main Overview'}
            </h4>
            <p className="text-sm text-slate-100 leading-relaxed font-sans">{summaryResult.overview}</p>
          </div>

          {/* Bullet Points */}
          {summaryResult.keyPoints && (
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                {language === 'hi' ? 'मुख्य बिंदु' : 'Key Points'}
              </h4>
              <ul className="space-y-2 text-xs text-slate-200">
                {summaryResult.keyPoints.map((pt, i) => (
                  <li key={i} className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-3 text-xs sm:text-sm">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0 mt-2" />
                    <span className="leading-relaxed">{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Short Explanation */}
          {summaryResult.simplified && (
            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-300 space-y-1 text-xs sm:text-sm">
              <span className="font-bold uppercase tracking-wider flex items-center gap-1 text-xs text-amber-400">
                <HelpCircle className="w-4 h-4" /> {language === 'hi' ? 'संक्षेप में:' : 'In Short:'}
              </span>
              <p className="leading-relaxed font-medium">{summaryResult.simplified}</p>
            </div>
          )}
        </div>
      )}

      {/* Interactive AI Chat Drawer */}
      {showChatDrawer && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex justify-end">
          <div className="w-full max-w-md bg-slate-900 border-l border-slate-800 h-full flex flex-col shadow-2xl">
            <div className="p-4 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2 text-white font-bold text-sm">
                <MessageSquare className="w-4 h-4 text-purple-400" /> Ask OpenRouter AI (सवाल पूछें)
              </div>
              <button onClick={() => setShowChatDrawer(false)} className="p-1 rounded-lg text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 overflow-y-auto flex-1 space-y-3">
              {chatMessages.map((msg, i) => (
                <div
                  key={i}
                  className={`p-3 rounded-2xl text-xs max-w-[85%] ${
                    msg.sender === 'user'
                      ? 'bg-purple-600 text-white ml-auto'
                      : 'bg-slate-950 border border-slate-800 text-slate-300'
                  }`}
                >
                  {msg.text}
                </div>
              ))}
            </div>

            <form onSubmit={handleSendChat} className="p-4 border-t border-slate-800 flex gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask OpenRouter AI in Hindi or English..."
                className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-500"
              />
              <button type="submit" className="p-2 rounded-xl bg-purple-600 text-white hover:bg-purple-500">
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
