import '@fontsource/ibm-plex-sans/latin-400.css';
import '@fontsource/ibm-plex-sans/latin-500.css';
import '@fontsource/ibm-plex-sans/latin-600.css';
import '@fontsource/ibm-plex-sans-devanagari/devanagari-400.css';
import '@fontsource/ibm-plex-sans-devanagari/devanagari-500.css';
import '@fontsource/ibm-plex-sans-devanagari/devanagari-600.css';
import '@fontsource/ibm-plex-mono/latin-400.css';
import '@fontsource/ibm-plex-mono/latin-500.css';
import type {Metadata} from 'next';
import React from 'react';
import './globals.css';

// Defines root document metadata for Project Swachh.
export const metadata: Metadata = {
  description:
    'Report waste spots, check collection status, and view a simulated truck route in Jabalpur.',
  title: 'Project Swachh',
};

// Defines props for RootLayout.
interface RootLayoutProps {
  readonly children: React.ReactNode;
}

// Wraps all pages with the root HTML document and imported fonts.
export default function RootLayout({children}: RootLayoutProps): React.ReactElement {
  return (
    <html lang="en-US">
      <body>{children}</body>
    </html>
  );
}
