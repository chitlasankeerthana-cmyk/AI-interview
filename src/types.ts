export type ActiveTab = 'home' | 'dashboard' | 'resume' | 'interview' | 'analytics' | 'library';

export interface InterviewFeedback {
  pacing: string;
  fillerWords: string[];
  sentiment: string;
  technicalAccuracy: number;
  insights: string;
}

export interface InterviewMessage {
  id: string;
  role: 'kai' | 'user';
  text: string;
  timestamp: string;
  isTyping?: boolean;
  feedback?: InterviewFeedback;
}

export interface ResumeResult {
  atsScore: number;
  keywordScore: number;
  grammarScore: number;
  missingSkills: string[];
  projectImpact: {
    original: string;
    insight: string;
  }[];
}

export interface LearningModule {
  id: string;
  title: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  progress: number;
  imageUrl: string;
  tags: string[];
}

export interface RecentActivity {
  id: string;
  title: string;
  date: string;
  type: string;
  score: string; // e.g. "92/100" or "N/A"
  icon: string; // e.g. "code", "psychology", "chat_bubble"
  categoryColor: string; // CSS color class
}

export interface CandidateStats {
  atsScore: number;
  interviewsCompleted: number;
  readinessScore: string; // "B+" etc
  readinessPercentage: number; // 85%
  skills: {
    technical: number;
    behavioral: number;
    communication: number;
    problemSolving: number;
    leadership: number;
  };
}
