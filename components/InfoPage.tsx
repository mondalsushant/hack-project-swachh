'use client';
import React from 'react';
import {getStrings, type Strings} from '../lib/strings';
import {useLanguage} from '../lib/useLanguage';
import type {PageKey} from '../types';
import {SiteShell} from './SiteShell';

// Renders one short information page inside the shared shell.
export function InfoPage({pageKey}: {readonly pageKey: PageKey}): React.ReactElement {
  const [language, changeLanguage] = useLanguage();
  const strings: Strings = getStrings(language);

  return (
    <SiteShell language={language} onLanguageChange={changeLanguage} strings={strings}>
      <h1>{strings.pages[pageKey].heading}</h1>
      {strings.pages[pageKey].paragraphs.map((paragraph: string): React.ReactElement => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      <p>
        <a href="/">{strings.backHome}</a>
      </p>
    </SiteShell>
  );
}
