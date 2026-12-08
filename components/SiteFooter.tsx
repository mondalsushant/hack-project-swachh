import React from 'react';
import type {Strings} from '../lib/strings';

// Describes one footer link.
interface FooterLink {
  readonly href: string;
  readonly label: string;
}

// Describes one titled column of footer links.
interface FooterColumn {
  readonly heading: string;
  readonly links: readonly FooterLink[];
}

// Renders the footer with the project description and page links.
export function SiteFooter({strings}: {readonly strings: Strings}): React.ReactElement {
  const columns: readonly FooterColumn[] = [
    {
      heading: strings.footerProduct,
      links: [
        {href: '/#report', label: strings.reportHeading},
        {href: '/#map', label: strings.mapHeading},
        {href: '/#stats', label: strings.statsHeading},
        {href: '/#complaints', label: strings.complaintsHeading},
      ],
    },
    {
      heading: strings.footerCompany,
      links: [
        {href: '/about/', label: strings.pages.about.heading},
        {href: '/contact/', label: strings.pages.contact.heading},
      ],
    },
    {
      heading: strings.footerLegal,
      links: [
        {href: '/privacy/', label: strings.pages.privacy.heading},
        {href: '/terms/', label: strings.pages.terms.heading},
      ],
    },
  ];

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <p className="app-name">{strings.appTitle}</p>
          <p className="helper">{strings.footerAbout}</p>
        </div>
        {columns.map((column: FooterColumn): React.ReactElement => (
          <nav key={column.heading} aria-label={column.heading}>
            <h2>{column.heading}</h2>
            <ul>
              {column.links.map((link: FooterLink): React.ReactElement => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
    </footer>
  );
}
