import React from 'react';
import type {Language} from '../types';

// Defines props for DateText.
interface DateTextProps {
  readonly isoDate: string;
  readonly language: Language;
}

// Formats an ISO date string as a localized <time> element with the full month spelled out.
export function DateText({isoDate, language}: DateTextProps): React.ReactElement {
  const locale: string = language === 'hi' ? 'hi-IN' : 'en-US';
  const parsed: Date = new Date(`${isoDate}T00:00:00Z`);
  const formatted: string = parsed.toLocaleDateString(locale, {
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC',
    year: 'numeric',
  });

  return <time dateTime={isoDate}>{formatted}</time>;
}
