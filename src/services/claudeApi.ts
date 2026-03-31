/**
 * Offline/Mock implementation — no API calls.
 * All functions use hardcoded questions and local MBTI scoring logic.
 * The apiKey parameter is accepted but ignored so the function signatures
 * stay identical to the real API version.
 */
import type { Language, Question, Answer, PersonalityResult, VibeResult } from '../types';
import {
  QUESTIONS,
  MBTI_DATA,
  FOLLOW_UP_QUESTIONS,
  VIBE_TEMPLATES,
} from '../data/staticData';

// Small artificial delays so loading screens still feel smooth
const delay = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

// ─── Helper: pick a random element ─────────────────────────────────────────
function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

// ─── Screen 1: Generate quiz questions ─────────────────────────────────────

export async function generateQuizQuestions(
  _apiKey: string,
  language: Language
): Promise<Question[]> {
  await delay(900);
  return QUESTIONS[language] ?? QUESTIONS.en;
}

// ─── Screen 1: Score answers → MBTI type ───────────────────────────────────
//
// Dimension map (each pair of questions contributes one MBTI letter):
//   Q0, Q1  →  E (index 0 or 2) | I (index 1 or 3)
//   Q2, Q3  →  S (index 0 or 2) | N (index 1 or 3)
//   Q4, Q5  →  T (index 0 or 2) | F (index 1 or 3)
//   Q6, Q7  →  J (index 0 or 2) | P (index 1 or 3)

const DIMENSIONS: Array<{ pair: [string, string]; questions: [number, number] }> = [
  { pair: ['E', 'I'], questions: [0, 1] },
  { pair: ['S', 'N'], questions: [2, 3] },
  { pair: ['T', 'F'], questions: [4, 5] },
  { pair: ['J', 'P'], questions: [6, 7] },
];

function scoreAnswers(answers: Answer[]): string {
  return DIMENSIONS.map(({ pair, questions }) => {
    let first = 0;
    let second = 0;
    for (const qi of questions) {
      const idx = answers[qi]?.answerIndex ?? 0;
      if (idx === 0 || idx === 2) first++;
      else second++;
    }
    return first >= second ? pair[0] : pair[1];
  }).join('');
}

export async function analyzePersonality(
  _apiKey: string,
  answers: Answer[],
  _language: Language
): Promise<PersonalityResult> {
  await delay(1300);
  const type = scoreAnswers(answers);
  const data = MBTI_DATA[type] ?? MBTI_DATA.INFP;
  return { type, ...data };
}

// ─── Screen 2: Static follow-up questions ──────────────────────────────────

export async function getFollowUpQuestions(
  _apiKey: string,
  _description: string,
  language: Language
): Promise<string[]> {
  await delay(700);
  return FOLLOW_UP_QUESTIONS[language] ?? FOLLOW_UP_QUESTIONS.en;
}

// ─── Screen 2: Decode other person's MBTI from text ────────────────────────
//
// Light keyword scoring on description + follow-up answers.

const KEYWORDS: Record<string, [string, string][]> = {
  E: [['confident', 'E'], ['talks a lot', 'E'], ['outgoing', 'E'], ['social', 'E'],
      ['leader', 'E'], ['loud', 'E'], ['extrovert', 'E'], ['speaks up', 'E'],
      ['takes charge', 'E'], ['dominate', 'E'], ['energetic', 'E']],
  I: [['quiet', 'I'], ['reserved', 'I'], ['shy', 'I'], ['introvert', 'I'],
      ['private', 'I'], ['alone', 'I'], ['thoughtful', 'I'], ['withdrawn', 'I'],
      ['observes', 'I'], ['listens', 'I']],
  N: [['creative', 'N'], ['ideas', 'N'], ['imaginative', 'N'], ['abstract', 'N'],
      ['theoretical', 'N'], ['future', 'N'], ['innovative', 'N'], ['big picture', 'N'],
      ['visionary', 'N'], ['dreamer', 'N']],
  S: [['practical', 'S'], ['realistic', 'S'], ['detail', 'S'], ['facts', 'S'],
      ['concrete', 'S'], ['hands-on', 'S'], ['traditional', 'S'], ['routine', 'S']],
  T: [['logical', 'T'], ['analytical', 'T'], ['rational', 'T'], ['critical', 'T'],
      ['objective', 'T'], ['blunt', 'T'], ['strategic', 'T'], ['cold', 'T'],
      ['calculated', 'T'], ['argues', 'T'], ['debates', 'T']],
  F: [['emotional', 'F'], ['empathetic', 'F'], ['caring', 'F'], ['sensitive', 'F'],
      ['feels', 'F'], ['compassionate', 'F'], ['kind', 'F'], ['moody', 'F'],
      ['passionate', 'F']],
  J: [['organized', 'J'], ['planned', 'J'], ['structured', 'J'], ['routine', 'J'],
      ['punctual', 'J'], ['decisive', 'J'], ['systematic', 'J'], ['controls', 'J'],
      ['rigid', 'J'], ['rule', 'J'], ['hates being told', 'J']],
  P: [['flexible', 'P'], ['spontaneous', 'P'], ['adaptable', 'P'], ['last-minute', 'P'],
      ['easygoing', 'P'], ['go with the flow', 'P'], ['casual', 'P'], ['free-spirit', 'P']],
};

function detectTypeFromText(text: string): string {
  const lower = text.toLowerCase();
  const scores: Record<string, number> = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };

  for (const [letter, pairs] of Object.entries(KEYWORDS)) {
    for (const [kw] of pairs) {
      if (lower.includes(kw)) scores[letter]++;
    }
  }

  const dim = (a: string, b: string) => (scores[a] >= scores[b] ? a : b);
  return dim('E', 'I') + dim('S', 'N') + dim('T', 'F') + dim('J', 'P');
}

export async function decodePersonality(
  _apiKey: string,
  description: string,
  _followUpQuestions: string[],
  followUpAnswers: string[],
  _language: Language
): Promise<PersonalityResult> {
  await delay(1000);
  const allText = [description, ...followUpAnswers].join(' ');
  const type = detectTypeFromText(allText);
  const data = MBTI_DATA[type] ?? MBTI_DATA.ESTJ;
  return { type, ...data };
}

// ─── Screen 3: Calculate vibe check ────────────────────────────────────────

function parseType(type: string): string[] {
  return type.toUpperCase().split('');
}

function sharedDimensions(a: string, b: string): number {
  const ta = parseType(a);
  const tb = parseType(b);
  return ta.filter((l, i) => l === tb[i]).length;
}

export async function calculateVibeCheck(
  _apiKey: string,
  userType: string,
  otherType: string,
  _language: Language
): Promise<VibeResult> {
  await delay(900);

  const shared = sharedDimensions(userType, otherType);
  const score: 'high' | 'medium' | 'low' =
    shared >= 3 ? 'high' : shared === 2 ? 'medium' : 'low';

  const templates = VIBE_TEMPLATES[score];
  const explanation = pick(templates.explanation);
  const tips = pick(templates.tips);

  return { score, explanation, tips };
}
