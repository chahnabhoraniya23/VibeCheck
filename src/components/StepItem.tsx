import './StepItem.css';

interface StepItemProps {
  number: number;
  text: string;
}

export default function StepItem({ number, text }: StepItemProps) {
  return (
    <div className="step-item">
      <div className="step-num" aria-label={`Step ${number}`}>
        {number}
      </div>
      <p className="step-text">{text}</p>
    </div>
  );
}
