import React, { useState } from 'react';
import { ActiveTab, CandidateStats, RecentActivity } from './types';
import { INITIAL_STATS, INITIAL_ACTIVITIES } from './data';
import HomeView from './components/HomeView';
import DashboardView from './components/DashboardView';
import ResumeView from './components/ResumeView';
import LiveInterviewView from './components/LiveInterviewView';
import AnalyticsView from './components/AnalyticsView';
import LibraryView from './components/LibraryView';
import { Sparkles, LayoutDashboard, FileText, Video, BarChart3, BookOpen, LogOut, Menu, X } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [stats, setStats] = useState<CandidateStats>(INITIAL_STATS);
  const [activities, setActivities] = useState<RecentActivity[]>(INITIAL_ACTIVITIES);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // When a mock session is successfully completed, update stats and activities in real-time!
  const handleSessionComplete = (score: string) => {
    // Increment completed interviews count
    setStats(prev => ({
      ...prev,
      interviewsCompleted: prev.interviewsCompleted + 1,
      readinessPercentage: Math.min(prev.readinessPercentage + 2, 100)
    }));

    // Add new activity log
    const newAct: RecentActivity = {
      id: `act-${Date.now()}`,
      title: "Interactive AI Practice - Kai",
      date: "Today",
      type: "Mock Interview",
      score: score,
      icon: "chat_bubble",
      categoryColor: "text-secondary bg-secondary/10"
    };

    setActivities(prev => [newAct, ...prev]);
  };

  const handleTabChange = (tab: ActiveTab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigationItems = [
    { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
    { id: 'resume', label: 'Resume Intel', icon: FileText },
    { id: 'interview', label: 'Practice (KAI)', icon: Video },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'library', label: 'Library', icon: BookOpen },
  ] as const;

  return (
    <div className="relative min-h-screen flex flex-col bg-[#020617] text-on-surface">
      {/* Ambient glassmorphism gradient blobs */}
      <div className="mesh-gradient" />

      {/* Primary Top Header Navigation */}
      <header className="sticky top-0 z-50 bg-[#020617]/70 backdrop-blur-md border-b border-white/5 px-4 md:px-10 h-20 flex items-center justify-between">
        <div className="flex items-center gap-10">
          {/* Logo */}
          <div 
            onClick={() => handleTabChange('home')}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center shadow-lg shadow-primary/20 group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5 text-on-primary font-bold" />
            </div>
            <span className="font-display text-2xl font-black tracking-tight text-white group-hover:text-primary transition-colors">
              Interv<span className="text-primary italic">AI</span>
            </span>
          </div>

          {/* Desktop Nav */}
          {activeTab !== 'home' && (
            <nav className="hidden lg:flex items-center gap-1">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleTabChange(item.id)}
                    className={`h-11 px-5 rounded-xl text-sm font-semibold flex items-center gap-2.5 transition-all cursor-pointer ${
                      isActive
                        ? 'bg-primary/10 text-primary border border-primary/20'
                        : 'text-on-surface-variant hover:text-white hover:bg-white/5 border border-transparent'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </button>
                );
              })}
            </nav>
          )}
        </div>

        {/* Action button or profile bubble */}
        <div className="flex items-center gap-4">
          {activeTab === 'home' ? (
            <button
              onClick={() => handleTabChange('dashboard')}
              className="bg-primary text-on-primary-container h-11 px-6 rounded-xl font-semibold text-sm hover:brightness-110 active:scale-95 transition-all shadow-lg shadow-primary/20 cursor-pointer"
            >
              Access Dashboard
            </button>
          ) : (
            <div className="flex items-center gap-4">
              {/* Profile info */}
              <div className="hidden sm:flex items-center gap-3 text-right">
                <div>
                  <p className="font-semibold text-sm text-white">Alex Chen</p>
                  <p className="text-[10px] text-secondary font-mono">Senior Candidate</p>
                </div>
                <img 
                  className="w-10 h-10 rounded-full object-cover border border-primary/20" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCQ3IQK-nyp8kyc6KnUzupZbfiQrKasuYjl6FAe9JIqQfoUbzvVhkVFRgpXMta_0dRNF6e2-BiCyDv0kfhtbqct9d3vHo5s92cMC-uwwQXevUJ_VDzW8WiVkBRIGTPeCR_eCyDee4YC42TVSiimcmDwj97JJAXaXkHbwdeFi9n-qaWYRZTspDL_--fDjNTVaqBVfB9f7qfFCKjqCNgrcZ9cu32aTP97tRLgr3zg6bO9StYFQ9LLEZwq0FQy_VB8R_mQb65QZlAeW139" 
                  alt="Alex Chen Profile Photo" 
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Home / Logout button */}
              <button
                onClick={() => handleTabChange('home')}
                className="p-2.5 rounded-xl bg-white/5 border border-white/5 hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/10 transition-all cursor-pointer text-on-surface-variant"
                title="Exit to Landing"
              >
                <LogOut className="w-5 h-5" />
              </button>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2.5 rounded-xl bg-white/5 text-white cursor-pointer"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && activeTab !== 'home' && (
        <div className="lg:hidden fixed inset-x-0 top-20 z-40 bg-[#020617]/95 backdrop-blur-xl border-b border-white/5 p-4 space-y-2 animate-in slide-in-from-top-4 duration-200">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleTabChange(item.id)}
                className={`w-full h-12 px-4 rounded-xl text-sm font-semibold flex items-center gap-3 transition-all ${
                  isActive
                    ? 'bg-primary/10 text-primary'
                    : 'text-on-surface-variant hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Primary Dynamic Main Content Render Area */}
      <main className="flex-grow max-w-7xl mx-auto px-4 py-12 md:px-10 w-full">
        {activeTab === 'home' && (
          <HomeView onStart={() => handleTabChange('dashboard')} />
        )}
        {activeTab === 'dashboard' && (
          <DashboardView stats={stats} activities={activities} onNavigateTo={handleTabChange} />
        )}
        {activeTab === 'resume' && (
          <ResumeView />
        )}
        {activeTab === 'interview' && (
          <LiveInterviewView onNavigateTo={handleTabChange} onSessionComplete={handleSessionComplete} />
        )}
        {activeTab === 'analytics' && (
          <AnalyticsView currentSessionScore={stats.atsScore + "%"} onNavigateTo={handleTabChange} />
        )}
        {activeTab === 'library' && (
          <LibraryView />
        )}
      </main>

      {/* Footer Content */}
      <footer className="border-t border-white/5 bg-slate-950/40 py-12 px-4 md:px-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-secondary flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-on-primary font-bold" />
            </div>
            <span className="font-display font-bold text-white">IntervAI</span>
          </div>
          <p className="text-xs text-on-surface-variant/40">
            &copy; {new Date().getFullYear()} IntervAI. All rights reserved. Precision interview simulation environment.
          </p>
          <div className="flex gap-6 text-xs text-on-surface-variant/50">
            <a href="#features" onClick={() => handleTabChange('home')} className="hover:text-primary transition-colors">Features</a>
            <a href="#how-it-works" onClick={() => handleTabChange('home')} className="hover:text-primary transition-colors">How it Works</a>
            <a href="#faq" onClick={() => handleTabChange('home')} className="hover:text-primary transition-colors">FAQs</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
