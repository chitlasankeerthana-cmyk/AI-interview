import React, { useState } from 'react';
import { Bolt, Sparkles, ArrowRight, CheckCircle2, ChevronDown, MessageSquare, Video, ShieldAlert } from 'lucide-react';
import { TESTIMONIALS, FAQS } from '../data';

interface HomeViewProps {
  onStart: () => void;
}

export default function HomeView({ onStart }: HomeViewProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative min-h-[795px] flex items-center overflow-hidden px-4 md:px-10">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/80 to-background"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center w-full">
          <div className="space-y-8 text-left">
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 px-4 py-1.5 rounded-full">
              <Sparkles className="text-primary w-4 h-4" />
              <span className="text-primary text-xs font-semibold uppercase tracking-wider font-display">Next-Gen Interview AI</span>
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-none">
              Master Your Next Interview with <span className="text-gradient-primary">AI.</span>
            </h1>
            <p className="text-on-surface-variant text-base md:text-lg max-w-xl">
              The enterprise-grade platform for AI-powered resume analysis, live mock interviews, and personalized coaching designed to land you the dream job.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={onStart}
                className="bg-primary text-on-primary-container h-14 px-8 rounded-xl font-semibold text-base flex items-center justify-center gap-2 hover:brightness-110 active:scale-95 transition-all shadow-xl shadow-primary/20 cursor-pointer"
              >
                Start Practicing Now
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={onStart}
                className="glass-card h-14 px-8 rounded-xl font-semibold text-base flex items-center justify-center gap-2 hover:bg-white/10 transition-all cursor-pointer"
              >
                View Demo
              </button>
            </div>
            
            <div className="flex items-center gap-6 pt-4 text-on-surface-variant/70">
              <div className="flex -space-x-3">
                <img className="w-10 h-10 rounded-full border-2 border-surface object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBH3dVGs3hN-7FzzOZBgJJyf2INa4MNTTNUo2jLdH1vw3-0jZczVuHyd67d2gG11aOdswsH3ifntjZOq9oCfND1ydZ2N07rZcKT9sRtP5WszLUdnnRKmuO5W_4P4qa5hxkXQvr-rFC0spk1cHFxUQblDVonbKoo1nM3x_-pwX5gPX9rLdpzmnBgtfayTacwrF5VOW2ymE2iXKhbOLnn6ay8cr06nyYhTyu6A2-cMwhR0EKUkxx__u5JEGg7Cd2aTiuZ7BLfIWIrZovj" alt="Candidate 1" referrerPolicy="no-referrer" />
                <img className="w-10 h-10 rounded-full border-2 border-surface object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEUsGgfaPXiVIr7X9__8gasWGYWRm4hlZ0nd7YP6YKhgz6jZ0-2n09JVBO3FQ2DHijq1ItL7L30GD6OVBM-xNz7x7lN4foaJkNItKXZYaQfAg--dutAa9eHBf-Un2_Bobt_e5Y9n3W34oXyk-_eiHt7_5AxA3AJk9WKuKfiiCWkXqXe3pCPbzYV9tnrnSIOtySwqX51mawUjGeZLwsrGYnxrozYdAu97VblJ9z-FV5GlcK_Ybw2K013sDAzy38GN6LVOeEuiX26nBC" alt="Candidate 2" referrerPolicy="no-referrer" />
                <img className="w-10 h-10 rounded-full border-2 border-surface object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCUrDJdcJnZYpbtxospRnz_5vVi1U8GYfO2R9iAiKAEBAlN4og3jqLvWWPhO4awqLBl0vxEgOoH3dP_QpcS_hMG-i6eAnm21qAB6fwnblXvkAGPJzLaX4G9Osr8oK0g-XPYnO-4RE1UQsBU4f5BIsaffYnShHQnFX-kITpJ3Lzn32YDOnXRe-M2OhFunBDpHM9-DuXMN2pC7_CoNf6A2G1GXcquZvMUTZXSRKIgZEBXAgwAttAMmyPo37F45twFy_MA9YdkccfWt-D0" alt="Candidate 3" referrerPolicy="no-referrer" />
              </div>
              <p className="text-sm font-medium">Joined by 10,000+ candidates at FAANG companies</p>
            </div>
          </div>
          
          <div className="hidden lg:block relative group">
            <div className="absolute -inset-4 bg-primary/20 rounded-[2rem] blur-3xl opacity-30 group-hover:opacity-50 transition-opacity duration-700"></div>
            <div className="glass-card p-4 rounded-[2rem] relative border border-white/10 animate-float">
              <div className="bg-surface-container rounded-xl overflow-hidden shadow-2xl">
                <img className="w-full h-auto" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDeFyuAYG8hXuSLkbHDBY4tYx2PH2P7duc8HSfaULFbW7MHtfWirvg38PfacEo9EPpHJ4ynREYND1CKOIg6fa9Xet4ilzRsy_oRrTh2kqCIZlr-k654fOFqhy4RAtCn7gw3bB6G8EdIsF2Ezf3Sn6BUaVZjESAFYSa1Ffy2WlTzNl7jf9kfMuzDiHHM3HSDZrh3xE7Y5NhN06vbG5Wkc3r4QcSr2qcKqva2Lt6rLhSuTZYCpexksBnaYEESBVFxIFD7uaMOp6VlfWC4" alt="AI Dashboard Mockup" referrerPolicy="no-referrer" />
              </div>
              <div className="absolute -bottom-6 -left-6 glass-card p-4 rounded-xl shadow-xl border border-white/10 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-secondary">trending_up</span>
                </div>
                <div>
                  <p className="text-[10px] text-on-surface-variant uppercase tracking-wider">Confidence Score</p>
                  <p className="font-display text-xl font-bold text-secondary">89%</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 md:px-10 max-w-7xl mx-auto" id="features">
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white">Advanced AI Features</h2>
          <p className="text-on-surface-variant text-base md:text-lg max-w-2xl mx-auto">Everything you need to sharpen your skills and confidently walk into any boardroom.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {/* AI Resume Scoring */}
          <div className="glass-card p-8 rounded-3xl group flex flex-col justify-between">
            <div>
              <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-primary text-3xl">description</span>
              </div>
              <h3 className="font-display text-2xl font-semibold text-white mb-4">AI Resume Scoring</h3>
              <p className="text-on-surface-variant text-sm md:text-base mb-6 leading-relaxed">
                Get instant, data-driven feedback on your resume. Our AI identifies gaps, keywords, and layout issues to get you past the ATS.
              </p>
            </div>
            <ul className="space-y-3 pt-4 border-t border-white/5">
              <li className="flex items-center gap-2 text-sm text-on-surface-variant">
                <CheckCircle2 className="text-secondary w-4 h-4" />
                ATS Compatibility Check
              </li>
              <li className="flex items-center gap-2 text-sm text-on-surface-variant">
                <CheckCircle2 className="text-secondary w-4 h-4" />
                Keyword Optimization
              </li>
            </ul>
          </div>
          
          {/* Live AI Avatars */}
          <div className="glass-card p-8 rounded-3xl group flex flex-col justify-between border-2 border-primary/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 px-4 py-1 bg-primary text-on-primary-container font-semibold text-[10px] rounded-bl-xl uppercase tracking-tighter">Most Popular</div>
            <div>
              <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-primary text-3xl">video_call</span>
              </div>
              <h3 className="font-display text-2xl font-semibold text-white mb-4">Live AI Avatars</h3>
              <p className="text-on-surface-variant text-sm md:text-base mb-6 leading-relaxed">
                Practice with hyper-realistic AI avatars that simulate different interviewer styles—from empathetic HR leads to tough technical managers.
              </p>
            </div>
            <ul className="space-y-3 pt-4 border-t border-white/5">
              <li className="flex items-center gap-2 text-sm text-on-surface-variant">
                <CheckCircle2 className="text-secondary w-4 h-4" />
                Sentiment Analysis
              </li>
              <li className="flex items-center gap-2 text-sm text-on-surface-variant">
                <CheckCircle2 className="text-secondary w-4 h-4" />
                Dynamic Follow-up Questions
              </li>
            </ul>
          </div>
          
          {/* Performance Insights */}
          <div className="glass-card p-8 rounded-3xl group flex flex-col justify-between">
            <div>
              <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-primary text-3xl">monitoring</span>
              </div>
              <h3 className="font-display text-2xl font-semibold text-white mb-4">Performance Insights</h3>
              <p className="text-on-surface-variant text-sm md:text-base mb-6 leading-relaxed">
                Track your progress over time with detailed metrics on confidence, filler words, technical accuracy, and body language.
              </p>
            </div>
            <ul className="space-y-3 pt-4 border-t border-white/5">
              <li className="flex items-center gap-2 text-sm text-on-surface-variant">
                <CheckCircle2 className="text-secondary w-4 h-4" />
                Filler Word Tracking
              </li>
              <li className="flex items-center gap-2 text-sm text-on-surface-variant">
                <CheckCircle2 className="text-secondary w-4 h-4" />
                Confidence Scoring
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 bg-surface-container-lowest/30" id="how-it-works">
        <div className="max-w-7xl mx-auto px-4 md:px-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-12 text-left">
              <div className="space-y-4">
                <h2 className="font-display text-3xl md:text-4xl font-bold text-white leading-tight">Success in 3 Steps.</h2>
                <p className="text-on-surface-variant text-base md:text-lg">We've streamlined the preparation process so you can focus on performance.</p>
              </div>
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full border-2 border-primary/30 flex items-center justify-center font-display text-primary text-xl font-bold">1</div>
                  <div className="space-y-2">
                    <h4 className="font-display text-xl font-semibold text-white">Upload Resume</h4>
                    <p className="text-on-surface-variant text-sm md:text-base">Simply upload your PDF or LinkedIn profile. Our AI analyzes your experience to tailor questions.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full border-2 border-primary/30 flex items-center justify-center font-display text-primary text-xl font-bold">2</div>
                  <div className="space-y-2">
                    <h4 className="font-display text-xl font-semibold text-white">Practice with AI</h4>
                    <p className="text-on-surface-variant text-sm md:text-base">Engage in a live, conversational interview with an avatar designed for your specific industry.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full border-2 border-primary/30 flex items-center justify-center font-display text-primary text-xl font-bold">3</div>
                  <div className="space-y-2">
                    <h4 className="font-display text-xl font-semibold text-white">Get Feedback</h4>
                    <p className="text-on-surface-variant text-sm md:text-base">Receive a comprehensive report with actionable tips and a transcript analysis within minutes.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative rounded-3xl overflow-hidden glass-card p-2 aspect-video">
              <img className="w-full h-full object-cover rounded-2xl shadow-2xl" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA5qs5KTTvQfRdw3yCfdIVHMLZork9WggeT-CLmuK9DyhAb98U1W4VFVXLA2uDdyhdVmpPYmskXn-RdWZQRpsPzaJj7UTuFVy9YOIs52Hq52Ny_xy1S_tpAcHvbIPxN5gnU7XxtVm24W69v2plav1_-ucalT5qJJ_q_6sHoDKq6tc5NBI8TNCeFbQy0mIDNlKedQ1fs-qO_6445v8dVoB0j-sV4tiSyX0WBZZ83sJ6zdhBdkIl7m9GyZTVboh_eUWC-KM4H3mXF4yOB" alt="Cinematic Workspace Shot" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent opacity-40"></div>
              <div className="absolute bottom-8 left-8 right-8">
                <div className="glass-card p-4 rounded-xl flex items-center gap-4 border border-white/5 bg-slate-900/80 backdrop-blur-md">
                  <div className="w-2.5 h-2.5 rounded-full bg-secondary animate-pulse"></div>
                  <span className="text-xs uppercase tracking-wider font-semibold text-on-surface-variant">AI analyzing response latency...</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 md:px-10 max-w-7xl mx-auto overflow-hidden">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-center text-white mb-16">Loved by Top Candidates</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <div key={idx} className="glass-card p-8 rounded-3xl flex flex-col justify-between text-left">
              <p className="text-on-surface-variant italic mb-8 leading-relaxed">"{t.quote}"</p>
              <div className="flex items-center gap-4">
                <img className="w-12 h-12 rounded-full object-cover border border-primary/20" src={t.avatar} alt={t.author} referrerPolicy="no-referrer" />
                <div>
                  <p className="font-semibold text-primary text-sm">{t.author}</p>
                  <p className="text-xs text-on-surface-variant/60">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 max-w-3xl mx-auto px-4" id="faq">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-center text-white mb-12">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {FAQS.map((faq, index) => (
            <div key={index} className="glass-card rounded-2xl overflow-hidden text-left">
              <button
                onClick={() => toggleFaq(index)}
                className="w-full flex justify-between items-center p-6 text-left font-display text-lg font-semibold text-white hover:bg-white/5 transition-all cursor-pointer"
              >
                <span>{faq.question}</span>
                <ChevronDown className={`w-5 h-5 text-on-surface-variant transition-transform duration-300 ${openFaq === index ? 'rotate-180 text-primary' : ''}`} />
              </button>
              {openFaq === index && (
                <div className="px-6 pb-6 text-on-surface-variant text-sm md:text-base leading-relaxed animate-in fade-in slide-in-from-top-1 duration-200">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 md:px-10 max-w-7xl mx-auto">
        <div className="glass-card rounded-[2.5rem] p-12 md:p-24 text-center relative overflow-hidden indigo-glow bg-gradient-to-r from-primary/10 to-transparent">
          <div className="relative z-10 space-y-8 max-w-2xl mx-auto">
            <h2 className="font-display text-3xl md:text-5xl font-bold text-white leading-tight">Ready to land your dream job?</h2>
            <p className="text-on-surface-variant text-base md:text-lg">Join thousands of successful candidates today. No credit card required to start.</p>
            <div className="flex justify-center pt-4">
              <button
                onClick={onStart}
                className="bg-primary text-on-primary-container h-16 px-12 rounded-2xl font-semibold text-lg hover:scale-105 active:scale-95 transition-transform shadow-2xl shadow-primary/40 cursor-pointer"
              >
                Get Started Free
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
