import React from 'react';

// Describes one bar in a chart.
export interface Bar {
  readonly isSelected: boolean;
  readonly key: string;
  readonly label: React.ReactNode;
  readonly value: number;
}

// Defines props for BarChart.
interface BarChartProps {
  readonly bars: readonly Bar[];
  readonly onSelect: ((key: string) => void) | null;
}

// Renders horizontal bars, which are toggle buttons when a select handler is given.
export function BarChart({bars, onSelect}: BarChartProps): React.ReactElement {
  const largest: number = Math.max(1, ...bars.map((bar: Bar): number => bar.value));

  return (
    <ul className="bar-chart">
      {bars.map((bar: Bar): React.ReactElement => {
        const content: React.ReactElement = (
          <>
            <span>{bar.label}</span>
            <svg width="100%" height="16" aria-hidden="true">
              <rect width={`${(bar.value / largest) * 100}%`} height="16" fill="currentColor" />
            </svg>
            <span className="mono">{bar.value}</span>
          </>
        );

        return (
          <li key={bar.key}>
            {onSelect === null ? (
              <div className="bar-row">{content}</div>
            ) : (
              <button
                type="button"
                className={bar.isSelected ? 'bar-row' : 'bar-row secondary'}
                aria-pressed={bar.isSelected}
                onClick={(): void => {
                  onSelect(bar.key);
                }}
              >
                {content}
              </button>
            )}
          </li>
        );
      })}
    </ul>
  );
}
