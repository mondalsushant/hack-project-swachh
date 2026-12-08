import type {Metadata} from 'next';
import React from 'react';
import {InfoPage} from '../../components/InfoPage';

// Defines metadata for the About page.
export const metadata: Metadata = {
  description: 'About information for the Project Swachh demo.',
  title: 'About: Project Swachh',
};

// Renders the About page.
export default function AboutPage(): React.ReactElement {
  return <InfoPage pageKey="about" />;
}
