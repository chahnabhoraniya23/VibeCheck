import './OptionButton.css';

interface OptionButtonProps {
  text: string;
  selected: boolean;
  disabled: boolean;
  onClick: () => void;
}

export default function OptionButton({ text, selected, disabled, onClick }: OptionButtonProps) {
  return (
    <button
      type="button"
      className={`option-btn${selected ? ' selected' : ''}`}
      onClick={onClick}
      disabled={disabled}
      aria-pressed={selected}
    >
      <span className="option-text">{text}</span>
      {selected && (
        <span className="option-check" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <circle cx="8" cy="8" r="8" fill="#7c6fe0" />
            <path d="M4.5 8l2.5 2.5 4.5-4.5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      )}
    </button>
  );
}
