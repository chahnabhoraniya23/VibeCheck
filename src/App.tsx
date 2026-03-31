import { useState, useCallback } from 'react';
import type { Language, Screen, Question, Answer, PersonalityResult, VibeResult } from './types';
import {
  generateQuizQuestions,
  analyzePersonality,
  getFollowUpQuestions,
  decodePersonality,
  calculateVibeCheck,
} from './services/claudeApi';
import Header from './components/Header';
import WelcomeCard from './components/WelcomeCard';
import QuizScreen from './components/QuizScreen';
import QuizResultScreen from './components/QuizResultScreen';
import DecodeScreen from './components/DecodeScreen';
import VibeCheckScreen from './components/VibeCheckScreen';
import LoadingScreen from './components/LoadingScreen';
import './App.css';

function App() {
  // ── Core state ────────────────────────────────────────────────────────────
  const [screen, setScreen] = useState<Screen>('welcome');
  const [language, setLanguage] = useState<Language>('en');
  const [apiKey, setApiKey] = useState('');
  const [error, setError] = useState<string | null>(null);

  // ── Quiz data ─────────────────────────────────────────────────────────────
  const [questions, setQuestions] = useState<Question[]>([]);
  const [userPersonality, setUserPersonality] = useState<PersonalityResult | null>(null);

  // ── Decode data ───────────────────────────────────────────────────────────
  const [otherPersonality, setOtherPersonality] = useState<PersonalityResult | null>(null);

  // ── Vibe data ─────────────────────────────────────────────────────────────
  const [vibeResult, setVibeResult] = useState<VibeResult | null>(null);

  // ─────────────────────────────────────────────────────────────────────────
  // Helper: generate quiz questions and navigate to quiz screen
  // ─────────────────────────────────────────────────────────────────────────
  const startQuiz = useCallback(
    async (key: string, lang: Language) => {
      setError(null);
      setScreen('generating');
      try {
        const qs = await generateQuizQuestions(key, lang);
        if (qs.length < 4) throw new Error('Too few questions generated — please try again.');
        setQuestions(qs);
        setScreen('quiz');
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to generate questions. Check your API key.');
        setScreen('welcome');
      }
    },
    []
  );

  // ── Welcome screen ────────────────────────────────────────────────────────
  const handleStart = useCallback(
    (key: string) => {
      setApiKey(key);
      startQuiz(key, language);
    },
    [language, startQuiz]
  );

  // ── Language change ───────────────────────────────────────────────────────
  const handleLanguageChange = useCallback(
    async (lang: Language) => {
      setLanguage(lang);
      // Re-generate questions in new language if already mid-quiz
      if (screen === 'quiz' && apiKey) {
        startQuiz(apiKey, lang);
      }
    },
    [screen, apiKey, startQuiz]
  );

  // ── Quiz completed → analyze → show result ────────────────────────────────
  const handleQuizComplete = useCallback(
    async (answers: Answer[]) => {
      setScreen('analyzing');
      try {
        const result = await analyzePersonality(apiKey, answers, language);
        setUserPersonality(result);
        setScreen('my-result');
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to analyze personality.');
        setScreen('welcome');
      }
    },
    [apiKey, language]
  );

  // ── My-result → continue to decode ────────────────────────────────────────
  const handleContinueToDecode = useCallback(() => {
    setScreen('decode');
  }, []);

  // ── Decode screen: get follow-up questions (called from DecodeScreen) ─────
  const handleGetFollowUps = useCallback(
    (description: string) => getFollowUpQuestions(apiKey, description, language),
    [apiKey, language]
  );

  // ── Decode screen: follow-up submitted → decode + vibe check ─────────────
  const handleDecodeSubmit = useCallback(
    async (
      description: string,
      followUpQuestions: string[],
      followUpAnswers: string[]
    ) => {
      setScreen('decoding');
      try {
        // Step 1: decode other person's MBTI
        const other = await decodePersonality(
          apiKey,
          description,
          followUpQuestions,
          followUpAnswers,
          language
        );
        setOtherPersonality(other);

        // Step 2: calculate vibe check (requires userPersonality)
        const myType = userPersonality?.type ?? 'INFP'; // fallback shouldn't happen
        const vibe = await calculateVibeCheck(apiKey, myType, other.type, language);
        setVibeResult(vibe);

        setScreen('vibe-check');
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to decode personality.');
        setScreen('decode');
      }
    },
    [apiKey, language, userPersonality]
  );

  // ── Restart everything ────────────────────────────────────────────────────
  const handleRestart = useCallback(() => {
    setScreen('welcome');
    setError(null);
    setQuestions([]);
    setUserPersonality(null);
    setOtherPersonality(null);
    setVibeResult(null);
    setApiKey('');
  }, []);

  const isTransitioning = screen === 'generating' || screen === 'analyzing' || screen === 'decoding';

  return (
    <div className="app-wrapper">
      <Header
        activeLanguage={language}
        onLanguageChange={handleLanguageChange}
        disabled={isTransitioning}
      />

      {/* ── Screen 0: Welcome ── */}
      {screen === 'welcome' && (
        <WelcomeCard
          language={language}
          onStart={handleStart}
          error={error}
        />
      )}

      {/* ── Loading: Generating questions ── */}
      {screen === 'generating' && (
        <LoadingScreen language={language} type="generating" />
      )}

      {/* ── Screen 1a: Quiz ── */}
      {screen === 'quiz' && questions.length > 0 && (
        <QuizScreen
          questions={questions}
          language={language}
          onComplete={handleQuizComplete}
        />
      )}

      {/* ── Loading: Analyzing personality ── */}
      {screen === 'analyzing' && (
        <LoadingScreen language={language} type="analyzing" />
      )}

      {/* ── Screen 1b: My personality result ── */}
      {screen === 'my-result' && userPersonality && (
        <QuizResultScreen
          personality={userPersonality}
          language={language}
          onContinue={handleContinueToDecode}
        />
      )}

      {/* ── Screen 2: Decode someone ── */}
      {screen === 'decode' && (
        <DecodeScreen
          language={language}
          onGetFollowUps={handleGetFollowUps}
          onSubmit={handleDecodeSubmit}
        />
      )}

      {/* ── Loading: Decoding + vibe calculation ── */}
      {screen === 'decoding' && (
        <LoadingScreen language={language} type="decoding" />
      )}

      {/* ── Screen 3: Vibe Check ── */}
      {screen === 'vibe-check' && userPersonality && otherPersonality && vibeResult && (
        <VibeCheckScreen
          userPersonality={userPersonality}
          otherPersonality={otherPersonality}
          vibeResult={vibeResult}
          language={language}
          onRestart={handleRestart}
        />
      )}
    </div>
  );
}

export default App;
