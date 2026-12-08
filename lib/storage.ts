import type {Complaint, Language} from '../types';
import {isComplaintArray, isLanguage} from './validate';

// Stores the localStorage key for saved complaints.
const COMPLAINTS_KEY = 'swachh-complaints-v1';

// Stores the localStorage key for the selected language.
const LANGUAGE_KEY = 'swachh-language-v1';

// Reads complaints from localStorage, returning null if missing, invalid, or blocked.
export function loadComplaints(): Complaint[] | null {
  try {
    const raw: string | null = window.localStorage.getItem(COMPLAINTS_KEY);

    if (raw === null) {
      return null;
    }

    const parsed: unknown = JSON.parse(raw);

    if (!isComplaintArray(parsed)) {
      return null;
    }

    return parsed;
  } catch {
    return null;
  }
}

// Saves complaints to localStorage, ignoring storage errors.
export function saveComplaints(complaints: readonly Complaint[]): void {
  try {
    window.localStorage.setItem(COMPLAINTS_KEY, JSON.stringify(complaints));
  } catch {
    return;
  }
}

// Reads the saved language from localStorage, returning null if missing or blocked.
export function loadLanguage(): Language | null {
  try {
    const raw: string | null = window.localStorage.getItem(LANGUAGE_KEY);

    if (!isLanguage(raw)) {
      return null;
    }

    return raw;
  } catch {
    return null;
  }
}

// Saves the selected language to localStorage, ignoring storage errors.
export function saveLanguage(language: Language): void {
  try {
    window.localStorage.setItem(LANGUAGE_KEY, language);
  } catch {
    return;
  }
}
