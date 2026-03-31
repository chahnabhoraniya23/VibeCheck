import type { PersonalityResult, VibeResult, Language } from '../types';
import { getLabels } from '../i18n/labels';
import './VibeCheckScreen.css';

interface Props {
  userPersonality: PersonalityResult;
  otherPersonality: PersonalityResult;
  vibeResult: VibeResult;
  language: Language;
  onRestart: () => void;
}

const VIBE_CONFIGS = {
  high:   { cls: 'vibe-high',   emoji: '🟢' },
  medium: { cls: 'vibe-medium', emoji: '🟡' },
  low:    { cls: 'vibe-low',    emoji: '🔴' },
} as const;

export default function VibeCheckScreen({
  userPersonality,
  otherPersonality,
  vibeResult,
  language,
  onRestart,
}: Props) {
  const labels = getLabels(language);
  const { cls, emoji } = VIBE_CONFIGS[vibeResult.score];

  const vibeLabel =
    vibeResult.score === 'high'
      ? labels.highVibeLabel
      : vibeResult.score === 'medium'
      ? labels.mediumVibeLabel
      : labels.lowVibeLabel;

  const vibeDesc =
    vibeResult.score === 'high'
      ? labels.highVibeDesc
      : vibeResult.score === 'medium'
      ? labels.mediumVibeDesc
      : labels.lowVibeDesc;

  return (
    <section className="vibe-card" role="main" aria-label="Vibe Check Results">
      {/* Section label */}
      <div className="vibe-section-label">
        <span className="vibe-section-dot" aria-hidden="true" />
        {labels.vibeCheckSectionTitle}
      </div>

      <h2 className="vibe-card-title">{labels.vibeCheckTitle}</h2>

      {/* Type comparison row */}
      <div className="vibe-types-row">
        <div className="vibe-type-pill">
          <p className="vibe-type-who">{labels.youLabel}</p>
          <p className="vibe-type-code">{userPersonality.type}</p>
          <p className="vibe-type-nick">{userPersonality.nickname}</p>
        </div>

        <div className="vibe-vs-badge">{labels.vsLabel}</div>

        <div className="vibe-type-pill">
          <p className="vibe-type-who">{labels.themLabel}</p>
          <p className="vibe-type-code">{otherPersonality.type}</p>
          <p className="vibe-type-nick">{otherPersonality.nickname}</p>
        </div>
      </div>

      {/* Vibe score meter */}
      <div className={`vibe-meter ${cls}`} aria-label={`Vibe score: ${vibeLabel}`}>
        <span className="vibe-emoji" aria-hidden="true">{emoji}</span>
        <p className="vibe-score-label">{vibeLabel}</p>
        <p className="vibe-score-desc">{vibeDesc}</p>
      </div>

      {/* Why section */}
      <div className="vibe-why-section">
        <h3 className="vibe-sub-title">{labels.whyTitle}</h3>
        <ul className="vibe-why-list">
          {vibeResult.explanation.map((line, i) => (
            <li key={i} className="vibe-why-item">
              <span className="vibe-why-dot" aria-hidden="true" />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Tips section */}
      <div className="vibe-tips-section">
        <h3 className="vibe-sub-title">{labels.tipsTitle}</h3>
        <ol className="vibe-tips-list">
          {vibeResult.tips.map((tip, i) => (
            <li key={i} className="vibe-tip-item">
              <span className="vibe-tip-num">{i + 1}</span>
              <span>{tip}</span>
            </li>
          ))}
        </ol>
      </div>

      {/* Restart */}
      <button id="restart-btn" className="btn-secondary vibe-restart-btn" onClick={onRestart}>
        {labels.startOverBtn}
      </button>
    </section>
  );
}
