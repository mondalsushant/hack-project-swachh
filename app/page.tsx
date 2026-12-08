import type {Metadata} from 'next';
import React from 'react';
import {SwachhApp} from '../components/SwachhApp';

// Defines page metadata for the main screen.
export const metadata: Metadata = {
  description:
    'Report waste spots, check collection status, and view a simulated truck route in Jabalpur.',
  title: 'Project Swachh',
};

// Renders the single-page Project Swachh application.
export default function HomePage(): React.ReactElement {
  return <SwachhApp />;
}
