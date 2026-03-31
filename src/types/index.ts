export type Language = 'en' | 'hi' | 'gu';

export type Screen =
  | 'welcome'
  | 'generating'   // Generating quiz questions
  | 'quiz'         // Answering 8 questions
  | 'analyzing'    // Analyzing my personality
  | 'my-result'    // Showing my MBTI type
  | 'decode'       // Describing + follow-up for other person
  | 'decoding'     // Decoding + calculating vibe
  | 'vibe-check';  // Final vibe check screen

export interface Question {
  question: string;
  options: string[];
}

export interface Answer {
  question: string;
  answer: string;
  answerIndex: number;
}

export interface PersonalityResult {
  type: string;        // e.g. "INFP"
  nickname: string;    // e.g. "The Mediator"
  description: string[]; // exactly 3 lines
}

export interface VibeResult {
  score: 'high' | 'medium' | 'low';
  explanation: string[]; // 3 lines explaining match/clash
  tips: string[];         // 3 practical tips
}
