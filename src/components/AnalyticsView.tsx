import React from 'react';
import { TrendingUp, Award, Clock, ArrowUpRight, BarChart3, CheckCircle2, ChevronRight, Activity, Calendar } from 'lucide-react';

interface AnalyticsViewProps {
  currentSessionScore?: string;
  onNavigateTo: (tab: any) => void;
}

export default function AnalyticsView({ currentSessionScore = "85%", onNavigateTo }: AnalyticsViewProps) {
  const historicalSessions = [
    { id: 1, title: "Google Frontend Lead", date: "Oct 24", score: "92%", insight: "Refined state hooks", color: "text-secondary border-secondary/20" },
    { id: 2, title: "Amazon Systems Architect", date: "Oct 21", score: "88%", insight: "Used STAR structure", color: "text-primary border-primary/20" },
    { id: 3, title: "Stripe Product Lead", date: "Oct 15", score: "82%", insight: "Pacing optimization", color: "text-tertiary border-tertiary/20" },
    { id: 4, title: "Netflix Senior UI Core", date: "Oct 08", score: "78%", insight: "Improve system scaling", color: "text-on-surface-variant/80 border-white/10" }
  ];

  // SVG Chart points: (x, y) coordinates for our 6 data points showing growth
  const chartPoints = "30,120 100,105 170,90 240,60 310,45 380,25";
  const areaPoints = "30,120 100,105 170,90 240,60 310,45 380,25 380,180 30,180";

  return (
    <div className="space-y-10 animate-in fade-in duration-300 text-left">
      {/* Header */}
      <section className="space-y-4">
        <h2 className="font-display text-3xl md:text-5xl font-bold text-white tracking-tight">
          Performance <span className="text-primary italic">Analytics</span>
        </h2>
        <p className="text-on-surface-variant text-base md:text-lg max-w-2xl">
          Deep telemetry tracking your growth across algorithmic mastery, core communication, and structural storytelling.
        </p>
      </section>

      {/* Main Grid: Telemetry Cards & Graph */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Graph Area Card */}
        <div className="lg:col-span-8 glass-card p-6 md:p-8 flex flex-col justify-between">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="font-display text-xl font-bold text-white">Readiness Growth Rate</h3>
              <p className="text-xs text-on-surface-variant">Session metrics recorded over the last 30 days.</p>
            </div>
            <div className="flex gap-4 text-xs font-semibold">
              <span className="flex items-center gap-1 text-secondary">
                <span className="w-2.5 h-2.5 bg-secondary rounded-full"></span>
                Completed
              </span>
              <span className="flex items-center gap-1 text-primary">
                <span className="w-2.5 h-2.5 bg-primary rounded-full"></span>
                AI Forecast
              </span>
            </div>
          </div>

          {/* Area Chart Drawing */}
          <div className="flex-grow w-full h-48 md:h-64 relative py-2">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 400 200" preserveAspectRatio="none">
              <defs>
                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#c0c1ff" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#c0c1ff" stopOpacity="0" />
                </linearGradient>
              </defs>
              {/* Grid Lines */}
              <line x1="0" y1="180" x2="400" y2="180" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
              <line x1="0" y1="135" x2="400" y2="135" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
              <line x1="0" y1="90" x2="400" y2="90" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
              <line x1="0" y1="45" x2="400" y2="45" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />

              {/* Area path */}
              <polygon points={areaPoints} fill="url(#chartGradient)" />

              {/* Line path */}
              <polyline points={chartPoints} fill="none" stroke="#c0c1ff" strokeWidth="3" strokeLinecap="round" />

              {/* Node Dots */}
              <circle cx="30" cy="120" r="5" fill="#020617" stroke="#c0c1ff" strokeWidth="2" />
              <circle cx="100" cy="105" r="5" fill="#020617" stroke="#c0c1ff" strokeWidth="2" />
              <circle cx="170" cy="90" r="5" fill="#020617" stroke="#c0c1ff" strokeWidth="2" />
              <circle cx="240" cy="60" r="5" fill="#020617" stroke="#c0c1ff" strokeWidth="2" />
              <circle cx="310" cy="45" r="5" fill="#020617" stroke="#c0c1ff" strokeWidth="2" />
              <circle cx="380" cy="25" r="5" fill="#c0c1ff" strokeWidth="2" />
            </svg>
            <div className="flex justify-between text-[10px] text-on-surface-variant mt-2 font-mono uppercase tracking-wider">
              <span>Sep 30</span>
              <span>Oct 05</span>
              <span>Oct 10</span>
              <span>Oct 15</span>
              <span>Oct 20</span>
              <span>Oct 25</span>
            </div>
          </div>
        </div>

        {/* Telemetry Highlight sidebar */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Average Score block */}
          <div className="glass-card p-6 rounded-2xl flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <Activity className="w-24 h-24 text-white" />
            </div>
            <div>
              <span className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Average Match Rating</span>
              <h4 className="font-display text-5xl font-extrabold text-white mt-2">{currentSessionScore}</h4>
            </div>
            <p className="text-xs text-secondary font-semibold mt-4 flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" />
              +5.4% improvement this week
            </p>
          </div>

          {/* Feedback accuracy block */}
          <div className="glass-card p-6 rounded-2xl flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <CheckCircle2 className="w-24 h-24 text-white" />
            </div>
            <div>
              <span className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Evaluation Fidelity</span>
              <h4 className="font-display text-5xl font-extrabold text-white mt-2">95%</h4>
            </div>
            <p className="text-xs text-on-surface-variant mt-4 leading-relaxed">
              Based on calibration cycles against real expert panels.
            </p>
          </div>
        </div>
      </div>

      {/* Category Grades */}
      <section className="space-y-6">
        <h3 className="font-display text-2xl font-bold text-white">Specific Telemetry Breakdown</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="glass-card p-6 rounded-2xl border-l-4 border-l-primary flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h4 className="font-display font-bold text-white text-lg">Technical Competence</h4>
                <span className="font-display font-extrabold text-primary">90/100</span>
              </div>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Deep comprehension of algorithm design and data structures. Showed exceptional mastery of scalability concepts and tradeoffs.
              </p>
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl border-l-4 border-l-secondary flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h4 className="font-display font-bold text-white text-lg">Behavioral / STAR</h4>
                <span className="font-display font-extrabold text-secondary">70/100</span>
              </div>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Good overall STAR framework structure, but can improve story brevity and inclusion of quantifiable corporate metrics.
              </p>
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl border-l-4 border-l-tertiary flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h4 className="font-display font-bold text-white text-lg">Communication Flow</h4>
                <span className="font-display font-extrabold text-tertiary">80/100</span>
              </div>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Strong vocabulary, engaging pacing, and minimal filler words. Tended to stumble slightly during complex architectural design inquiries.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Historical Sessions table */}
      <section className="space-y-6">
        <h3 className="font-display text-2xl font-bold text-white">Session History</h3>
        <div className="glass-card rounded-2xl overflow-hidden border border-white/5">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-900/50 border-b border-white/5 text-xs font-semibold text-on-surface-variant uppercase tracking-wider">
                  <th className="p-6">Mock Session Title</th>
                  <th className="p-6">Completion Date</th>
                  <th className="p-6">Score</th>
                  <th className="p-6">Key Insight Tip</th>
                  <th className="p-6 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-sm">
                {historicalSessions.map((session) => (
                  <tr key={session.id} className="hover:bg-white/5 transition-colors group">
                    <td className="p-6 font-semibold text-white">{session.title}</td>
                    <td className="p-6 text-on-surface-variant font-mono">{session.date}</td>
                    <td className="p-6 font-bold">
                      <span className={`px-2.5 py-1 rounded-lg border text-xs font-bold ${session.color}`}>
                        {session.score}
                      </span>
                    </td>
                    <td className="p-6 text-on-surface-variant">{session.insight}</td>
                    <td className="p-6 text-center">
                      <button
                        onClick={() => onNavigateTo('interview')}
                        className="text-primary font-bold text-xs inline-flex items-center gap-1 hover:underline cursor-pointer"
                      >
                        Practice Again
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
