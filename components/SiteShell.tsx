'use client';
import React from 'react';
import type {Strings} from '../lib/strings';
import type {Language} from '../types';
import {LanguageToggle} from './LanguageToggle';
import {SiteFooter} from './SiteFooter';

// Defines props for SiteShell.
interface SiteShellProps {
  readonly children: React.ReactNode;
  readonly language: Language;
  readonly onLanguageChange: (language: Language) => void;
  readonly strings: Strings;
}

// Wraps a page with the header, language toggle, and footer.
export function SiteShell({
  children,
  language,
  onLanguageChange,
  strings,
}: SiteShellProps): React.ReactElement {
  return (
    <div lang={language === 'hi' ? 'hi' : undefined}>
      <header className="site-header">
        <div className="container header-row">
          <p className="app-name">
            <a href="/">{strings.appTitle}</a>
          </p>
          <LanguageToggle language={language} onChange={onLanguageChange} strings={strings} />
        </div>
      </header>
      <main className="container">
        <div className="top-bar">
          <p className="mono">{strings.simulatedData}</p>
        </div>
        {children}
      </main>
      <SiteFooter strings={strings} />
    </div>
  );
}
