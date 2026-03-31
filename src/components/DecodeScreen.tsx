import { useState } from 'react';
import type { Language } from '../types';
import { getLabels } from '../i18n/labels';
import './DecodeScreen.css';

type Phase = 'describe' | 'loading-followup' | 'followup';

interface Props {
  language: Language;
  /** App.tsx provides this so apiKey stays in App scope */
  onGetFollowUps: (description: string) => Promise<string[]>;
  /** Called when user submits follow-up answers — App then shows 'decoding' */
  onSubmit: (
    description: string,
    followUpQuestions: string[],
    followUpAnswers: string[]
  ) => void;
}

export default function DecodeScreen({ language, onGetFollowUps, onSubmit }: Props) {
  const [phase, setPhase] = useState<Phase>('describe');
  const [description, setDescription] = useState('');
  const [followUpQuestions, setFollowUpQuestions] = useState<string[]>([]);
  const [followUpAnswers, setFollowUpAnswers] = useState(['', '']);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const labels = getLabels(language);

  // ── Phase: describe ──────────────────────────────────────────────────────
  const handleDescribe = async () => {
    if (!description.trim()) return;
    setError(null);
    setPhase('loading-followup');
    try {
      const questions = await onGetFollowUps(description.trim());
      setFollowUpQuestions(questions);
      setPhase('followup');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate questions');
      setPhase('describe');
    }
  };

  // ── Phase: followup ──────────────────────────────────────────────────────
  const handleFollowUpSubmit = () => {
    setIsSubmitting(true);
    onSubmit(description, followUpQuestions, followUpAnswers);
  };

  const canSubmitFollowUp =
    followUpAnswers[0].trim().length > 0 && followUpAnswers[1].trim().length > 0;

  // ── Loading phase ────────────────────────────────────────────────────────
  if (phase === 'loading-followup') {
    return (
      <div className="decode-card" role="status" aria-live="polite">
        <div className="decode-loading">
          <div className="decode-spinner-wrap" aria-hidden="true">
            <div className="decode-spinner" />
          </div>
          <p className="decode-loading-title">{labels.analyzingPersonBtn}</p>
          <p className="decode-loading-sub">{labels.generatingSub}</p>
        </div>
      </div>
    );
  }

  return (
    <section className="decode-card" role="main">
      {/* Section label */}
      <div className="decode-section-label">
        <span className="decode-section-dot" aria-hidden="true" />
        {phase === 'describe' ? labels.decodeSectionTitle : labels.followUpSectionTitle}
      </div>

      {/* ── DESCRIBE PHASE ── */}
      {phase === 'describe' && (
        <>
          <h2 className="decode-title">{labels.decodeTitle}</h2>
          <p className="decode-desc">{labels.decodeDesc}</p>

          {error && (
            <div className="decode-error" role="alert">
              <span aria-hidden="true">⚠️</span> {error}
            </div>
          )}

          <textarea
            id="person-describe"
            className="decode-textarea"
            placeholder={labels.describePlaceholder}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={5}
            aria-label="Describe the person"
          />

          <button
            id="analyze-btn"
            className="btn-primary"
            onClick={handleDescribe}
            disabled={!description.trim()}
          >
            {labels.analyzeBtn}
          </button>
        </>
      )}

      {/* ── FOLLOW-UP PHASE ── */}
      {phase === 'followup' && (
        <>
          <h2 className="decode-title">{labels.followUpTitle}</h2>
          <p className="decode-desc">{labels.followUpSubtitle}</p>

          <div className="followup-list">
            {followUpQuestions.map((question, i) => (
              <div key={i} className="followup-item">
                <div className="followup-q-badge">Q{i + 1}</div>
                <div className="followup-q-body">
                  <p className="followup-question">{question}</p>
                  <textarea
                    id={`followup-answer-${i}`}
                    className="followup-textarea"
                    placeholder={labels.followUpPlaceholder}
                    value={followUpAnswers[i]}
                    onChange={(e) => {
                      const updated = [...followUpAnswers];
                      updated[i] = e.target.value;
                      setFollowUpAnswers(updated);
                    }}
                    rows={3}
                    aria-label={`Answer for follow-up question ${i + 1}`}
                  />
                </div>
              </div>
            ))}
          </div>

          <button
            id="submit-followup-btn"
            className="btn-primary"
            onClick={handleFollowUpSubmit}
            disabled={!canSubmitFollowUp || isSubmitting}
            aria-busy={isSubmitting}
          >
            {isSubmitting ? labels.submittingFollowUpBtn : labels.submitFollowUpBtn}
          </button>
        </>
      )}
    </section>
  );
}
