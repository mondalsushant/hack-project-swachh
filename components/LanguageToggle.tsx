'use client';
import React from 'react';
import type {Strings} from '../lib/strings';
import type {Language} from '../types';

// Defines props for LanguageToggle.
interface LanguageToggleProps {
  readonly language: Language;
  readonly onChange: (language: Language) => void;
  readonly strings: Strings;
}

// Renders square toggle buttons for switching between English and Hindi.
export function LanguageToggle({
  language,
  onChange,
  strings,
}: LanguageToggleProps): React.ReactElement {
  return (
    <div className="language-toggle">
      <button
        type="button"
        className={language === 'en' ? undefined : 'secondary'}
        aria-pressed={language === 'en'}
        onClick={(): void => {
          onChange('en');
        }}
      >
        {strings.englishButton}
      </button>
      <button
        type="button"
        className={language === 'hi' ? undefined : 'secondary'}
        aria-pressed={language === 'hi'}
        onClick={(): void => {
          onChange('hi');
        }}
      >
        {strings.hindiButton}
      </button>
    </div>
  );
}
