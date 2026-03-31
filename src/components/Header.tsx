import type { Language } from '../types';
import './Header.css';

const LANGUAGES: { code: Language; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'hi', label: 'हिं' },
  { code: 'gu', label: 'ગુ' },
];

interface HeaderProps {
  activeLanguage: Language;
  onLanguageChange: (lang: Language) => void;
  /** Disable switcher while API calls are in flight */
  disabled?: boolean;
}

export default function Header({ activeLanguage, onLanguageChange, disabled }: HeaderProps) {
  return (
    <header className="header">
      <a href="/" className="header-logo" aria-label="TypeTribe Home">
        <div className="logo-icon" aria-hidden="true">
          {/* Brain icon */}
          <svg width="22" height="22" viewBox="0 0 36 36" fill="none">
            <ellipse cx="18" cy="20" rx="12" ry="10" fill="rgba(255,255,255,0.25)" />
            <path d="M10 18c0-4.4 3.6-8 8-8s8 3.6 8 8" stroke="rgba(255,255,255,0.85)" strokeWidth="2" strokeLinecap="round" fill="none"/>
            <circle cx="13" cy="21" r="3" fill="rgba(255,130,120,0.9)" />
            <circle cx="23" cy="21" r="3" fill="rgba(255,130,120,0.7)" />
            <path d="M13 21c0 3 2.5 5 5 5s5-2 5-5" stroke="rgba(255,255,255,0.8)" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
          </svg>
        </div>
        <span className="logo-text">
          Type<span>Tribe</span>
        </span>
      </a>

      <p className="header-tagline">discover your type. decode others.</p>

      <nav className="lang-switcher" aria-label="Language switcher">
        {LANGUAGES.map(({ code, label }) => (
          <button
            key={code}
            className={`lang-btn${activeLanguage === code ? ' active' : ''}`}
            onClick={() => !disabled && onLanguageChange(code)}
            disabled={disabled}
            aria-pressed={activeLanguage === code}
            aria-label={`Switch to ${code.toUpperCase()}`}
          >
            {label}
          </button>
        ))}
      </nav>
    </header>
  );
}
