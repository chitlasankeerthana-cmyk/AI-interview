import React from 'react';
import { FileText, Video, Award, Code, Brain, MessageSquare, Sparkles, ArrowRight } from 'lucide-react';
import { CandidateStats, RecentActivity, ActiveTab } from '../types';

interface DashboardViewProps {
  stats: CandidateStats;
  activities: RecentActivity[];
  onNavigateTo: (tab: ActiveTab) => void;
}

export default function DashboardView({ stats, activities, onNavigateTo }: DashboardViewProps) {
  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Welcome Header */}
      <div className="text-left">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-white tracking-tight">Welcome back, Alex.</h2>
        <p className="text-on-surface-variant text-sm md:text-base mt-2">You're in the top 15% of candidates this week. Keep up the momentum.</p>
      </div>

      {/* Stats Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* ATS Score */}
        <div
          onClick={() => onNavigateTo('resume')}
          className="glass-card p-6 flex flex-col justify-between group hover:border-primary/40 cursor-pointer"
        >
          <div className="flex justify-between items-start">
            <span className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">ATS Score</span>
            <span className="p-2 rounded-lg bg-secondary/10 text-secondary">
              <FileText className="w-5 h-5" />
            </span>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="font-display text-4xl font-bold text-white">{stats.atsScore}%</span>
            <span className="text-xs font-bold text-secondary">+2.4%</span>
          </div>
        </div>

        {/* Interviews Completed */}
        <div
          onClick={() => onNavigateTo('interview')}
          className="glass-card p-6 flex flex-col justify-between group hover:border-primary/40 cursor-pointer"
        >
          <div className="flex justify-between items-start">
            <span className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">Interviews Completed</span>
            <span className="p-2 rounded-lg bg-primary/10 text-primary">
              <Video className="w-5 h-5" />
            </span>
          </div>
          <div className="mt-4">
            <span className="font-display text-4xl font-bold text-white">{stats.interviewsCompleted}</span>
          </div>
        </div>

        {/* Readiness Score */}
        <div
          onClick={() => onNavigateTo('analytics')}
          className="glass-card p-6 flex flex-col justify-between group hover:border-primary/40 cursor-pointer"
        >
          <div className="flex justify-between items-start">
            <span className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">Readiness Score</span>
            <span className="p-2 rounded-lg bg-tertiary/10 text-tertiary">
              <Award className="w-5 h-5" />
            </span>
          </div>
          <div className="mt-4 flex items-center gap-4">
            <span className="font-display text-4xl font-bold text-white">{stats.readinessScore}</span>
            <div className="h-2 w-24 bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-tertiary rounded-full transition-all duration-1000" 
                style={{ width: `${stats.readinessPercentage}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Radar Chart + Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Radar Chart Section */}
        <div className="lg:col-span-7 glass-card p-6 md:p-8 flex flex-col">
          <h3 className="font-display text-xl font-semibold text-white text-left mb-6">Skill Assessment</h3>
          <div className="flex-grow flex items-center justify-center py-4 min-h-[300px]">
            <svg className="w-full max-w-[320px] h-auto overflow-visible" viewBox="0 0 400 400">
              {/* Grid circles */}
              <circle className="radar-grid" cx="200" cy="200" fill="none" r="150"></circle>
              <circle className="radar-grid" cx="200" cy="200" fill="none" r="100"></circle>
              <circle className="radar-grid" cx="200" cy="200" fill="none" r="50"></circle>
              {/* Axis lines */}
              <line className="radar-grid" x1="200" x2="200" y1="50" y2="350"></line>
              <line className="radar-grid" x1="50" x2="350" y1="200" y2="200"></line>
              {/* Radar area */}
              {/* Technical: 0.9, Behavioral: 0.7, Communication: 0.8, Problem Solving: 0.85 */}
              <polygon className="radar-area" points="200,65 305,200 200,320 80,200"></polygon>
              
              {/* Outer boundary lines */}
              <polygon points="200,50 350,200 200,350 50,200" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1"></polygon>
              
              {/* Labels */}
              <text className="font-display font-medium text-xs fill-on-surface-variant" textAnchor="middle" x="200" y="32">Technical</text>
              <text className="font-display font-medium text-xs fill-on-surface-variant" textAnchor="start" x="360" y="204">Behavioral</text>
              <text className="font-display font-medium text-xs fill-on-surface-variant" textAnchor="middle" x="200" y="375">Communication</text>
              <text className="font-display font-medium text-xs fill-on-surface-variant" textAnchor="end" x="40" y="204">Problem Solving</text>
            </svg>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-5 glass-card p-6 md:p-8 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-display text-xl font-semibold text-white">Recent Activity</h3>
              <button 
                onClick={() => onNavigateTo('analytics')}
                className="text-primary font-semibold text-sm hover:underline cursor-pointer"
              >
                View All
              </button>
            </div>
            
            <div className="space-y-4">
              {activities.map((act) => {
                let ActivityIcon = Code;
                if (act.icon === 'psychology') ActivityIcon = Brain;
                if (act.icon === 'chat_bubble') ActivityIcon = MessageSquare;

                return (
                  <div 
                    key={act.id} 
                    className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors group"
                  >
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${act.categoryColor}`}>
                      <ActivityIcon className="w-5 h-5" />
                    </div>
                    <div className="flex-grow text-left">
                      <h4 className="font-semibold text-white text-sm">{act.title}</h4>
                      <p className="text-xs text-on-surface-variant">{act.date} • {act.type}</p>
                    </div>
                    <div className="text-right">
                      <span className={`text-sm font-bold ${act.score === 'N/A' ? 'text-on-surface-variant' : 'text-secondary'}`}>
                        {act.score}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Recommended AI Action Row */}
      <div className="glass-card overflow-hidden border-primary/20 bg-gradient-to-r from-primary/10 to-transparent p-1">
        <div className="bg-surface-container-lowest p-6 md:p-8 rounded-[14px] flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-6 text-left">
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
              <Sparkles className="text-primary w-8 h-8" />
            </div>
            <div>
              <span className="text-xs font-semibold text-primary uppercase tracking-wider font-display">Recommended AI Action</span>
              <h3 className="font-display text-xl font-bold text-white mt-1">Improve your React hooks knowledge</h3>
              <p className="text-sm text-on-surface-variant max-w-xl mt-1">
                Our analysis of your last Google mock interview suggests refreshing useEffect and custom hook patterns to boost your technical score.
              </p>
            </div>
          </div>
          <button 
            onClick={() => onNavigateTo('library')}
            className="whitespace-nowrap px-8 py-4 bg-primary text-on-primary font-bold rounded-full hover:scale-105 active:scale-95 transition-all shadow-lg shadow-primary/20 flex items-center gap-2 cursor-pointer"
          >
            Start Prep Module
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
