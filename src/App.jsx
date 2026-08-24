import React, { useState } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';

// Context Providers
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { BookmarkProvider } from './context/BookmarkContext';
import { NotificationProvider, useNotifications } from './context/NotificationContext';
import { AIProviderEngine } from './context/AIContext';

// Components
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import GlobalSearchModal from './components/GlobalSearchModal';
import NotificationDrawer from './components/NotificationDrawer';
import Footer from './components/Footer';
import HelpChatbot from './components/HelpChatbot';

// Pages
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import CoursesPage from './pages/CoursesPage';
import InternshipsPage from './pages/InternshipsPage';
import GovtPage from './pages/GovtPage';
import FreeAPIsPage from './pages/FreeAPIsPage';
import ResumeBuilderPage from './pages/ResumeBuilderPage';
import ATSAnalyzerPage from './pages/ATSAnalyzerPage';
import DocSummarizerPage from './pages/DocSummarizerPage';
import CodingPracticePage from './pages/CodingPracticePage';
import GATEPrepPage from './pages/GATEPrepPage';
import AIInterviewPage from './pages/AIInterviewPage';
import UniversalDatasetsPage from './pages/UniversalDatasetsPage';
import ProfilePage from './pages/ProfilePage';
import SettingsPage from './pages/SettingsPage';
import PWAInstallPrompt from './components/PWAInstallPrompt';

function ToastContainer() {
  const { toasts } = useNotifications();
  return (
    <div className="fixed bottom-20 right-4 md:bottom-6 md:right-6 z-50 space-y-2 pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className="p-3.5 rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl text-xs text-white max-w-xs pointer-events-auto animate-in slide-in-from-bottom-2 duration-200"
        >
          <p className="font-bold text-accent-400">{t.title}</p>
          <p className="text-slate-300 mt-0.5">{t.message}</p>
        </div>
      ))}
    </div>
  );
}

// Protected Route Guard
function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/auth" state={{ from: location }} replace />;
  }

  return children;
}

function MainLayout() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const location = useLocation();

  const isPublicPage = location.pathname === '/' || location.pathname === '/auth';

  if (isPublicPage) {
    return (
      <>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/auth" element={<AuthPage />} />
        </Routes>
        <HelpChatbot />
      </>
    );
  }

  return (
    <div className="min-h-screen flex bg-slate-950 text-slate-100 selection:bg-accent-500 selection:text-white">
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 pb-16 md:pb-0">
        <ToastContainer />
        <PWAInstallPrompt />
        {/* Top Navbar */}
        <Navbar
          onOpenSearch={() => setIsSearchOpen(true)}
          onOpenNotifications={() => setIsNotificationsOpen(true)}
        />

        {/* View Routes wrapped with ProtectedRoute */}
        <main className="flex-1 overflow-y-auto">
          <Routes>
            <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
            <Route path="/courses" element={<ProtectedRoute><CoursesPage /></ProtectedRoute>} />
            <Route path="/internships" element={<ProtectedRoute><InternshipsPage /></ProtectedRoute>} />
            <Route path="/govt" element={<ProtectedRoute><GovtPage /></ProtectedRoute>} />
            <Route path="/apis" element={<ProtectedRoute><FreeAPIsPage /></ProtectedRoute>} />
            <Route path="/resume-builder" element={<ProtectedRoute><ResumeBuilderPage /></ProtectedRoute>} />
            <Route path="/ats-analyzer" element={<ProtectedRoute><ATSAnalyzerPage /></ProtectedRoute>} />
            <Route path="/doc-summarizer" element={<ProtectedRoute><DocSummarizerPage /></ProtectedRoute>} />
            <Route path="/coding" element={<ProtectedRoute><CodingPracticePage /></ProtectedRoute>} />
            <Route path="/gate" element={<ProtectedRoute><GATEPrepPage /></ProtectedRoute>} />
            <Route path="/interview" element={<ProtectedRoute><AIInterviewPage /></ProtectedRoute>} />
            <Route path="/datasets" element={<ProtectedRoute><UniversalDatasetsPage /></ProtectedRoute>} />
            <Route path="/bookmarks" element={<ProtectedRoute><UniversalDatasetsPage /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
            <Route path="/settings" element={<ProtectedRoute><SettingsPage /></ProtectedRoute>} />
          </Routes>

          {/* Footer */}
          <Footer />
        </main>
      </div>

      {/* Global Modals, Drawers & Blinking Help Chatbot */}
      <GlobalSearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <NotificationDrawer isOpen={isNotificationsOpen} onClose={() => setIsNotificationsOpen(false)} />
      <ToastContainer />
      <HelpChatbot />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <BookmarkProvider>
          <NotificationProvider>
            <AIProviderEngine>
              <MainLayout />
            </AIProviderEngine>
          </NotificationProvider>
        </BookmarkProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}
