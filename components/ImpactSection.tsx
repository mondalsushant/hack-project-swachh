'use client';
import React, {useState} from 'react';
import {PROJECTIONS} from '../lib/data';
import type {Strings} from '../lib/strings';
import type {Language, Projection, Ward} from '../types';
import {LineChart} from './LineChart';

// Defines props for ImpactSection.
interface ImpactSectionProps {
  readonly language: Language;
  readonly strings: Strings;
  readonly wards: readonly Ward[];
}

// Renders the invented improvement scenario for one selected ward.
export function ImpactSection({language, strings, wards}: ImpactSectionProps): React.ReactElement {
  const [wardId, setWardId] = useState<number>(1);
  const selected: Projection | undefined = PROJECTIONS.find(
    (item: Projection): boolean => item.wardId === wardId,
  );

  return (
    <>
      <p className="helper">{strings.impactNote}</p>
      <div className="toggle-group">
        {PROJECTIONS.map((item: Projection): React.ReactElement => {
          const ward: Ward | undefined = wards.find(
            (candidate: Ward): boolean => candidate.id === item.wardId,
          );
          return (
            <button
              key={item.wardId}
              type="button"
              className={wardId === item.wardId ? undefined : 'secondary'}
              aria-pressed={wardId === item.wardId}
              onClick={(): void => {
                setWardId(item.wardId);
              }}
            >
              {language === 'hi' ? ward?.nameHi : ward?.nameEn}
            </button>
          );
        })}
      </div>
      {selected === undefined ? null : (
        <div className="chart-grid">
          <LineChart heading={strings.onTimeHeading} strings={strings} values={selected.onTime} />
          <LineChart heading={strings.clearedHeading} strings={strings} values={selected.cleared} />
        </div>
      )}
    </>
  );
}
