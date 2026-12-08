import type {Metadata} from 'next';
import React from 'react';
import {InfoPage} from '../../components/InfoPage';

// Defines metadata for the Contact page.
export const metadata: Metadata = {
  description: 'Contact information for the Project Swachh demo.',
  title: 'Contact: Project Swachh',
};

// Renders the Contact page.
export default function ContactPage(): React.ReactElement {
  return <InfoPage pageKey="contact" />;
}
