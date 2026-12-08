import type {Metadata} from 'next';
import React from 'react';
import {InfoPage} from '../../components/InfoPage';

// Defines metadata for the Terms page.
export const metadata: Metadata = {
  description: 'Terms information for the Project Swachh demo.',
  title: 'Terms: Project Swachh',
};

// Renders the Terms page.
export default function TermsPage(): React.ReactElement {
  return <InfoPage pageKey="terms" />;
}
