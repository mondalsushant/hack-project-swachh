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
