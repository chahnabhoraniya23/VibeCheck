import { useRef, useState } from 'react';
import type { Question, Language, Answer } from '../types';
import { getLabels } from '../i18n/labels';
import ProgressBar from './ProgressBar';
import OptionButton from './OptionButton';
import './QuizScreen.css';

interface QuizScreenProps {
  questions: Question[];
  language: Language;
  onComplete: (answers: Answer[]) => void;
}

export default function QuizScreen({ questions, language, onComplete }: QuizScreenProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isExiting, setIsExiting] = useState(false);
  // 'forward' → slide in from right; 'backward' → slide in from left
  const [direction, setDirection] = useState<'forward' | 'backward'>('forward');
  const answersRef = useRef<Answer[]>([]);

  const labels = getLabels(language);
  const total = questions.length;
  const currentQuestion = questions[currentIndex];

  // ── Advance to next question (or submit) ─────────────────────────────────
  const handleOptionSelect = (option: string) => {
    if (selectedOption !== null || isExiting) return;

    setSelectedOption(option);
    setDirection('forward');

    // Record answer immediately
    answersRef.current = [
      ...answersRef.current.slice(0, currentIndex), // in case they went back & re-answered
      {
        question: currentQuestion.question,
        answer: option,
        answerIndex: currentQuestion.options.indexOf(option),
      },
    ];

    setTimeout(() => {
      if (currentIndex === total - 1) {
        onComplete(answersRef.current);
      } else {
        setIsExiting(true);
        setTimeout(() => {
          setCurrentIndex((i) => i + 1);
          setSelectedOption(null);
          setIsExiting(false);
        }, 260);
      }
    }, 480);
  };

  // ── Go back to previous question ─────────────────────────────────────────
  const handleBack = () => {
    if (currentIndex === 0 || isExiting) return;

    // Trim answers back to the previous question
    // (handles case where user selected an option mid-transition)
    answersRef.current = answersRef.current.slice(0, currentIndex - 1);

    setSelectedOption(null);
    setDirection('backward');
    setIsExiting(true);

    setTimeout(() => {
      setCurrentIndex((i) => i - 1);
      setIsExiting(false);
    }, 260);
  };

  // Determine CSS class for the animated question container
  const contentClass = [
    'quiz-content',
    isExiting ? `exiting-${direction}` : direction,
  ].join(' ');

  return (
    <section className="quiz-card" aria-label="Personality Quiz">
      {/* Section label */}
      <div className="quiz-section-label">
        <span className="quiz-section-dot" aria-hidden="true" />
        {labels.sectionTitle}
      </div>

      {/* Progress bar */}
      <ProgressBar total={total} current={currentIndex} />

      {/* Navigation row: Back icon (left) + counter (right) */}
      <div className="quiz-nav-row">
        {currentIndex > 0 ? (
          <button
            className="quiz-back-btn"
            onClick={handleBack}
            disabled={isExiting || selectedOption !== null}
            aria-label="Go to previous question"
            title="Previous question"
          >
            {/* Chevron-left arrow */}
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M10 12L6 8l4-4"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        ) : (
          <span aria-hidden="true" style={{ width: 32 }} />
        )}
        <p className="quiz-question-counter">
          {labels.questionOf(currentIndex + 1, total)}
        </p>
      </div>

      {/* Question + Options — keyed by index triggers enter animation on change */}
      <div key={currentIndex} className={contentClass}>
        <h2 className="quiz-question-text">{currentQuestion.question}</h2>

        <div className="quiz-options" role="list">
          {currentQuestion.options.map((option, i) => (
            <div key={i} role="listitem">
              <OptionButton
                text={option}
                selected={selectedOption === option}
                disabled={selectedOption !== null}
                onClick={() => handleOptionSelect(option)}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
