import { LearningModule, RecentActivity, CandidateStats } from "./types";

export const INITIAL_STATS: CandidateStats = {
  atsScore: 85,
  interviewsCompleted: 12,
  readinessScore: "B+",
  readinessPercentage: 85,
  skills: {
    technical: 90,
    behavioral: 70,
    communication: 80,
    problemSolving: 85,
    leadership: 75
  }
};

export const INITIAL_ACTIVITIES: RecentActivity[] = [
  {
    id: "act-1",
    title: "System Design - Google",
    date: "Oct 24",
    type: "Mock Interview",
    score: "92/100",
    icon: "code",
    categoryColor: "text-primary bg-primary/10"
  },
  {
    id: "act-2",
    title: "HR Behavioral - Amazon",
    date: "Oct 21",
    type: "Mock Interview",
    score: "88/100",
    icon: "psychology",
    categoryColor: "text-tertiary bg-tertiary/10"
  },
  {
    id: "act-3",
    title: "Coffee Chat Simulation",
    date: "Oct 19",
    type: "Practice Session",
    score: "N/A",
    icon: "chat_bubble",
    categoryColor: "text-on-surface-variant bg-surface-variant/20"
  }
];

export const LEARNING_MODULES: LearningModule[] = [
  {
    id: "mod-1",
    title: "System Design Patterns",
    description: "Learn to build resilient, distributed systems like Netflix and Uber.",
    difficulty: "Intermediate",
    progress: 75,
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCC_9f8TFmV5M2TFeHCL26ZEotrDi9cu0oFR0q796TAkheASgUmgztxG58Oxt971K2QcOcRh-pf4PY6t-Q-D6D-VNCTDgctrsve90YL3EFFHAu3GFLh_7e_UdcuGU_0mWnxdKw_bjzJpqTIYeLIXR0-xmrqJJJTANSmFcKzi8UTHU1how1BY-PwwyNYGd09iIYTZA_T-9Vu3JygMZox9uaxOMmtMbQwwxHHUw4mOfjRKtAHADjHguiaKPRhQa_aCELBGkFOZAT5yP1_",
    tags: ["Distributed Systems", "Scaling", "Architecture"]
  },
  {
    id: "mod-2",
    title: "Mastering the STAR Method",
    description: "The ultimate guide to crushing behavioral interviews with structured stories.",
    difficulty: "Beginner",
    progress: 0,
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDT1hou9XtmvbqvOHF9YolenJ1XCBWAcEf6CB1WUPEjeR8BVmtKaqgWwERRyZZg5uyrSqkB60g6AOf3JNDiQqo4B7ovA-YCw8E63Jhe6uieTNZQlU3lXkk6RVdk6k3e-upDCcaIelW7wYdmCHvZpxZzmZPJNyqk4bxcYwLxDNTvnBEYd5SA5-xRglRkjEp1km-5ERyiv8CBDWL96lQQtaRo4JhEOhHs8Cs1kdhTerBKhvETtPW9S4n9YZtbmNt4g_QGQ93GI_U7fRxw",
    tags: ["Behavioral", "STAR", "Coaching"]
  },
  {
    id: "mod-3",
    title: "Dynamic Programming Pro",
    description: "Tackle the toughest LeetCode Hard problems with confidence.",
    difficulty: "Advanced",
    progress: 40,
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCTkgRSHmuDFmjSZC5iZbPL3OAI5I_XWgwfm3LgWnuBDQYk4-TuF-tvN2Fx_BltrPQzgzEW5GOZrcmLrGSESXumXc0aWhNHmTRVeYJofw8yTmj5r9Cj9jsNJLv77XoRx-k3qjeyVMZfTI9utXJjIAha3k46OZBfBuKQdpci7LDGX4k8lS9UY9Fxk8rhC8xY8cqmvtkn_L2TnBvg27e87opO3dj-sam7tX-Kzp9rXDEj_ldB0CHRubyMTa0KaXAykm66MnCq8eFNLpG9",
    tags: ["Algorithms", "DP", "Data Structures"]
  }
];

export const TESTIMONIALS = [
  {
    quote: "The AI avatar's feedback on my pacing and 'um' count was a game changer. I felt 10x more confident in my Google interview.",
    author: "Marcus J.",
    role: "Software Engineer @ Google",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCBUDOcAaF5MJ3zRL3Rikx_5gFERxz3iHLmv3RZy7zEpz6khAmc7evj4W9yjtIu2gbpF4hb_49k1KissJWS3fhpNORg8sLfcNRD8llg0Q4CaFHLk6OVQsB2wiRfdBkSxZU44wy-e3Be80i9LpYiq8xKv1lgcVxRJyfiiZRED_l8KkBQBaCR8p4oBS0RVGFKM4fpLPF9Fy6ICY5OZe7pBSbY-Ot7vT0-ve-I-Jz9aKbUgIgTeAm-pBo9iiPErMxp-4Pz8K1ZJl1JNq58"
  },
  {
    quote: "IntervAI caught mistakes in my STAR method delivery that I never would have noticed. It's like having a high-end coach 24/7.",
    author: "Sarah K.",
    role: "Product Manager @ Stripe",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCRdyyQK8i94JwM7l0rUF6GlpURXl-szSAXPcJ0cen-YY98byodAj1gIPs0BFk1dLYrAthxshvn6grfMVaAW4gvmVbOym4nchm71X1PdXt2hOZoQYqMjdi95GUR28eE4jOHQFcpQr6y0FEKiZGK3AlfWrLcKxVECDQO8qVILxRbHlypNMBLYdda4tzQGmI_KfwTrqxNYahz6E2s5MH-c7mZMBa7AVn7K42UcpNfLyC5VOBYx6n0FRapyD7LvYsqtyWFuqlKFBx7WM1r"
  },
  {
    quote: "The technical question bank is incredibly accurate. The mock session felt identical to my actual technical screening.",
    author: "David L.",
    role: "Data Scientist @ Amazon",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCQ3IQK-nyp8kyc6KnUzupZbfiQrKasuYjl6FAe9JIqQfoUbzvVhkVFRgpXMta_0dRNF6e2-BiCyDv0kfhtbqct9d3vHo5s92cMC-uwwQXevUJ_VDzW8WiVkBRIGTPeCR_eCyDee4YC42TVSiimcmDwj97JJAXaXkHbwdeFi9n-qaWYRZTspDL_--fDjNTVaqBVfB9f7qfFCKjqCNgrcZ9cu32aTP97tRLgr3zg6bO9StYFQ9LLEZwq0FQy_VB8R_mQb65QZlAeW139"
  }
];

export const FAQS = [
  {
    question: "How accurate is the AI feedback?",
    answer: "Our AI is trained on thousands of successful interview transcripts and expert coaching frameworks. It provides over 95% accuracy in identifying speech patterns, sentiment, and technical relevance."
  },
  {
    question: "Is my data and resume kept private?",
    answer: "Absolutely. We use enterprise-grade encryption (AES-256) and never share your personal information or transcripts with third parties. Your data is used strictly for your own analysis."
  },
  {
    question: "Can I practice for specific companies?",
    answer: "Yes! You can choose specific job descriptions or input a target company, and IntervAI will tailor the avatar's questions and persona to match that specific firm's culture and typical interview loop."
  }
];
