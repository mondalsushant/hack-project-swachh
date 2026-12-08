'use client';
import React, {useEffect, useState} from 'react';
import {DEPOT, SEED_COMPLAINTS, WARDS} from '../lib/data';
import {planRoute} from '../lib/route';
import {loadComplaints, saveComplaints} from '../lib/storage';
import {getStrings, type Strings} from '../lib/strings';
import {useLanguage} from '../lib/useLanguage';
import type {Category, Complaint, ComplaintFilters, RoutePlan, Status} from '../types';
import {ComplaintForm} from './ComplaintForm';
import {ComplaintTable} from './ComplaintTable';
import {HotspotMap} from './HotspotMap';
import {ImpactSection} from './ImpactSection';
import {LandingSection} from './LandingSection';
import {RoutePlanner} from './RoutePlanner';
import {SiteShell} from './SiteShell';
import {StatsSection} from './StatsSection';

// Shows every complaint.
const NO_FILTERS: ComplaintFilters = {category: null, status: null, wardId: null};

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
  const [language, changeLanguage] = useLanguage();
  const [complaints, setComplaints] = useState<readonly Complaint[]>(SEED_COMPLAINTS);
  const [filters, setFilters] = useState<ComplaintFilters>(NO_FILTERS);
  const [resetCount, setResetCount] = useState<number>(0);

  // Hydrates saved complaints from localStorage after mount.
  useEffect((): void => {
    const savedComplaints: Complaint[] | null = loadComplaints();

    if (savedComplaints !== null) {
      setComplaints(savedComplaints);
    }
  }, []);

  const strings: Strings = getStrings(language);
  const routePlan: RoutePlan = planRoute(DEPOT, WARDS, complaints);
  const shownComplaints: readonly Complaint[] = complaints.filter(
    (item: Complaint): boolean =>
      (filters.category === null || item.category === filters.category) &&
      (filters.status === null || item.status === filters.status) &&
      (filters.wardId === null || item.wardId === filters.wardId),
  );
  const isFiltered: boolean = shownComplaints.length !== complaints.length;
  const statusChoices: readonly (Status | null)[] = [null, 'open', 'collected'];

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
    setFilters(NO_FILTERS);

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
    setFilters(NO_FILTERS);
    setResetCount((count: number): number => count + 1);
  }

  return (
    <SiteShell language={language} onLanguageChange={changeLanguage} strings={strings}>
      <LandingSection strings={strings} />
      <section id="report" className="page-section" aria-labelledby="report-heading">
        <h2 id="report-heading">{strings.reportHeading}</h2>
        <ComplaintForm
          key={resetCount}
          language={language}
          onAddComplaint={handleAddComplaint}
          strings={strings}
          wards={WARDS}
        />
      </section>
      <section id="map" className="page-section" aria-labelledby="map-heading">
        <div className="section-header">
          <h2 id="map-heading">{strings.mapHeading}</h2>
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
      <section id="stats" className="page-section" aria-labelledby="stats-heading">
        <div className="section-header">
          <h2 id="stats-heading">{strings.statsHeading}</h2>
          <p className="mono">{strings.simulatedData}</p>
        </div>
        <StatsSection
          complaints={complaints}
          filters={filters}
          language={language}
          onFilter={setFilters}
          strings={strings}
          wards={WARDS}
        />
      </section>
      <section id="impact" className="page-section" aria-labelledby="impact-heading">
        <div className="section-header">
          <h2 id="impact-heading">{strings.impactHeading}</h2>
          <p className="mono">{strings.simulatedData}</p>
        </div>
        <ImpactSection language={language} strings={strings} wards={WARDS} />
      </section>
      <section id="complaints" className="page-section" aria-labelledby="complaints-heading">
        <div className="section-header">
          <h2 id="complaints-heading">{strings.complaintsHeading}</h2>
          <button type="button" className="secondary" onClick={handleResetDemo}>
            {strings.resetButton}
          </button>
        </div>
        <p className="helper">{strings.demoControlNote}</p>
        <div className="toggle-group">
          {statusChoices.map((status: Status | null): React.ReactElement => (
            <button
              key={status ?? 'all'}
              type="button"
              className={filters.status === status ? undefined : 'secondary'}
              aria-pressed={filters.status === status}
              onClick={(): void => {
                setFilters({...filters, status});
              }}
            >
              {status === null ? strings.allFilter : strings.statuses[status]}
            </button>
          ))}
          {isFiltered ? (
            <button
              type="button"
              className="secondary"
              onClick={(): void => {
                setFilters(NO_FILTERS);
              }}
            >
              {strings.clearButton}
            </button>
          ) : null}
        </div>
        <p className="helper">{strings.showingCount(shownComplaints.length, complaints.length)}</p>
        {shownComplaints.length === 0 ? <p>{strings.noMatchText}</p> : null}
        <ComplaintTable
          complaints={shownComplaints}
          language={language}
          onMarkCollected={handleMarkCollected}
          strings={strings}
          wards={WARDS}
        />
      </section>
    </SiteShell>
  );
}
