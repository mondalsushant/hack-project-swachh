import type {Metadata} from 'next';
import React from 'react';
import {InfoPage} from '../../components/InfoPage';

// Defines metadata for the Privacy page.
export const metadata: Metadata = {
  description: 'Privacy information for the Project Swachh demo.',
  title: 'Privacy: Project Swachh',
};

// Renders the Privacy page.
export default function PrivacyPage(): React.ReactElement {
  return <InfoPage pageKey="privacy" />;
}
