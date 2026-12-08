'use client';
import React from 'react';
import type {Strings} from '../lib/strings';
import type {Complaint, Language, Ward} from '../types';
import {DateText} from './DateText';

// Defines props for ComplaintTable.
interface ComplaintTableProps {
  readonly complaints: readonly Complaint[];
  readonly language: Language;
  readonly onMarkCollected: (id: string) => void;
  readonly strings: Strings;
  readonly wards: readonly Ward[];
}

// Renders the complaints table with status and the Mark collected action.
export function ComplaintTable({
  complaints,
  language,
  onMarkCollected,
  strings,
  wards,
}: ComplaintTableProps): React.ReactElement {
  // Maps ward ids to ward objects for quick lookup.
  const wardById: Map<number, Ward> = new Map<number, Ward>(
    wards.map((ward: Ward): [number, Ward] => [ward.id, ward]),
  );

  return (
    <div className="table-scroll">
      <table className="data-table">
        <caption>{strings.tableCaption}</caption>
        <thead>
          <tr>
            <th scope="col">{strings.colId}</th>
            <th scope="col">{strings.colWard}</th>
            <th scope="col">{strings.colCategory}</th>
            <th scope="col">{strings.colNote}</th>
            <th scope="col">{strings.colDate}</th>
            <th scope="col">{strings.colStatus}</th>
            <th scope="col">{strings.colAction}</th>
          </tr>
        </thead>
        <tbody>
          {complaints.map((complaint: Complaint): React.ReactElement => {
            const ward: Ward | undefined = wardById.get(complaint.wardId);
            const wardName: string =
              ward === undefined
                ? String(complaint.wardId)
                : language === 'hi'
                  ? ward.nameHi
                  : ward.nameEn;

            // Translates seed notes and shows typed notes as written.
            const note: string = strings.seedNotes[complaint.id] ?? complaint.note;

            return (
              <tr key={complaint.id}>
                <td className="mono">{complaint.id}</td>
                <td>{wardName}</td>
                <td>{strings.categories[complaint.category]}</td>
                <td className="note-cell">{note}</td>
                <td className="mono">
                  <DateText isoDate={complaint.date} language={language} />
                </td>
                <td>{strings.statuses[complaint.status]}</td>
                <td>
                  {complaint.status === 'open' ? (
                    <button
                      type="button"
                      className="secondary table-action"
                      onClick={(): void => {
                        onMarkCollected(complaint.id);
                      }}
                    >
                      {strings.markCollectedButton}
                    </button>
                  ) : null}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
