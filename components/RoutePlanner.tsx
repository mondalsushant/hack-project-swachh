import React from 'react';
import type {Strings} from '../lib/strings';
import type {Language, RoutePlan, RouteStop} from '../types';

// Defines props for RoutePlanner.
interface RoutePlannerProps {
  readonly language: Language;
  readonly routePlan: RoutePlan;
  readonly strings: Strings;
}

// Renders the ordered truck stops table and straight-line distance comparison.
export function RoutePlanner({
  language,
  routePlan,
  strings,
}: RoutePlannerProps): React.ReactElement {
  return (
    <div className="route-panel">
      {routePlan.stops.length === 0 ? (
        <p>{strings.noStopsText}</p>
      ) : (
        <div className="table-scroll">
          <table className="data-table">
            <caption>{strings.routeTableCaption}</caption>
            <thead>
              <tr>
                <th scope="col">{strings.routeStopCol}</th>
                <th scope="col">{strings.routeWardCol}</th>
                <th scope="col">{strings.routeOpenCol}</th>
                <th scope="col">{strings.routeKmCol}</th>
              </tr>
            </thead>
            <tbody>
              {routePlan.stops.map((stop: RouteStop): React.ReactElement => {
                const wardName: string = language === 'hi' ? stop.ward.nameHi : stop.ward.nameEn;
                return (
                  <tr key={stop.ward.id}>
                    <td className="mono">{stop.stopNumber}</td>
                    <td>{wardName}</td>
                    <td className="mono">{stop.openCount}</td>
                    <td className="mono">{stop.legKm.toFixed(1)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      <div className="route-summary">
        <p>
          {strings.plannedLabel}:{' '}
          <span className="mono">
            {routePlan.plannedKm.toFixed(1)} {strings.kmUnit}
          </span>
        </p>
        <p>
          {strings.unplannedLabel}:{' '}
          <span className="mono">
            {routePlan.unplannedKm.toFixed(1)} {strings.kmUnit}
          </span>
        </p>
        <p className="helper">{strings.straightLineNote}</p>
      </div>
    </div>
  );
}
