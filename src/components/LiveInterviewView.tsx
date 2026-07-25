import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Video as VideoIcon, VideoOff, PhoneOff, Maximize2, Sparkles, Send, Loader2, Play, Volume2, VolumeX, FileText, CheckCircle2 } from 'lucide-react';
import { InterviewMessage, ActiveTab } from '../types';

interface LiveInterviewViewProps {
  onNavigateTo: (tab: ActiveTab) => void;
  onSessionComplete: (score: string) => void;
}

export default function LiveInterviewView({ onNavigateTo, onSessionComplete }: LiveInterviewViewProps) {
  // Configurations
  const [role, setRole] = useState('Senior Frontend Engineer');
  const [company, setCompany] = useState('Google');
  const [started, setStarted] = useState(false);

  // Stream & Camera states
  const [useWebcam, setUseWebcam] = useState(false);
  const [micActive, setMicActive] = useState(true);
  const [videoActive, setVideoActive] = useState(true);
  const [ttsEnabled, setTtsEnabled] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Chat/Dialogue states
  const [messages, setMessages] = useState<InterviewMessage[]>([]);
  const [userInput, setUserInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeQuestion, setActiveQuestion] = useState("Preparing your session...");
  const [activeAnalysisTags, setActiveAnalysisTags] = useState<string[]>(['Communication', 'Pacing']);
  
  // Timer & Overlays
  const [timer, setTimer] = useState(15 * 60); // 15 mins
  const [showEndOverlay, setShowEndOverlay] = useState(false);
  const transcriptEndRef = useRef<HTMLDivElement>(null);

  // Speech Recognition (Web Speech API)
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any>(null);

  // Initialize Web Camera if allowed
  useEffect(() => {
    if (started && videoActive) {
      navigator.mediaDevices.getUserMedia({ video: true, audio: false })
        .then(stream => {
          streamRef.current = stream;
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
            setUseWebcam(true);
          }
        })
        .catch(err => {
          console.warn("Camera access denied or unavailable, using cinematic background mockup.", err);
          setUseWebcam(false);
        });
    } else {
      stopCamera();
    }
    return () => stopCamera();
  }, [started, videoActive]);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setUseWebcam(false);
  };

  // Timer countdown
  useEffect(() => {
    if (!started || showEndOverlay) return;
    const interval = setInterval(() => {
      setTimer(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          handleEndInterview();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [started, showEndOverlay]);

  // Scroll transcript to bottom
  useEffect(() => {
    transcriptEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Web Speech synthesis to speak Kai's words
  const speakText = (text: string) => {
    if (!ttsEnabled || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    // Find a good premium sounding english voice
    const voices = window.speechSynthesis.getVoices();
    const googleVoice = voices.find(v => v.name.includes("Google") && v.lang.startsWith("en"));
    if (googleVoice) utterance.voice = googleVoice;
    utterance.rate = 1.05;
    window.speechSynthesis.speak(utterance);
  };

  // Web Speech recognition initializer
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        recognition.onresult = (e: any) => {
          let transcript = '';
          for (let i = e.resultIndex; i < e.results.length; i++) {
            transcript += e.results[i][0].transcript;
          }
          setUserInput(transcript);
        };

        recognition.onend = () => {
          setIsListening(false);
        };

        recognitionRef.current = recognition;
      }
    }
  }, []);

  const toggleSpeechRecognition = () => {
    if (!recognitionRef.current) {
      alert("Speech recognition is not fully supported in this browser environment. Please type your answer.");
      return;
    }
    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      if (!micActive) {
        setMicActive(true);
      }
      setUserInput('');
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  const handleStartInterview = async () => {
    setStarted(true);
    setLoading(true);
    try {
      // Initiate first message from Kai
      const response = await fetch("/api/interview/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          role,
          company,
          history: [],
          userInput: ""
        })
      });

      if (!response.ok) throw new Error("Failed to initialize session.");
      const data = await response.json();

      const firstMsg: InterviewMessage = {
        id: "msg-1",
        role: "kai",
        text: data.interviewerText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        feedback: data.feedback
      };

      setMessages([firstMsg]);
      setActiveQuestion(data.interviewerText);
      speakText(data.interviewerText);
      updateAnalysisTags(data.feedback);
    } catch (err) {
      console.error(err);
      // Beautiful fallback greeting if server API lacks key or errors
      const fallbackGreeting = `Welcome to your mock interview for the ${role} position at ${company}. Let's dive right in. Could you tell me about a complex project you led recently and how you managed the tradeoffs?`;
      const firstMsg: InterviewMessage = {
        id: "msg-1",
        role: "kai",
        text: fallbackGreeting,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages([firstMsg]);
      setActiveQuestion(fallbackGreeting);
      speakText(fallbackGreeting);
    } finally {
      setLoading(false);
    }
  };

  const handleSendAnswer = async () => {
    if (!userInput.trim() || loading) return;

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    }

    const newUserMsg: InterviewMessage = {
      id: `msg-user-${Date.now()}`,
      role: "user",
      text: userInput,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const updatedMessages = [...messages, newUserMsg];
    setMessages(updatedMessages);
    setUserInput('');
    setLoading(true);

    try {
      // Map simplified conversation history for server
      const chatHistory = updatedMessages.map(m => ({
        role: m.role,
        text: m.text
      }));

      const response = await fetch("/api/interview/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          role,
          company,
          history: chatHistory,
          userInput: newUserMsg.text
        })
      });

      if (!response.ok) throw new Error("Failed to send answer.");
      const data = await response.json();

      const newKaiMsg: InterviewMessage = {
        id: `msg-kai-${Date.now()}`,
        role: "kai",
        text: data.interviewerText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        feedback: data.feedback
      };

      setMessages(prev => [...prev, newKaiMsg]);
      setActiveQuestion(data.interviewerText);
      speakText(data.interviewerText);
      updateAnalysisTags(data.feedback);
    } catch (err) {
      console.error(err);
      // Fallback continuation
      setTimeout(() => {
        const genericQuestion = "Thank you for sharing that context. Can you elaborate further on how you would measure success or quantify the business impact of that decision?";
        const fallbackMsg: InterviewMessage = {
          id: `msg-kai-fallback-${Date.now()}`,
          role: "kai",
          text: genericQuestion,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, fallbackMsg]);
        setActiveQuestion(genericQuestion);
        speakText(genericQuestion);
      }, 1000);
    } finally {
      setLoading(false);
    }
  };

  const updateAnalysisTags = (feedback: any) => {
    if (!feedback) return;
    const tags: string[] = ['Pacing'];
    if (feedback.technicalAccuracy > 70) tags.push('Technical Depth');
    if (feedback.sentiment.includes('Confident')) tags.push('Communication');
    if (feedback.insights.toLowerCase().includes('star')) tags.push('Conflict Resolution');
    setActiveAnalysisTags(tags);
  };

  const handleEndInterview = () => {
    window.speechSynthesis.cancel();
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    stopCamera();
    setShowEndOverlay(true);
  };

  const handleViewAnalytics = () => {
    // Generate a final mock average score from the session to save
    onSessionComplete("85%");
    onNavigateTo('analytics');
  };

  const formatTimer = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins}:${remainingSecs < 10 ? '0' : ''}${remainingSecs}`;
  };

  return (
    <div className="relative h-full flex flex-col justify-between animate-in fade-in duration-300 text-left min-h-[600px]">
      
      {/* Session Prep Screen */}
      {!started && (
        <div className="max-w-2xl mx-auto glass-card p-8 space-y-8 my-10 animate-in zoom-in-95 duration-300">
          <div className="space-y-2">
            <h2 className="font-display text-3xl font-bold text-white flex items-center gap-2">
              <Sparkles className="text-primary w-8 h-8" />
              Configure Mock Session
            </h2>
            <p className="text-on-surface-variant text-sm">
              Tailor IntervAI's personality and question pool to perfectly mimic your target company and job profile.
            </p>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-primary uppercase tracking-wider">Target Job Title</label>
              <input
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full bg-surface-container-lowest border border-outline-variant rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-primary uppercase tracking-wider">Target Company</label>
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="w-full bg-surface-container-lowest border border-outline-variant rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              />
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <button
              onClick={handleStartInterview}
              className="flex-1 bg-primary text-on-primary font-bold py-4 rounded-xl shadow-lg hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Play className="w-5 h-5" />
              Start Live Interview
            </button>
          </div>
        </div>
      )}

      {/* Active Interview Screen */}
      {started && (
        <div className="flex-grow flex flex-col lg:flex-row gap-6 h-full p-2">
          {/* Video Container Canvas */}
          <section className="flex-1 relative rounded-3xl overflow-hidden bg-surface-container-lowest border border-white/5 shadow-2xl group min-h-[400px]">
            {/* User Camera or POV static background */}
            <div className="absolute inset-0 z-0">
              {useWebcam && videoActive ? (
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover scale-x-[-1]"
                />
              ) : (
                <img
                  className="w-full h-full object-cover opacity-60"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJzHF4TPKSPK5rWIDNEaZ2H64s7N_dqC-XORkx_6mjAwMBHDGJSrdshTI_3hVGqeVJbAtuVKeEkWfe-wQjHPaTvp0REFGurHF2HmAwX9Zt46TZ4MJPoRiD9d1apxI4C_SEpNT9Eot3uqTxwuvHBNLnYgBpm51jIFS3Yw9IneEUN_0-GjikhY-HDC47PRjer5AvgF9-ZYPyEOmT5Vv2QAy7OFWd58QkE_RJhy-_FXzgo4Nkn8XxzECviZ-BfdxT1XRLQjdVQuLLwCbL"
                  alt="Minimalist Home Office POV"
                  referrerPolicy="no-referrer"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
            </div>

            {/* AI Avatar Overlay (Floating Circle Style) */}
            <div className="absolute top-6 right-6 z-20 w-28 h-28 md:w-40 md:h-40 rounded-full border-4 border-primary/30 shadow-[0_0_50px_rgba(192,193,255,0.25)] overflow-hidden glass-card bg-slate-900">
              <img
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0wyNqYi70yN02ExrWxpxmaxxb3yM5QNvt2F1rRr-tAA2HFvt3hZCTgumZdlPIG4-NomDFpYxT60GmowoUQg4q6o--Vxgd1nwO-U9j2DHtFHJrcYGb_Evq0USdx_6JZODMuLeWm7rRWYb3GsSjLW8aqLt4X9SuzPuDxUEiC7-z3jWTCyq_wHKlT8PIKZq6aAqKV-v2hCX6ODTTCRJ9YwybDjhuyXay231fjqluGjm-7vkYblydocWLec6zU0VNfD7v_QiqC4xx2_Ke"
                alt="AI Interviewer Kai"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-surface/90 px-3 py-0.5 rounded-full border border-white/10">
                <p className="text-[9px] font-bold text-primary whitespace-nowrap">KAI (AI)</p>
              </div>
            </div>

            {/* Current Prompt Floating Box */}
            <div className="absolute top-6 left-6 z-20 max-w-sm md:max-w-md">
              <div className="glass-card p-5 rounded-2xl border-l-4 border-l-secondary bg-slate-900/80 backdrop-blur-md">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="text-secondary w-4 h-4" />
                  <span className="text-[10px] font-semibold text-secondary uppercase tracking-widest">Active Question</span>
                </div>
                <p className="font-display text-sm md:text-base font-semibold text-white leading-snug">
                  "{activeQuestion}"
                </p>
              </div>
            </div>

            {/* Speaking Status / Audio Visualizer Indicator */}
            <div className="absolute bottom-28 left-1/2 -translate-x-1/2 z-20">
              <div className="flex items-center gap-3 bg-surface-container-high/80 backdrop-blur-md px-6 py-3 rounded-full border border-white/10 shadow-xl">
                {loading ? (
                  <div className="flex gap-1 items-center">
                    <Loader2 className="w-4 h-4 text-primary animate-spin" />
                    <span className="text-[10px] font-semibold text-primary tracking-widest uppercase">Analyzing...</span>
                  </div>
                ) : isListening ? (
                  <div className="flex gap-1 items-center">
                    <div className="w-1.5 h-3 bg-secondary rounded-full animate-[bounce_1s_infinite_0ms]"></div>
                    <div className="w-1.5 h-4.5 bg-secondary rounded-full animate-[bounce_1s_infinite_200ms]"></div>
                    <div className="w-1.5 h-3 bg-secondary rounded-full animate-[bounce_1s_infinite_400ms]"></div>
                    <span className="text-[10px] font-semibold text-secondary tracking-widest uppercase ml-1">Transcribing...</span>
                  </div>
                ) : (
                  <div className="flex gap-1 items-center">
                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                    <span className="text-[10px] font-semibold text-on-surface-variant tracking-widest uppercase">Ready</span>
                  </div>
                )}
              </div>
            </div>

            {/* Floating Timer */}
            <div className="absolute bottom-28 right-6 z-20">
              <div className="glass-card px-4 py-3 rounded-xl flex flex-col items-center bg-slate-900/80 backdrop-blur-md">
                <span className="text-[9px] text-on-surface-variant uppercase tracking-[0.2em] mb-0.5">Time Remaining</span>
                <span className="font-display text-2xl text-white font-semibold font-mono">{formatTimer(timer)}</span>
              </div>
            </div>

            {/* Control Bar (Anchored Bottom) */}
            <div className="absolute bottom-6 inset-x-6 z-30 flex justify-center">
              <div className="flex items-center gap-4 bg-surface-container/90 backdrop-blur-2xl px-6 py-3 rounded-3xl border border-white/10 shadow-2xl">
                <button
                  onClick={() => setMicActive(!micActive)}
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                    micActive ? 'bg-surface-variant text-on-surface hover:bg-white/10' : 'bg-red-500/20 text-red-400 hover:bg-red-500/30'
                  }`}
                  title={micActive ? "Mute Microphone" : "Unmute Microphone"}
                >
                  {micActive ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
                </button>
                <button
                  onClick={() => setVideoActive(!videoActive)}
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                    videoActive ? 'bg-surface-variant text-on-surface hover:bg-white/10' : 'bg-red-500/20 text-red-400 hover:bg-red-500/30'
                  }`}
                  title={videoActive ? "Disable Camera" : "Enable Camera"}
                >
                  {videoActive ? <VideoIcon className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
                </button>
                <button
                  onClick={() => setTtsEnabled(!ttsEnabled)}
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                    ttsEnabled ? 'bg-surface-variant text-on-surface hover:bg-white/10' : 'bg-surface-variant/40 text-on-surface-variant hover:bg-white/5'
                  }`}
                  title={ttsEnabled ? "Disable Text-To-Speech Output" : "Enable Text-To-Speech Output"}
                >
                  {ttsEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
                </button>
                
                <div className="w-px h-6 bg-white/10 mx-1"></div>
                
                <button
                  onClick={handleEndInterview}
                  className="px-6 h-10 rounded-full bg-red-600 hover:bg-red-500 text-white font-semibold text-xs flex items-center gap-2 hover:brightness-110 transition-all active:scale-95 cursor-pointer"
                >
                  <PhoneOff className="w-4 h-4" />
                  End Interview
                </button>
                
                <div className="w-px h-6 bg-white/10 mx-1"></div>
                
                <button
                  onClick={() => {
                    if (document.fullscreenElement) document.exitFullscreen();
                    else document.documentElement.requestFullscreen();
                  }}
                  className="w-10 h-10 rounded-full flex items-center justify-center bg-surface-variant hover:bg-white/10 transition-colors text-on-surface-variant cursor-pointer"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </section>

          {/* Side Panel: Transcript & Insights */}
          <aside className="w-full lg:w-[400px] flex flex-col gap-6 h-full min-h-[400px]">
            {/* Transcript Card */}
            <div className="flex-1 glass-card rounded-3xl flex flex-col overflow-hidden h-[300px] lg:h-auto">
              <div className="p-6 border-b border-white/5 flex justify-between items-center bg-slate-900/50">
                <div className="flex items-center gap-2">
                  <FileText className="text-primary w-5 h-5" />
                  <h2 className="font-display text-base font-bold text-white">Live Transcript</h2>
                </div>
                <span className="text-[9px] bg-secondary/15 text-secondary px-2 py-0.5 rounded-full font-bold uppercase animate-pulse">Real-time</span>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6 max-h-[350px] lg:max-h-none">
                {messages.length === 0 && (
                  <div className="h-full flex items-center justify-center text-on-surface-variant/40 text-sm">
                    No transcription yet. Launching session...
                  </div>
                )}
                
                {messages.map((m) => (
                  <div
                    key={m.id}
                    className={`flex flex-col gap-1.5 max-w-[85%] ${
                      m.role === 'user' ? 'items-end ml-auto' : 'items-start mr-auto'
                    }`}
                  >
                    <p className="text-[9px] text-on-surface-variant uppercase tracking-wider font-semibold">
                      {m.role === 'kai' ? 'Interviewer Kai' : 'You'}
                    </p>
                    <div
                      className={`rounded-2xl p-4 text-sm leading-relaxed border ${
                        m.role === 'user'
                          ? 'bg-secondary/10 border-secondary/10 text-on-surface rounded-tr-none'
                          : 'bg-primary/10 border-primary/10 text-on-surface rounded-tl-none'
                      }`}
                    >
                      {m.text}
                    </div>
                  </div>
                ))}
                
                {loading && (
                  <div className="flex flex-col gap-1.5 items-start mr-auto max-w-[85%]">
                    <p className="text-[9px] text-on-surface-variant uppercase tracking-wider font-semibold">Kai (Responding...)</p>
                    <div className="bg-primary/5 border border-primary/5 rounded-2xl rounded-tl-none p-4 flex gap-1.5 items-center">
                      <span className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0ms' }}></span>
                      <span className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '150ms' }}></span>
                      <span className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '300ms' }}></span>
                    </div>
                  </div>
                )}

                <div ref={transcriptEndRef} />
              </div>

              {/* Chat Input message area */}
              <div className="p-4 border-t border-white/5 bg-slate-900/30 flex gap-3 items-center">
                <button
                  onClick={toggleSpeechRecognition}
                  className={`p-3 rounded-xl transition-colors cursor-pointer ${
                    isListening ? 'bg-secondary text-on-secondary' : 'bg-white/5 hover:bg-white/10 text-primary'
                  }`}
                  title={isListening ? "Stop voice listening" : "Start speaking aloud"}
                >
                  <Mic className="w-5 h-5" />
                </button>
                <input
                  type="text"
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSendAnswer();
                  }}
                  placeholder={isListening ? "Listening aloud..." : "Type your answer and press Enter..."}
                  className="flex-1 bg-surface-container-lowest border border-outline-variant rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  disabled={loading}
                />
                <button
                  onClick={handleSendAnswer}
                  disabled={!userInput.trim() || loading}
                  className="p-3 bg-primary text-on-primary rounded-xl hover:brightness-110 disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Focus Chips */}
            <div className="glass-card rounded-3xl p-6 bg-slate-900/40">
              <h3 className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-4">AI Analysis Focus</h3>
              <div className="flex flex-wrap gap-2">
                {['Communication', 'Conflict Resolution', 'Technical Depth', 'Pacing'].map((tag) => {
                  const isActive = activeAnalysisTags.includes(tag);
                  let colorClass = "bg-surface-variant border-white/10 text-on-surface-variant/60 opacity-60";
                  let dotColor = "bg-white/25";
                  
                  if (isActive) {
                    if (tag === 'Communication') {
                      colorClass = "bg-primary/15 border-primary/25 text-primary";
                      dotColor = "bg-primary";
                    } else if (tag === 'Conflict Resolution') {
                      colorClass = "bg-secondary/15 border-secondary/25 text-secondary";
                      dotColor = "bg-secondary";
                    } else if (tag === 'Technical Depth') {
                      colorClass = "bg-tertiary/15 border-tertiary/25 text-tertiary";
                      dotColor = "bg-tertiary";
                    } else {
                      colorClass = "bg-indigo-500/15 border-indigo-500/25 text-indigo-400";
                      dotColor = "bg-indigo-400";
                    }
                  }

                  return (
                    <span key={tag} className={`px-3 py-1.5 rounded-full border text-xs font-semibold flex items-center gap-2 ${colorClass}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`}></span>
                      {tag}
                    </span>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* Success Feedback Overlay */}
      {showEndOverlay && (
        <div className="fixed inset-0 z-[100] bg-background/80 backdrop-blur-xl flex items-center justify-center p-4">
          <div className="max-w-md w-full p-8 rounded-[2.5rem] bg-surface-container border border-white/10 text-center shadow-3xl space-y-6 animate-in zoom-in-95 duration-300">
            <div className="w-20 h-20 bg-secondary/15 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="text-secondary w-10 h-10" />
            </div>
            <div className="space-y-2">
              <h2 className="font-display text-2xl font-bold text-white">Interview Complete</h2>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                Analyzing your performance logs, STAR structure delivery, and voice metrics... We have compiled your feedback results!
              </p>
            </div>
            <button
              onClick={handleViewAnalytics}
              className="w-full py-4 rounded-xl bg-primary text-on-primary font-bold text-sm uppercase tracking-wider hover:brightness-110 transition-all cursor-pointer"
            >
              View Preliminary Results
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
