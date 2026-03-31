import './ProgressBar.css';

interface ProgressBarProps {
  total: number;
  /** 0-based index of current question */
  current: number;
}

export default function ProgressBar({ total, current }: ProgressBarProps) {
  return (
    <div className="progress-wrap" role="progressbar" aria-valuenow={current + 1} aria-valuemin={1} aria-valuemax={total}>
      <div className="progress-track">
        {Array.from({ length: total }, (_, i) => {
          let segClass = 'progress-seg';
          if (i < current) segClass += ' completed';
          else if (i === current) segClass += ' active';
          return <div key={i} className={segClass} />;
        })}
      </div>
    </div>
  );
}
