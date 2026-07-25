import React, { useState } from 'react';
import { BookOpen, Award, CheckCircle2, Flame, ArrowRight, Play, Sparkles } from 'lucide-react';
import { LEARNING_MODULES } from '../data';
import { LearningModule } from '../types';

export default function LibraryView() {
  const [modules, setModules] = useState<LearningModule[]>(LEARNING_MODULES);
  const [notification, setNotification] = useState<string | null>(null);

  const handleProgressModule = (id: string) => {
    setModules(prev => prev.map(m => {
      if (m.id === id) {
        const nextProgress = Math.min(m.progress + 15, 100);
        setNotification(`Module "${m.title}" progressed! Current mastery at ${nextProgress}%`);
        setTimeout(() => setNotification(null), 3000);
        return { ...m, progress: nextProgress };
      }
      return m;
    }));
  };

  const books = [
    { title: "Designing Data-Intensive Applications", author: "Martin Kleppmann", desc: "The definitive guide to system design, database internals, and scale." },
    { title: "Cracking the Coding Interview", author: "Gayle Laakmann McDowell", desc: "189 programming questions and solutions ranging from basic to advanced." }
  ];

  return (
    <div className="space-y-10 animate-in fade-in duration-300 text-left relative">
      
      {/* Toast Notification */}
      {notification && (
        <div className="fixed bottom-10 right-10 z-[100] bg-secondary text-on-secondary px-6 py-4 rounded-xl font-bold shadow-2xl flex items-center gap-3 animate-in slide-in-from-bottom-4 duration-300">
          <Sparkles className="w-5 h-5 animate-spin" />
          <span>{notification}</span>
        </div>
      )}

      {/* Header */}
      <section className="space-y-4">
        <h2 className="font-display text-3xl md:text-5xl font-bold text-white tracking-tight">
          Learning <span className="text-primary italic">Library</span>
        </h2>
        <p className="text-on-surface-variant text-base md:text-lg max-w-2xl">
          Deep-dive interactive courses, expert curriculum, and system breakdowns crafted to prepare you for highly competitive roles.
        </p>
      </section>

      {/* Module Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {modules.map((m) => (
          <div key={m.id} className="glass-card rounded-3xl overflow-hidden flex flex-col justify-between group">
            {/* Image banner with Hotlink */}
            <div className="h-44 relative overflow-hidden bg-slate-900">
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                src={m.imageUrl}
                alt={m.title}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent"></div>
              
              {/* Difficulty Tag */}
              <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                m.difficulty === 'Beginner' ? 'bg-secondary/15 text-secondary border border-secondary/10' :
                m.difficulty === 'Intermediate' ? 'bg-primary/15 text-primary border border-primary/10' :
                'bg-tertiary/15 text-tertiary border border-tertiary/10'
              }`}>
                {m.difficulty}
              </span>
            </div>

            {/* Content body */}
            <div className="p-6 flex-grow flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <h3 className="font-display text-xl font-bold text-white group-hover:text-primary transition-colors">
                  {m.title}
                </h3>
                <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
                  {m.description}
                </p>
              </div>

              {/* Progress Bar & Tags */}
              <div className="space-y-4">
                {/* Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {m.tags.map((t, idx) => (
                    <span key={idx} className="bg-white/5 border border-white/5 text-[9px] font-bold font-mono uppercase tracking-wide px-2 py-1 rounded">
                      {t}
                    </span>
                  ))}
                </div>

                {/* Progress indicator */}
                <div className="space-y-1.5 pt-2 border-t border-white/5">
                  <div className="flex justify-between items-center text-[10px] font-semibold text-on-surface-variant">
                    <span>Mastery Progress</span>
                    <span>{m.progress}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full transition-all duration-500"
                      style={{ width: `${m.progress}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => handleProgressModule(m.id)}
                className="w-full py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-primary hover:text-on-primary font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Play className="w-4 h-4 shrink-0" />
                {m.progress === 0 ? "Start Prep Module" : m.progress === 100 ? "Review Module" : "Continue Module"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Recommended Books Section */}
      <section className="space-y-6 pt-10">
        <div className="flex items-center gap-3">
          <BookOpen className="text-primary w-6 h-6" />
          <h3 className="font-display text-2xl font-bold text-white">Recommended Resources</h3>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          {books.map((b, idx) => (
            <div key={idx} className="glass-card p-6 rounded-2xl text-left flex gap-4 items-start bg-slate-900/20 hover:border-primary/20">
              <div className="p-3 rounded-xl bg-primary/10 text-primary mt-1 shrink-0">
                <Flame className="w-5 h-5" />
              </div>
              <div className="space-y-2">
                <h4 className="font-display font-bold text-white text-lg">{b.title}</h4>
                <p className="text-xs text-primary font-semibold">By {b.author}</p>
                <p className="text-xs text-on-surface-variant leading-relaxed">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
