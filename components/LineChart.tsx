import React from 'react';
import type {Strings} from '../lib/strings';

// Sets the drawing area of the chart in SVG units.
const WIDTH = 300;
const HEIGHT = 120;

// Defines props for LineChart.
interface LineChartProps {
  readonly heading: string;
  readonly strings: Strings;
  readonly values: readonly number[];
}

// Renders a percentage line over months, with every value also listed as text.
export function LineChart({heading, strings, values}: LineChartProps): React.ReactElement {
  const step: number = WIDTH / Math.max(1, values.length - 1);
  const points: string = values
    .map((value: number, index: number): string => `${index * step},${HEIGHT * (1 - value / 100)}`)
    .join(' ');

  return (
    <div className="line-chart">
      <h3>{heading}</h3>
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        preserveAspectRatio="none"
        width="100%"
        height="160"
        aria-hidden="true"
      >
        {[0, HEIGHT / 2, HEIGHT].map((y: number): React.ReactElement => (
          <line
            key={y}
            className="grid-line"
            vectorEffect="non-scaling-stroke"
            x1="0"
            x2={WIDTH}
            y1={y}
            y2={y}
          />
        ))}
        <polyline className="trend-line" points={points} vectorEffect="non-scaling-stroke" />
      </svg>
      <ol>
        {values.map((value: number, index: number): React.ReactElement => (
          <li key={index}>
            <span className="helper">{strings.monthLabel(index + 1)}</span>
            <span className="mono">{value}%</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
