import React, { useState, useRef } from 'react';
import { UploadCloud, CheckCircle2, AlertTriangle, Key, SpellCheck, Wand2, RefreshCw, Sparkles, Clipboard, Loader2 } from 'lucide-react';
import { ResumeResult } from '../types';

export default function ResumeView() {
  const [dragActive, setDragActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ResumeResult | null>(null);
  const [resumeText, setResumeText] = useState('');
  const [targetRole, setTargetRole] = useState('Senior Software Engineer');
  const [showPasteArea, setShowPasteArea] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = async (e) => {
      const text = e.target?.result as string;
      if (text) {
        setResumeText(text);
        // Automatically analyze after reading text
        analyzeResumeText(text, targetRole);
      }
    };
    reader.onerror = () => {
      setError("Failed to read file. Please try pasting your resume instead.");
    };
    reader.readAsText(file);
  };

  const analyzeResumeText = async (text: string, role: string) => {
    if (!text.trim()) {
      setError("Please paste or upload your resume contents.");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/resume/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumeText: text, targetRole: role })
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Failed to analyze resume.");
      }

      const data = await response.json();
      setResult(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Something went wrong during analysis. Please check your Gemini API configuration.");
    } finally {
      setLoading(false);
    }
  };

  const handleSampleSelect = (sampleType: 'fe' | 'pm') => {
    const samples = {
      fe: {
        role: "Senior Frontend Engineer",
        text: `Alex Chen
Senior Software Engineer (Frontend)
alex.chen@example.com

SUMMARY
Frontend leader with 6 years of experience building high-traffic web applications in React.

EXPERIENCE
Frontend Dev @ TechCorp (2022 - Present)
- Led a team to develop a new cloud architecture.
- Improved system reliability for high-traffic apps.
- Wrote web code in React and Javascript.

Web Dev @ WebStudio (2020 - 2022)
- Built interactive features on multiple client web pages.
- Worked closely with visual designers to implement layouts.`
      },
      pm: {
        role: "Product Manager",
        text: `Sarah K.
Product Manager @ EnterpriseCorp
sarah.k@example.com

SUMMARY
Highly strategic Product Manager with 5+ years experience driving mobile product roadmaps.

EXPERIENCE
Product Lead @ GrowthCo (2021 - Present)
- Managed mobile product development lifecycle.
- Increased user acquisition through product optimizations.
- Handled scrum ceremonies and roadmaps for a development team.`
      }
    };

    const selected = samples[sampleType];
    setTargetRole(selected.role);
    setResumeText(selected.text);
    analyzeResumeText(selected.text, selected.role);
  };

  const resetUpload = () => {
    setResult(null);
    setResumeText('');
    setError(null);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-10 animate-in fade-in duration-300">
      {/* Hero Header */}
      <section className="space-y-4 text-left">
        <h2 className="font-display text-3xl md:text-5xl font-bold text-white tracking-tight">
          Resume <span className="text-primary italic">Intelligence</span>
        </h2>
        <p className="text-on-surface-variant text-base md:text-lg max-w-2xl">
          Precision ATS analysis powered by deep-learning models. Optimized for modern engineering and leadership roles.
        </p>
      </section>

      {/* Main interactive area */}
      {!result && !loading && (
        <div className="space-y-6">
          {/* Target Role selection */}
          <div className="glass-card p-6 text-left space-y-4">
            <h4 className="font-display font-semibold text-white">Target Job Role</h4>
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="text"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                placeholder="e.g. Senior Frontend Engineer"
                className="flex-1 bg-surface-container-lowest border border-outline-variant rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              />
              <div className="flex gap-2">
                <button
                  onClick={() => handleSampleSelect('fe')}
                  className="px-4 py-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors text-xs font-semibold whitespace-nowrap cursor-pointer"
                >
                  Use Sample FE
                </button>
                <button
                  onClick={() => handleSampleSelect('pm')}
                  className="px-4 py-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors text-xs font-semibold whitespace-nowrap cursor-pointer"
                >
                  Use Sample PM
                </button>
              </div>
            </div>
          </div>

          {/* Upload / drag-and-drop zone */}
          <div
            id="upload-zone"
            onDragEnter={handleDrag}
            onDragOver={handleDrag}
            onDragLeave={handleDrag}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`glass-card rounded-2xl p-12 border-2 border-dashed flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 group ${
              dragActive ? 'border-primary bg-primary/5' : 'border-primary/20'
            }`}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileInput}
              accept=".pdf,.txt,.docx"
              className="hidden"
            />
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <UploadCloud className="text-primary w-10 h-10" />
            </div>
            <h3 className="font-display text-xl font-bold text-white mb-2">Drag and drop PDF / text or Browse</h3>
            <p className="text-on-surface-variant text-sm">Maximum file size 5MB. PDF or TXT format recommended for best results.</p>
          </div>

          <div className="text-center">
            <button
              onClick={() => setShowPasteArea(!showPasteArea)}
              className="text-primary hover:underline text-sm font-semibold flex items-center gap-2 mx-auto cursor-pointer"
            >
              <Clipboard className="w-4 h-4" />
              {showPasteArea ? "Hide Paste Option" : "Or paste your resume text directly"}
            </button>
          </div>

          {showPasteArea && (
            <div className="glass-card p-6 text-left space-y-4 animate-in fade-in duration-200">
              <h4 className="font-display font-semibold text-white">Paste Resume Text</h4>
              <textarea
                rows={10}
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                placeholder="Paste the plain text of your resume here..."
                className="w-full bg-surface-container-lowest border border-outline-variant rounded-xl p-4 text-white font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              />
              <button
                onClick={() => analyzeResumeText(resumeText, targetRole)}
                className="w-full bg-primary text-on-primary font-bold py-4 rounded-xl shadow-lg hover:brightness-110 cursor-pointer"
              >
                Analyze Resume
              </button>
            </div>
          )}
        </div>
      )}

      {/* Loading state */}
      {loading && (
        <div className="glass-card p-16 flex flex-col items-center justify-center text-center space-y-6">
          <Loader2 className="w-16 h-16 text-primary animate-spin" />
          <div className="space-y-2">
            <h3 className="font-display text-2xl font-bold text-white">Analyzing Resume...</h3>
            <p className="text-on-surface-variant text-sm max-w-md mx-auto">
              IntervAI is running your CV through advanced ATS matching, formatting parsing, and phrasing intelligence. This takes about 5-10 seconds.
            </p>
          </div>
        </div>
      )}

      {/* Error state */}
      {error && (
        <div className="glass-card p-6 border-red-500/30 bg-red-500/5 text-left flex items-start gap-4">
          <AlertTriangle className="text-red-400 w-6 h-6 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-white">Analysis Failed</h4>
            <p className="text-on-surface-variant text-sm mt-1">{error}</p>
            <button
              onClick={resetUpload}
              className="mt-3 text-xs font-bold text-primary underline block cursor-pointer"
            >
              Try Again
            </button>
          </div>
        </div>
      )}

      {/* Results Section (Initially Hidden) */}
      {result && !loading && (
        <section className="space-y-8 animate-in fade-in duration-500 text-left">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            
            {/* ATS Score Gauge */}
            <div className="md:col-span-4 glass-card rounded-2xl p-8 flex flex-col items-center justify-center space-y-6">
              <div className="relative w-48 h-48">
                <svg className="w-full h-full" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" fill="none" r="45" stroke="rgba(255,255,255,0.05)" strokeWidth="8"></circle>
                  <circle
                    className="progress-ring-circle"
                    cx="50"
                    cy="50"
                    fill="none"
                    r="45"
                    stroke="#c0c1ff"
                    strokeWidth="8"
                    strokeDasharray="283"
                    strokeDashoffset={283 - (283 * result.atsScore) / 100}
                    strokeLinecap="round"
                  ></circle>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-display text-4xl font-extrabold text-primary">{result.atsScore}</span>
                  <span className="text-[10px] text-on-surface-variant font-semibold uppercase tracking-wider">OF 100</span>
                </div>
              </div>
              <div className="text-center">
                <h4 className="font-display text-xl font-semibold text-white">Overall ATS Score</h4>
                <p className="text-sm font-semibold text-secondary mt-1">
                  {result.atsScore >= 80 ? "Excellent Match" : result.atsScore >= 65 ? "Strong Candidate" : "Needs Optimization"}
                </p>
              </div>
            </div>

            {/* Bento Breakdown */}
            <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Keyword Matching */}
              <div className="glass-card rounded-xl p-6 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <Key className="text-secondary w-6 h-6" />
                  <span className="bg-secondary/10 text-secondary px-3 py-1 rounded-full text-[10px] font-bold uppercase">
                    {result.keywordScore >= 85 ? "High" : "Moderate"}
                  </span>
                </div>
                <div className="mt-6">
                  <h5 className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-1">Keyword Matching</h5>
                  <p className="font-display text-3xl font-bold text-white">{result.keywordScore}%</p>
                </div>
              </div>

              {/* Grammar */}
              <div className="glass-card rounded-xl p-6 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <SpellCheck className="text-primary w-6 h-6" />
                  <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-[10px] font-bold uppercase">
                    {result.grammarScore >= 95 ? "Perfect" : "Good"}
                  </span>
                </div>
                <div className="mt-6">
                  <h5 className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-1">Grammar &amp; Syntax</h5>
                  <p className="font-display text-3xl font-bold text-white">{result.grammarScore}%</p>
                </div>
              </div>

              {/* Missing Skills */}
              <div className="sm:col-span-2 glass-card rounded-xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <AlertTriangle className="text-tertiary w-5 h-5" />
                  <h5 className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Missing Key Skills</h5>
                </div>
                <div className="flex flex-wrap gap-2">
                  {result.missingSkills.map((skill, index) => (
                    <span
                      key={index}
                      className="bg-surface-variant/50 text-white px-4 py-2 rounded-lg font-mono text-xs border border-white/5"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                <p className="mt-4 text-xs text-on-surface-variant italic">Add these keywords to increase matching for {targetRole} roles.</p>
              </div>
            </div>
          </div>

          {/* Detailed Project Impact */}
          <div className="glass-card rounded-2xl overflow-hidden">
            <div className="p-8 border-b border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h4 className="font-display text-xl font-bold text-white">Project Impact Analysis</h4>
                <p className="text-sm text-on-surface-variant">Evaluating the quantifiability of your achievements.</p>
              </div>
              <div className="bg-tertiary/15 text-tertiary px-4 py-2 rounded-lg flex items-center gap-2 self-start sm:self-center">
                <span className="material-symbols-outlined text-sm">trending_up</span>
                <span className="text-xs font-semibold uppercase tracking-wider">Needs Metrics</span>
              </div>
            </div>
            
            <div className="p-8 space-y-6">
              {result.projectImpact.map((item, index) => (
                <div key={index} className="flex gap-4 items-start">
                  <div className="w-2.5 h-2.5 rounded-full bg-tertiary mt-2 shrink-0"></div>
                  <div className="space-y-2">
                    <p className="text-sm md:text-base font-semibold text-white">"{item.original}"</p>
                    <p className="text-xs md:text-sm text-on-surface-variant bg-surface-container-low p-4 rounded-lg border-l-4 border-tertiary">
                      <span className="font-bold text-tertiary">AI Insight Rewrite:</span> {item.insight}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Actions */}
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center pt-8">
            <button className="w-full sm:w-auto px-10 py-4 bg-primary text-on-primary font-bold rounded-xl shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer">
              <Wand2 className="w-4 h-4" />
              Download Enhanced Version
            </button>
            <button
              onClick={resetUpload}
              className="w-full sm:w-auto px-10 py-4 border border-white/10 bg-white/5 text-white font-bold rounded-xl hover:bg-white/10 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              Re-upload Resume
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
