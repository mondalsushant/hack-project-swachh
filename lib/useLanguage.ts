'use client';
import {useEffect, useState} from 'react';
import type {Language} from '../types';
import {loadLanguage, saveLanguage} from './storage';

// Holds the interface language and keeps it in localStorage across pages.
export function useLanguage(): readonly [Language, (next: Language) => void] {
  const [language, setLanguage] = useState<Language>('en');

  // Restores the saved language after mount.
  useEffect((): void => {
    const saved: Language | null = loadLanguage();

    if (saved !== null) {
      setLanguage(saved);
    }
  }, []);

  // Updates the language and saves it.
  function changeLanguage(next: Language): void {
    setLanguage(next);
    saveLanguage(next);
  }

  return [language, changeLanguage];
}
