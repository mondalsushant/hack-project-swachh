# Prompt Log

## Prompt 1: Build Project Swachh from AGENTS.md

Prompt: build by reading AGENTS.md

Result: Built the complete single-page Next.js static export app for Project Swachh with TypeScript
strict types, 12 simulated Jabalpur wards, 17 seed complaints, nearest-neighbor route planning,
Leaflet map with OpenStreetMap tiles, localStorage persistence, English and Hindi translations, and
the maroon square design system.

Fix: Removed a redundant group role on the language toggle container so HTML and static attribute
checks pass, and reset the form state key when clicking Reset demo.

## Prompt 2: Center markers, show notes, widen the page

Prompt: Center the numbers in the map boxes, add a Notes column to the complaints table, and expand
the content to the full desktop width.

Result: Added a Notes column with Hindi versions of the seed notes and removed the 960px width
limit.

Fix: Leaflet's block display on marker icons overrode the flex centering. A more specific selector
restores it.

## Prompt 3: Align the specification and release

Prompt: update AGENTS.md to match, add to PROMPTS.md, then push the branch (and then merge to main
and push to remote too)

Result: Updated AGENTS.md for the full-width layout and the Notes column, then released the branch
to main.

Fix: none

## Prompt 4: Check for bugs before the pitch

Prompt: check for bugs before i pitch

Result: Walked the demo path in a headless browser, then corrected demo step 3 in the speaker notes
and AGENTS.md.

Fix: The map kept seed markers after a reload with saved data. It now draws from the current data
once Leaflet is ready.

## Prompt 5: Release the fixes and extend the speaker notes

Prompt: Merge the fixes, then add to the speaker notes why the app is simple, that it suits older
devices, and that it needs no backend or API.

Result: Released the map fix to main and added those points to the speaker notes.

Fix: none

## Prompt 6: Add charts, a landing section, photos, and a footer

Prompt: add some graphs, landing section just after the header, use some photos from unsplash.com,
and make it more interactive, with a proper footer and dummy pages

Result: Added a landing section with three maroon-tinted Unsplash photos, live counts, bar charts
that filter the complaints table, a footer, and four static pages.

Fix: none

## Prompt 7: Restyle the header

Prompt: add a light maroon gradient to the header, and move the translate buttons to the header as
one long horizontal box with two buttons

Result: Added the header gradient and moved a joined English and Hindi toggle into the header.

Fix: none

## Prompt 8: Add improvement line graphs

Prompt: add some positive line graphs, maybe showing the improvement in the areas effected by
project swachh

Result: Added line charts for five wards, labeled as an invented projection and not as measured
results.

Fix: none

## Prompt 9: Space the notes away from the toggle buttons

Prompt: the projected improvement note is too close to the tabs

Result: Added 16px above and below every group of toggle buttons.

Fix: The note sat against the ward buttons because the group had no top margin.

## Prompt 10: Bring the speaker notes up to date

Prompt: is the speaker notes in sync with project

Result: Rewrote the demo steps to follow the page from top to bottom and to cover the line charts.
Updated the demo path in AGENTS.md to match.

Fix: none
