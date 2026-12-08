import React from 'react';
import {ArrowRight} from '@carbon/icons-react';
import type {Strings} from '../lib/strings';

// Renders the opening section with photos and links to the main tools.
export function LandingSection({strings}: {readonly strings: Strings}): React.ReactElement {
  return (
    <div className="landing">
      <div className="hero">
        <div>
          <h1>{strings.pageTitle}</h1>
          <p>{strings.introText}</p>
          <div className="hero-actions">
            <a className="button-link" href="#report">
              <ArrowRight size={16} aria-hidden="true" />
              {strings.reportHeading}
            </a>
            <a className="button-link secondary" href="#map">
              {strings.viewRouteButton}
            </a>
          </div>
        </div>
        <img src="/photos/bins.jpg" alt={strings.binsPhotoAlt} width="800" height="520" />
      </div>
      <div className="feature-grid">
        <div className="feature">
          <img src="/photos/broom.jpg" alt={strings.broomPhotoAlt} width="800" height="520" />
          <h2>{strings.featureReportHeading}</h2>
          <p>{strings.featureReportText}</p>
        </div>
        <div className="feature">
          <img src="/photos/truck.jpg" alt={strings.truckPhotoAlt} width="800" height="520" />
          <h2>{strings.featureRouteHeading}</h2>
          <p>{strings.featureRouteText}</p>
        </div>
      </div>
      <p className="helper">{strings.photoNote}</p>
    </div>
  );
}
