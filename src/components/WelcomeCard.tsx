import { useState } from 'react';
import type { Language } from '../types';
import { getLabels } from '../i18n/labels';
import './WelcomeCard.css';

const STEPS_KEYS = ['step1', 'step2', 'step3'] as const;

interface WelcomeCardProps {
  language: Language;
  onStart: (apiKey: string) => void;
  error?: string | null;
  isLoading?: boolean;
}

export default function WelcomeCard({ language, onStart, error, isLoading }: WelcomeCardProps) {
  const [apiKey, setApiKey] = useState('');
  const labels = getLabels(language);

  const handleSubmit: React.FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    if (!apiKey.trim() || isLoading) return;
    onStart(apiKey.trim());
  };

  const steps = STEPS_KEYS.map((k) => labels[k]);

  return (
    <main className="welcome-card" role="main">
      {/* Sparkle icon */}
      <div className="hero-icon" aria-hidden="true">
        <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
          <path d="M26 4L30.5 19.5L46 24L30.5 28.5L26 44L21.5 28.5L6 24L21.5 19.5L26 4Z" fill="url(#sg)" />
          <path d="M40 6L41.8 12.2L48 14L41.8 15.8L40 22L38.2 15.8L32 14L38.2 12.2L40 6Z" fill="#F9A825" opacity="0.7" />
          <defs>
            <linearGradient id="sg" x1="6" y1="4" x2="46" y2="44" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFD54F" />
              <stop offset="1" stopColor="#FF8F00" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <h1 className="welcome-title">{labels.welcomeTitle}</h1>
      <p className="welcome-desc">{labels.welcomeDesc}</p>

      {/* Steps */}
      <div className="steps-list" role="list" aria-label="How it works">
        {steps.map((text, i) => (
          <div key={i} className="step-item" role="listitem">
            <div className="step-num" aria-label={`Step ${i + 1}`}>{i + 1}</div>
            <p className="step-text">{text}</p>
          </div>
        ))}
      </div>

      <hr className="divider" />

      {/* Error message */}
      {error && (
        <div className="error-box" role="alert">
          <span className="error-icon" aria-hidden="true">⚠️</span>
          {error}
        </div>
      )}

      {/* API key form */}
      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="api-key" className="field-label">
            {labels.apiKeyLabel}
          </label>
          <input
            id="api-key"
            type="password"
            className="field-input"
            placeholder={labels.apiKeyPlaceholder}
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            autoComplete="off"
            spellCheck={false}
            aria-describedby="api-key-hint"
            disabled={isLoading}
          />
          <p className="field-hint" id="api-key-hint">
            {labels.apiKeyHint}
            <a href="https://console.anthropic.com/" target="_blank" rel="noopener noreferrer">
              {labels.apiKeyHintLink}
            </a>
            {labels.apiKeyHintSuffix}
          </p>
        </div>

        <button
          type="submit"
          className="btn-primary"
          disabled={!apiKey.trim() || !!isLoading}
          id="start-quiz-btn"
          aria-busy={isLoading}
        >
          {isLoading ? (
            <span className="btn-loading">
              <span className="btn-spinner" aria-hidden="true" />
              {labels.startingBtn}
            </span>
          ) : (
            labels.startBtn
          )}
        </button>
      </form>
    </main>
  );
}
