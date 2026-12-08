'use client';
import React, {useState} from 'react';
import {WEEKLY_STATS} from '../lib/data';
import {countOpenByWard} from '../lib/route';
import type {Strings} from '../lib/strings';
import type {
  Category,
  Complaint,
  ComplaintFilters,
  Language,
  Status,
  Ward,
  WeeklyStat,
} from '../types';
import {Bar, BarChart} from './BarChart';
import {DateText} from './DateText';

// Defines props for StatsSection.
interface StatsSectionProps {
  readonly complaints: readonly Complaint[];
  readonly filters: ComplaintFilters;
  readonly language: Language;
  readonly onFilter: (filters: ComplaintFilters) => void;
  readonly strings: Strings;
  readonly wards: readonly Ward[];
}

// Renders headline counts and charts, where ward and category bars filter the table.
export function StatsSection({
  complaints,
  filters,
  language,
  onFilter,
  strings,
  wards,
}: StatsSectionProps): React.ReactElement {
  const [historyStatus, setHistoryStatus] = useState<Status>('open');
  const openCounts: Map<number, number> = countOpenByWard(complaints);
  const openTotal: number = complaints.filter(
    (item: Complaint): boolean => item.status === 'open',
  ).length;
  const collectedTotal: number = complaints.length - openTotal;
  const rate: number =
    complaints.length === 0 ? 0 : Math.round((collectedTotal / complaints.length) * 100);
  const tiles: readonly (readonly [string, string])[] = [
    [strings.statOpen, String(openTotal)],
    [strings.statCollected, String(collectedTotal)],
    [strings.statRate, `${rate}%`],
    [strings.statWards, String(openCounts.size)],
  ];

  // Lists wards with open complaints, busiest first.
  const wardBars: readonly Bar[] = wards
    .filter((ward: Ward): boolean => openCounts.has(ward.id))
    .map((ward: Ward): Bar => ({
      isSelected: filters.wardId === ward.id,
      key: String(ward.id),
      label: language === 'hi' ? ward.nameHi : ward.nameEn,
      value: openCounts.get(ward.id) ?? 0,
    }))
    .sort((a: Bar, b: Bar): number => b.value - a.value);

  // Counts all complaints in each category.
  const categories: readonly Category[] = [
    'overflowing-bin',
    'mixed-dumping',
    'missed-pickup',
    'market-waste',
  ];
  const categoryBars: readonly Bar[] = categories.map((category: Category): Bar => ({
    isSelected: filters.category === category,
    key: category,
    label: strings.categories[category],
    value: complaints.filter((item: Complaint): boolean => item.category === category).length,
  }));

  // Builds the weekly history bars for the chosen measure.
  const historyBars: readonly Bar[] = WEEKLY_STATS.map((week: WeeklyStat): Bar => ({
    isSelected: false,
    key: week.weekStart,
    label: <DateText isoDate={week.weekStart} language={language} />,
    value: historyStatus === 'open' ? week.reported : week.collected,
  }));

  // Filters the table to one ward's open complaints, or clears a repeated choice.
  function selectWard(key: string): void {
    const wardId: number = Number(key);
    const isRepeat: boolean = filters.wardId === wardId;
    onFilter({category: null, status: isRepeat ? null : 'open', wardId: isRepeat ? null : wardId});
  }

  // Filters the table to one category, or clears a repeated choice.
  function selectCategory(key: string): void {
    const next: Category | null =
      categories.find((category: Category): boolean => category === key) ?? null;
    onFilter({category: filters.category === next ? null : next, status: null, wardId: null});
  }

  return (
    <>
      <p className="helper">{strings.statsHint}</p>
      <dl className="stat-grid">
        {tiles.map(([label, value]: readonly [string, string]): React.ReactElement => (
          <div key={label} className="stat-tile">
            <dt>{label}</dt>
            <dd className="mono">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="chart-grid">
        <div>
          <h3>{strings.wardChartHeading}</h3>
          {wardBars.length === 0 ? (
            <p>{strings.noStopsText}</p>
          ) : (
            <BarChart bars={wardBars} onSelect={selectWard} />
          )}
        </div>
        <div>
          <h3>{strings.categoryChartHeading}</h3>
          <BarChart bars={categoryBars} onSelect={selectCategory} />
        </div>
        <div>
          <h3>{strings.historyChartHeading}</h3>
          <div className="toggle-group">
            {(['open', 'collected'] as const).map((status: Status): React.ReactElement => (
              <button
                key={status}
                type="button"
                className={historyStatus === status ? undefined : 'secondary'}
                aria-pressed={historyStatus === status}
                onClick={(): void => {
                  setHistoryStatus(status);
                }}
              >
                {status === 'open' ? strings.historyReported : strings.statuses.collected}
              </button>
            ))}
          </div>
          <BarChart bars={historyBars} onSelect={null} />
        </div>
      </div>
    </>
  );
}
