'use client';
import React, {useEffect, useId, useState} from 'react';
import {DEPOT, SEED_COMPLAINTS, WARDS} from '../lib/data';
import {planRoute} from '../lib/route';
import {loadComplaints, loadLanguage, saveComplaints, saveLanguage} from '../lib/storage';
import {getStrings, type Strings} from '../lib/strings';
import type {Category, Complaint, Language, RoutePlan} from '../types';
import {ComplaintForm} from './ComplaintForm';
import {ComplaintTable} from './ComplaintTable';
import {HotspotMap} from './HotspotMap';
import {LanguageToggle} from './LanguageToggle';
import {RoutePlanner} from './RoutePlanner';

// Generates a unique 4-digit complaint id prefixed with SW-.
function createComplaintId(existing: readonly Complaint[]): string {
  const existingIds: Set<string> = new Set<string>(
    existing.map((item: Complaint): string => item.id),
  );
  let nextNumber: number = 1018;

  while (existingIds.has(`SW-${nextNumber}`)) {
    nextNumber += 1;
  }

  return `SW-${nextNumber}`;
}

// Formats today's local calendar date as an ISO date string.
function getTodayIsoDate(): string {
  const now: Date = new Date();
  const year: number = now.getFullYear();
  const month: string = String(now.getMonth() + 1).padStart(2, '0');
  const day: string = String(now.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

// Coordinates application state, localStorage persistence, and all page sections.
export function SwachhApp(): React.ReactElement {
  const [language, setLanguage] = useState<Language>('en');
  const [complaints, setComplaints] = useState<readonly Complaint[]>(SEED_COMPLAINTS);
  const [resetCount, setResetCount] = useState<number>(0);
  const reportHeadingId: string = useId();
  const mapHeadingId: string = useId();
  const complaintsHeadingId: string = useId();

  // Hydrates saved language and complaints from localStorage after mount.
  useEffect((): void => {
    const savedLanguage: Language | null = loadLanguage();

    if (savedLanguage !== null) {
      setLanguage(savedLanguage);
    }

    const savedComplaints: Complaint[] | null = loadComplaints();

    if (savedComplaints !== null) {
      setComplaints(savedComplaints);
    }
  }, []);

  const strings: Strings = getStrings(language);
  const routePlan: RoutePlan = planRoute(DEPOT, WARDS, complaints);

  // Updates the active language and persists it to localStorage.
  function handleLanguageChange(nextLanguage: Language): void {
    setLanguage(nextLanguage);
    saveLanguage(nextLanguage);
  }

  // Adds a new open complaint to the top of the list and returns its generated id.
  function handleAddComplaint(wardId: number, category: Category, note: string): string {
    const newId: string = createComplaintId(complaints);
    const created: Complaint = {
      category,
      date: getTodayIsoDate(),
      id: newId,
      note,
      status: 'open',
      wardId,
    };
    const nextComplaints: readonly Complaint[] = [created, ...complaints];
    setComplaints(nextComplaints);
    saveComplaints(nextComplaints);

    return newId;
  }

  // Marks one open complaint as collected and saves the updated list.
  function handleMarkCollected(id: string): void {
    const nextComplaints: readonly Complaint[] = complaints.map(
      (complaint: Complaint): Complaint => {
        if (complaint.id !== id) {
          return complaint;
        }

        return {
          ...complaint,
          status: 'collected',
        };
      },
    );
    setComplaints(nextComplaints);
    saveComplaints(nextComplaints);
  }

  // Restores the initial synthetic seed complaints.
  function handleResetDemo(): void {
    setComplaints(SEED_COMPLAINTS);
    saveComplaints(SEED_COMPLAINTS);
    setResetCount((count: number): number => count + 1);
  }

  return (
    <div lang={language === 'hi' ? 'hi' : undefined}>
      <header className="site-header">
        <div className="container">
          <p className="app-name">{strings.appTitle}</p>
        </div>
      </header>
      <main className="container">
        <div className="top-bar">
          <LanguageToggle language={language} onChange={handleLanguageChange} strings={strings} />
          <p className="mono">{strings.simulatedData}</p>
        </div>
        <h1>{strings.pageTitle}</h1>
        <p className="intro-text">{strings.introText}</p>
        <section className="page-section" aria-labelledby={reportHeadingId}>
          <h2 id={reportHeadingId}>{strings.reportHeading}</h2>
          <ComplaintForm
            key={resetCount}
            language={language}
            onAddComplaint={handleAddComplaint}
            strings={strings}
            wards={WARDS}
          />
        </section>
        <section className="page-section" aria-labelledby={mapHeadingId}>
          <div className="section-header">
            <h2 id={mapHeadingId}>{strings.mapHeading}</h2>
            <p className="mono">{strings.simulatedData}</p>
          </div>
          <div className="map-route-grid">
            <HotspotMap
              complaints={complaints}
              depot={DEPOT}
              routePlan={routePlan}
              strings={strings}
              wards={WARDS}
            />
            <RoutePlanner language={language} routePlan={routePlan} strings={strings} />
          </div>
        </section>
        <section className="page-section" aria-labelledby={complaintsHeadingId}>
          <div className="section-header">
            <h2 id={complaintsHeadingId}>{strings.complaintsHeading}</h2>
            <button type="button" className="secondary" onClick={handleResetDemo}>
              {strings.resetButton}
            </button>
          </div>
          <p className="helper">{strings.demoControlNote}</p>
          <ComplaintTable
            complaints={complaints}
            language={language}
            onMarkCollected={handleMarkCollected}
            strings={strings}
            wards={WARDS}
          />
        </section>
      </main>
    </div>
  );
}
