import React, { useState, useEffect } from 'react';
import { Download, X, Smartphone, Sparkles } from 'lucide-react';
import { useNotifications } from '../context/NotificationContext';

export default function PWAInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showBanner, setShowBanner] = useState(false);
  const { addToast } = useNotifications();

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowBanner(true);
    };

    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) {
      addToast('App Installed!', 'find.io is ready for desktop & mobile shortcut access.', 'info');
      setShowBanner(false);
      return;
    }

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      addToast('find.io Installed! 🎉', 'App added to your home screen.', 'info');
    }
    setDeferredPrompt(null);
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <div className="fixed top-20 right-4 z-40 p-4 rounded-3xl bg-slate-900 border border-accent-500/40 shadow-2xl max-w-sm animate-in slide-in-from-top-3 duration-300">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-accent-500/20 text-accent-400 border border-accent-500/30 flex items-center justify-center shrink-0">
            <Smartphone className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-white text-xs flex items-center gap-1">
              Install find.io App <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            </h4>
            <p className="text-[11px] text-slate-400 leading-tight mt-0.5">
              Add find.io to your home screen for 1-tap app access.
            </p>
          </div>
        </div>

        <button
          onClick={() => setShowBanner(false)}
          className="p-1 rounded-lg text-slate-500 hover:text-white"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="mt-3 flex justify-end gap-2 text-xs font-bold">
        <button
          onClick={() => setShowBanner(false)}
          className="px-3 py-1.5 rounded-xl bg-slate-950 text-slate-400 hover:text-white border border-slate-800"
        >
          Dismiss
        </button>
        <button
          onClick={handleInstallClick}
          className="px-4 py-1.5 rounded-xl bg-accent-600 hover:bg-accent-500 text-white shadow-md flex items-center gap-1.5"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Install Now</span>
        </button>
      </div>
    </div>
  );
}
