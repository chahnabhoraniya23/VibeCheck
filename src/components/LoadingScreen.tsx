import type { Language } from '../types';
import { getLabels } from '../i18n/labels';
import './LoadingScreen.css';

type LoadingType = 'generating' | 'analyzing' | 'decoding';

interface LoadingScreenProps {
  language: Language;
  type: LoadingType;
}

export default function LoadingScreen({ language, type }: LoadingScreenProps) {
  const labels = getLabels(language);

  const configs: Record<LoadingType, { title: string; sub: string }> = {
    generating: { title: labels.generatingTitle, sub: labels.generatingSub },
    analyzing:  { title: labels.analyzingTitle,  sub: labels.analyzingSub  },
    decoding:   { title: labels.decodingTitle,   sub: labels.decodingSub   },
  };

  const { title, sub } = configs[type];

  return (
    <div className="loading-card" role="status" aria-live="polite" aria-label={title}>
      <div className="loading-spinner-wrap" aria-hidden="true">
        <div className="loading-spinner" />
      </div>
      <p className="loading-title">{title}</p>
      <p className="loading-subtitle">{sub}</p>
    </div>
  );
}
