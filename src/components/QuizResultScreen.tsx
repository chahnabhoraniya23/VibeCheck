import type { PersonalityResult, Language } from '../types';
import { getLabels } from '../i18n/labels';
import './QuizResultScreen.css';

interface Props {
  personality: PersonalityResult;
  language: Language;
  onContinue: () => void;
}

export default function QuizResultScreen({ personality, language, onContinue }: Props) {
  const labels = getLabels(language);

  return (
    <section className="result-card" role="main" aria-label="Your Personality Result">
      {/* Section label */}
      <div className="result-section-label">
        <span className="result-section-dot" aria-hidden="true" />
        {labels.yourTypeLabel.toUpperCase()}
      </div>

      {/* Type hero */}
      <div className="result-type-hero">
        <div className="result-type-code">{personality.type}</div>
        <div className="result-type-nickname">{personality.nickname}</div>
      </div>

      {/* Description */}
      <div className="result-description">
        {personality.description.map((line, i) => (
          <p key={i} className="result-desc-line">
            {line}
          </p>
        ))}
      </div>

      {/* Continue button */}
      <button
        id="decode-next-btn"
        className="btn-primary result-continue-btn"
        onClick={onContinue}
      >
        {labels.decodeNextBtn}
      </button>
    </section>
  );
}
