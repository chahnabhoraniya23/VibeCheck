import type { Language, Question } from '../types';

const LANGUAGE_NAMES: Record<Language, string> = {
  en: 'English',
  hi: 'Hindi (हिंदी)',
  gu: 'Gujarati (ગુજરાતી)',
};

export async function generatePersonalityQuestions(
  apiKey: string,
  language: Language,
  count = 8
): Promise<Question[]> {
  const langName = LANGUAGE_NAMES[language];

  const prompt = `You are an expert MBTI personality quiz creator. Generate exactly ${count} unique, engaging personality assessment questions in ${langName}.

Rules:
- Write EVERYTHING (both question text and all answer options) in ${langName} only
- Each question must have exactly 4 distinct answer options
- Cover different MBTI personality dimensions: E/I (energy source), S/N (information gathering), T/F (decision making), J/P (lifestyle structure)
- Make questions situational, relatable, and conversational — not abstract
- Each question should explore a completely different aspect of personality
- Do NOT include any explanations, MBTI labels, or headers in your response
- Return ONLY a valid JSON array, nothing else before or after it

Required JSON format:
[
  {
    "question": "Question text here...",
    "options": ["Option A text", "Option B text", "Option C text", "Option D text"]
  }
]`;

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 1.0,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 2048,
        },
      }),
    }
  );

  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    const msg =
      (errData as { error?: { message?: string } })?.error?.message ||
      `API request failed (${res.status})`;
    throw new Error(msg);
  }

  const data = await res.json();
  const text: string | undefined =
    data?.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!text) throw new Error('No content returned from Gemini API');

  // Extract JSON array from response (handles markdown code blocks too)
  const match = text.match(/\[[\s\S]*\]/);
  if (!match) throw new Error('Could not parse questions from API response');

  let parsed: Question[];
  try {
    parsed = JSON.parse(match[0]);
  } catch {
    throw new Error('Invalid JSON returned from API');
  }

  if (!Array.isArray(parsed) || parsed.length === 0) {
    throw new Error('No questions found in API response');
  }

  // Validate and return exactly `count` questions with 4 options each
  return parsed
    .filter(
      (q) =>
        typeof q.question === 'string' &&
        Array.isArray(q.options) &&
        q.options.length === 4
    )
    .slice(0, count);
}
