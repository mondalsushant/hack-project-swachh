# AGENTS.md

Read this whole file before writing any code. Follow it exactly. If a default habit conflicts with a rule here, this file wins. Do not ask questions. Make the most reasonable choice and continue. The only exceptions are pushing to main, which needs my approval, and a missing Git identity (section 7.5).

Order of precedence: this file first, then the Google style guide for the language you are writing (section 7.2), then framework and tool defaults.

## 1. Problem statement

This project answers problem statement 02, Project Swachh (Waste Management & Sustainability), from
the PromptWars x ZeroTheory handbook "Reimagining Jabalpur". Difficulty: easy to intermediate.

Local context: Local reporting described irregular garbage collection in markets and residential
colonies, including Badanpur in Shakti Nagar, and associated sanitation concerns.

The challenge: Develop a digital solution that improves waste collection, encourages responsible
disposal and strengthens communication between citizens and sanitation authorities.

Handbook rules this project must meet: Use public or synthetic data. Label simulated predictions
and alerts. Do not collect confidential personal information. Hindi and English support is
encouraged. No paid APIs or government system access may be required. The prototype is a working
web app, built with Google Antigravity, kept on GitHub.

Build only what the problem statement needs. Choose the smallest version that works end to end and
can be demoed in two minutes. One screen is preferred. Every element on screen must have a job.
Remove anything that does not.

### 1.1 What the app does

One page, one job: citizens report waste spots, everyone sees the status, and a truck route is
planned for the busiest spots. All data is simulated and everything runs in the browser.

1. Report a spot: a ward `<select>`, a category chosen with square toggle buttons (Overflowing bin,
   Mixed dumping, Missed pickup, Market waste), and a note of at most 200 characters. The helper
   text says not to enter names, phone numbers, or addresses. Saving adds a complaint with the ID
   `SW-` plus 4 digits, the status Open, and the current date, stored in localStorage. The form
   says "Complaints stay in this browser. Nothing is sent to any authority."
2. Track complaints: a table with ID, ward, category, notes, date, and status (Open or Collected).
   Seed notes follow the language toggle, with the Hindi text in `lib/strings.ts`. A note typed in
   the form shows as written. Each open row has a "Mark collected" button. A line above the table says this is a demo control that
   stands in for sanitation staff.
   A "Reset demo" button next to it restores the seed data.
3. Hotspot map: a Leaflet map of Jabalpur on OpenStreetMap tiles, with 12 invented ward points
   (section 4). Each marker shows the ward number. Its size and fill show how many complaints are
   open, and the table below lists the same counts as text.
4. Route planner: the truck starts at a depot and visits the 5 wards with the most open
   complaints, in nearest-neighbor order. The page shows the ordered stops, the straight-line
   route length in kilometers, the length of the unplanned order (ward number order) for
   comparison, and the route drawn on the map. The page says the distance is a straight line, not
   a road distance. Marking a complaint collected updates the route at once.
5. Language: square toggle buttons switch between English and Hindi. Every visible string comes
   from `lib/strings.ts`.

A line in IBM Plex Mono, "Simulated data", sits under the header and beside the map and the route.
Its Hindi text is "सिम्युलेटेड डेटा".

Seed data in `lib/data.ts`:

- 12 wards, each on its own invented point, numbered 1 to 12 in this order. English and
  Hindi names: Badanpur, Shakti Nagar (बदनपुर, शक्ति नगर), Napier Town (नेपियर टाउन), Civil Lines
  (सिविल लाइन्स), Madan Mahal (मदन महल), Vijay Nagar (विजय नगर), Adhartal (अधारताल), Gorakhpur
  (गोरखपुर), Ranjhi (रांझी), Katra (कटरा), Wright Town (राइट टाउन), Garha (गढ़ा), Sadar (सदर).
- The depot is a separate point near 23.18 N, 79.95 E. Place the 12 wards at spread-out points
  inside the Jabalpur city area, roughly 23.12 to 23.25 N and 79.88 to 80.02 E, stored as
  latitude and longitude. They are approximate and invented, not surveyed ward locations.
- 16 to 20 seed complaints with ISO dates from 2026-11-20 to 2026-12-07. Badanpur, Shakti Nagar has
  the most open complaints. At least 5 wards have an open complaint and at least 3 complaints are
  Collected.
- Ward positions, counts, and complaints are invented for the demo. They are not municipal records,
  and the app never says they are.

### 1.5 Landing section, charts, footer, and pages

Added at my request. These rules replace any conflicting rule in this file.

- A landing section follows the header and language toggle: the h1, two link buttons, and photos.
- Three photos from Unsplash live in `public/photos`, tinted maroon at download, with no faces or
  brand logos. The page says they do not show Jabalpur.
- A "Waste at a glance" section shows live counts and hand-built bar charts, with no chart library.
  Ward and category bars filter the complaints table. Weekly history is invented and labeled.
- The table has All, Open, and Collected toggle buttons and a "Clear filters" button.
- A footer links to four static pages: About, Contact, Privacy, and Terms. It states that this is
  not a registered company or a government service. `next.config.ts` sets `trailingSlash: true`.
- The header has a light maroon gradient from #f6e9ec to #d9b8c0. This is the only gradient.
- The English and Hindi toggle sits in the header as one box split into two buttons.
- A "Projected improvement by ward" section has two hand-built SVG line charts and ward toggle
  buttons. The data is invented. The page says these are not measured results.

### 1.2 Required files

The final GitHub repository contains exactly these, and nothing the list does not name:

- `README.md`: the problem, the solution, the features, how to run it, and a note that all data is
  simulated. At most 25 lines (section 7.3).
- `PROMPTS.md`: the handbook requires it. For each significant prompt I gave you in this session,
  add an entry with the heading `## Prompt N: short title`, then three paragraphs labeled
  `Prompt:` (my words, at most 3 lines), `Result:` (what you built or changed), and `Fix:` (what
  broke and how it was fixed, or "none"). Entry 1 is the first prompt that gave you this file.
  Never invent a prompt, a result, or a fix. Update it before the speaker notes, and commit it
  with `docs(prompts): update prompt log`.
- `SPEAKER_NOTES.md`: section 9.1. It is for me, not for the organizers, and never appears in the app.
- `AGENTS.md`: stays in the repository.
- Config: `package.json`, `package-lock.json`, `tsconfig.json`, `next.config.ts`, `.gitignore`,
  `.prettierrc`, `.prettierignore`, `.editorconfig`.
- Source: the files listed in section 4.

Do not create: `LICENSE`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, a `docs` folder, a test folder,
`.env` or `.env.example`, `vercel.json`, a `Dockerfile`, or any CI workflow.

### 1.3 Do not build or deploy

Backend:

- No API route, no `app/api` folder, no route handler, no server action, no middleware, no
  `fetch`, no database, no auth, no cookies, no email or SMS sending, no analytics, no cron job.
- No environment variables and no `.env` files. The app has no secrets.

AI:

- No `@google/genai`, no Gemini, no other model, no API key, no model call from the browser or a
  server, no chatbot.
- No waste classification from photos or text. The route planner is a plain algorithm in
  `lib/route.ts`. Never call it AI, smart, or intelligent.

Data and privacy:

- Use only the synthetic data in `lib/data.ts`. Do not scrape, copy, or paste real reports,
  complaints, or statistics.
- No names, phone numbers, emails, home addresses, photos, file uploads, GPS, or the geolocation
  API. The note field warns against personal details.
- No Jabalpur Municipal Corporation logo, name, or wording that suggests the app is official. No
  real helpline numbers or real complaint IDs. The app never claims a complaint reached anyone.

Features:

- No recycling rewards, points, or money. No accounts, admin dashboard, notifications, chat, photo
  upload, settings page, or second page.
- Build only the 5 items in section 1.1.

Libraries and visuals:

- Map exception: Leaflet and the free OpenStreetMap tile server are allowed, and nothing else. No
  Mapbox, Google Maps, or any provider that needs an API key or an account. No geocoding or search
  (Nominatim), and no routing service (OSRM).
- No chart library, no icons outside Carbon, and no images other than the map tiles.
- No external font, CDN, script, or iframe. The only outside requests are the map tile images, and
  the only outside link is the OpenStreetMap attribution link.

Deploy:

- Deploy only as a static export on Vercel, from GitHub. Do not add `vercel.json`, Vercel
  environment variables, Vercel Analytics, Speed Insights, a database or storage integration, a
  serverless or edge function, a custom domain, or a second host such as GitHub Pages or Netlify.
- Do not deploy before the checks in section 10 pass. Do not push to `main` without my approval
  (section 7.5). Branch previews are fine.

### 1.4 Target: what the finished app looks like

Build toward this picture and check the live site against it. The numbers are examples. The
layout, the states, and the behavior are the target.

It is one page in one column that spans the full window width, left aligned, on a white background
with maroon text. There is no login, no navigation, no footer, no modal, no toast, no spinner, and no
animation. From top to bottom:

```text
+--------------------------------------------------------------+
| Project Swachh                                               |
+--------------------------------------------------------------+
| [English] [Hindi]                            Simulated data  |
|                                                              |
| Report and track waste in Jabalpur                           |
| Report a waste spot, check its status, and see the route.    |
|                                                              |
| Report a spot                                                |
| +----------------------------------------------------------+ |
| | Ward [select]                                            | |
| | Category [Overflowing bin] [Mixed dumping] [Missed ...]  | |
| | Note [textarea]                                0 of 200  | |
| | [Submit report]     Complaints stay in this browser.     | |
| +----------------------------------------------------------+ |
|                                                              |
| Hotspot map and route                                        |
| +---------------------------+  Planned route table          |
| | Leaflet map, 360px tall   |  Stop | Ward | Open | km      |
| | squares, D, route line    |  Planned: 14.2 km             |
| +---------------------------+  Unplanned: 21.7 km           |
| [Add] [Subtract]                                             |
|                                                              |
| Complaints                                  [Reset demo]     |
| ID | Ward | Category | Notes | Date | Status | Action        |
+--------------------------------------------------------------+
```

Fresh load, in a browser with no saved data:

- The header shows the app name "Project Swachh" as plain text with a 1px line under it. Use
  this exact name in the header, the page `<title>`, and the speaker notes, and never add a tagline
  or "Jabalpur" to it. Under it, the English and Hindi toggle buttons (English is the pressed one) and the line "Simulated
  data" in Plex Mono.
- The page title (h1) and one short sentence follow. Then the sections "Report a spot", "Hotspot
  map and route", and "Complaints", each with an h2.
- The map shows the real streets of Jabalpur on OpenStreetMap tiles, 12 square ward markers with
  numbers, the depot square with a D, a 2px maroon route line through 5 stops, and the
  OpenStreetMap attribution. Badanpur, Shakti Nagar has the biggest marker (3 or more open).
- Beside the map on wide screens, below it on phones: a route table (stop number, ward name, open
  count, leg length in km), the planned length, the unplanned length, and the note that the
  distance is a straight line. The planned length is shorter than the unplanned one.
- The complaints table lists 16 to 20 seed rows, newest first, in Plex Mono for IDs and dates.
  Open rows show a "Mark collected" button. Collected rows show the status text only.

Interactions, each one instant with no animation:

- Report a spot: the submit button stays disabled until a ward and a category are chosen. An
  invalid field shows red text that starts with "Error" and a red border. Submitting adds a row at
  the top (ID `SW-` plus 4 digits, status Open, today's date), clears the form, and shows the green
  text "Saved" with the new ID. The map marker and the route update at once.
- Mark collected: the row becomes Collected, the ward's open count drops, the marker shrinks or
  changes fill when it crosses a threshold, and the route and both lengths recompute.
- Reset demo: restores the seed complaints and the original route.
- Language: choosing Hindi changes every visible string, the ward names, the table headings, and
  the dates (month spelled out in Hindi). The map stays the same. Choosing English changes it back.
- Reload: new complaints and status changes are still there, because they live in localStorage.
  With localStorage blocked, the page still works and starts from the seed data each time.
- Phone at 360px wide: one column, no sideways scroll, the map above the route table, every button
  at least 44px tall.
- Network off: the tables, the form, and the route text still work, and only the map area is blank.

What you must never see: a login, a menu, a footer, a popup, a tooltip, a toast, a spinner, a
shadow, a rounded corner, a gradient, an emoji, any color outside the palette, a photo, a stock
image, the words AI or smart or intelligent, a Leaflet default zoom control, or a Leaflet marker
pin.

The 2-minute demo path, which the speaker notes in section 9.1 must follow:

1. Open the page and point at the map, the route, and the "Simulated data" line.
2. Submit a report for a ward that has none, and watch the table, marker, and route update.
3. Click "Mark collected" on the row from step 2, and watch the route and lengths change back.
4. Try to submit with no ward chosen, to show the error state.
5. Switch to Hindi, then back to English.
6. Click "Reset demo".

At the final stage, the live Vercel URL shows exactly this, in English and in Hindi, on a laptop
and on a phone, with the three validators clean (section 8.4) and the Leaflet warnings listed.

## 2. Workflow

1. Write a plan of at most 10 lines: the page sections, the components, and the data shapes. Then
   build without waiting for approval.
2. Build the data and the logic first: `types/index.ts`, `lib/data.ts`, `lib/route.ts`. Then get
   one full flow working: report a complaint, see it in the table and on the map, see the route
   change. Then polish.
3. After each working state, run the checks in section 10 and compare the page with section 1.4.
4. Keep English and Hindi working at all times. No visible string lives outside `lib/strings.ts`.
5. Do not add features beyond section 1.1 once the core flow works.
6. When the app is finished and the checks in section 10 pass, write `README.md` and `PROMPTS.md`,
   then write the speaker notes as the last step of the build (section 9.1). Then report to me and
   wait for my approval to push to `main`.

## 3. Stack (fixed)

- Next.js with the App Router, and TypeScript only. No .js or .jsx files.
- The site is a static export. `next.config.ts` sets `output: 'export'`, so `npm run build` writes a
  folder of plain files and there is no server code at runtime (section 1.3).
- TypeScript at its strictest setting, with the extra flags and typing rules in section 7.4.
- React and plain CSS only for the UI: `app/globals.css` plus CSS modules.
- No Tailwind, no UI component library (shadcn, MUI, Chakra, Radix), no animation library, no
  chart library, and no map library except Leaflet (section 4).
- Icons come only from `@carbon/icons-react`, the package for the IBM icon set (section 5.9). No
  other icon library, no icon fonts, no hand-drawn SVG icons.
- Fonts come from the `@fontsource/ibm-plex-sans` (weights 400, 500, 600),
  `@fontsource/ibm-plex-sans-devanagari` (weights 400, 500, 600), and `@fontsource/ibm-plex-mono`
  (weights 400, 500) packages, imported in `app/layout.tsx`. No Google Fonts links. No other fonts.
- No AI package, no database, no auth, no API route, no third-party service other than the
  OpenStreetMap tile server, no environment variable. If data must persist, use localStorage inside try/catch in a client component. The app
  must still work when localStorage throws.
- Hosting is Vercel, deployed from GitHub as a static site. Do not add `vercel.json` unless a
  deploy fails.
- Allowed dependencies: next, react, react-dom, typescript, the @types packages,
  `@carbon/icons-react`, `leaflet`, the three fontsource packages, and `prettier` as a dev
  dependency. Add
  nothing else without a written reason.
- `.gitignore` lists `.next`, `out`, `node_modules`, `.env*`, `*.tsbuildinfo`, and `next-env.d.ts`.
- Formatting: add a `.prettierrc` with exactly this content, and format with `npx prettier --write .` before every commit.

```json
{
  "bracketSpacing": false,
  "printWidth": 100,
  "proseWrap": "always",
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "all",
  "useTabs": false
}
```

Add a `.prettierignore` that lists `.next`, `AGENTS.md`, `node_modules`, `out`, and `package-lock.json`, one per line. Add an `.editorconfig` with exactly this content:

```ini
root = true

[*]
charset = utf-8
end_of_line = lf
indent_size = 2
indent_style = space
insert_final_newline = true
max_line_length = 100
trim_trailing_whitespace = true
```

## 4. Architecture

```
app/
  layout.tsx            fonts, metadata, <html lang="en-US">
  page.tsx              main screen, kept thin, renders SwachhApp
  globals.css           tokens and base rules (section 5)
components/
  DateText.tsx          the only way a date is rendered (section 6.4)
  SwachhApp.tsx         client component that holds language and complaint state
  LanguageToggle.tsx    square toggle buttons for English and Hindi
  ComplaintForm.tsx     ward, category, note, submit
  ComplaintTable.tsx    complaint list with status and the Mark collected button
  HotspotMap.tsx        Leaflet map of the wards, depot, and planned route
  RoutePlanner.tsx      ordered stops table and the two route lengths
                        one component per file, PascalCase
lib/
  data.ts               synthetic wards, depot, and seed complaints
  route.ts              nearest-neighbor planner and length math
  strings.ts            English and Hindi text
  storage.ts            localStorage read and write inside try/catch
  validate.ts           type guards for localStorage data (section 7.4)
types/index.ts          shared types
```

Rules:

- Server components by default. Add `"use client"` only to components that need state or events.
  `page.tsx` stays a server component and renders `SwachhApp`.
- There is no `app/api` folder. The app code makes no request. The only network traffic is the
  map tile images from `tile.openstreetmap.org`, loaded by Leaflet.
- Types in `types/index.ts`: `Language` is `'en' | 'hi'`. `Category` is a union of the 4 category
  names. `Status` is `'open' | 'collected'`. `Ward` has an id, a name for each language, and an
  latitude and longitude. `Complaint` has an id, a ward id, a category, a note, an ISO date, and a
  status. All properties are `readonly`.
- `lib/strings.ts` holds one typed object per language with identical keys. Components read
  strings from it and never contain literal copy.
- Read localStorage only inside `useEffect` after mount, so the first render matches the server
  HTML. Prove the stored value with a type guard. If it is missing or invalid, use the seed
  complaints. Writes go inside try/catch, and a failed write never breaks the page.
- Compute the date of a new complaint inside the submit handler only, never during render.
- `lib/route.ts` holds pure functions with explicit types: a distance in kilometers
  (haversine, straight line), a nearest-neighbor ordering from the depot where ties go to the lower
  ward number, and a route length. No randomness, so the demo always gives the same route.
- The map is a Leaflet map, the one allowed exception to the no-library rule. It is centered near
  23.18 N, 79.95 E at zoom 12 to 14 and uses the OpenStreetMap tiles. The free tile server needs no
  API key. Keep the tile URL in one constant, exactly
  `https://tile.openstreetmap.org/{z}/{x}/{y}.png`, and set the tile layer `maxZoom` to 19.
- Show the attribution on the map: the text "© OpenStreetMap contributors" linking to
  `https://www.openstreetmap.org/copyright`. Use Leaflet's attribution control with the Leaflet
  prefix turned off. Never hide or shrink it. Do not set a no-referrer policy, because the tile
  server blocks requests that carry no Referer header.
- Use the map lightly. Load only the visible tiles, with no prefetching, no offline caching, and no
  tile downloads. The tile policy forbids heavy use, and this is a demo.
- Leaflet needs `window`, so `HotspotMap` is a client component that imports Leaflet inside
  `useEffect`, creates the map once, and calls `map.remove()` on cleanup. Wrap the map in a `<div>`
  with `role="region"` and an `aria-label`, and give the map a fixed height of 360px.
- Create the map with `zoomControl: false`, `zoomAnimation: false`, `fadeAnimation: false`,
  `markerZoomAnimation: false`, `inertia: false`, and `scrollWheelZoom: false`. Add two 44px square
  icon buttons with the Carbon icons `Add` and `Subtract`, each with an `aria-label`, that call
  `zoomIn()` and `zoomOut()`.
- Markers use `L.divIcon` with a `className`, never inline styles, and are created with
  `interactive: false` and `keyboard: false`. A marker is a square that holds the ward number in
  Plex Mono 12px. A ward with 0 open complaints is a 24px square with a white fill. A ward with 1
  or 2 is a 24px square with a --maroon-tint fill. A ward with 3 or more is a 32px square with a
  --maroon fill and white text. The depot is a 32px square with a 2px --maroon border and the
  letter D. No default marker image, no shadow, no popup, and no tooltip.
- The route is an `L.polyline` through the depot and the ordered stops, with a 2px --maroon stroke
  and no dashes. Segments are straight, so they may be diagonal. The length shown is the
  straight-line distance in kilometers.
- Import `leaflet/dist/leaflet.css`. Then, in `app/globals.css`, override every Leaflet rule that
  breaks section 5 (rounded corners, shadows, transitions, colors outside the palette), using
  Leaflet's own class names as selectors. The tiles are the only images in the app.
- If the tiles fail to load, the map area stays blank and the tables and route still work. Show no
  error message for it.
- On wide screens, place the map beside the route table.
- Every complaint field has a visible label. Errors follow section 5.4 and section 8.3. The
  submit button is disabled while the form is invalid.
- Simulated data is labeled on screen as described in section 1.1. Never present it as real.

## 5. Design system

### 5.1 Color (fixed palette, 10 tokens, nothing else)

Brand palette. Maroon is the brand, used everywhere, including text.

| Token | Hex | Use |
| --- | --- | --- |
| --bg | #fff | page background, cards, inputs, text on maroon |
| --maroon | #6d1a2b | primary brand: body text, h1, primary buttons, links, input borders, focus outline, selected state |
| --maroon-hover | #4a0f1c | hover on maroon |
| --maroon-light | #a04458 | secondary: h2 and h3, labels, helper text, secondary chart fills |
| --maroon-tint | #f6e9ec | solid light fill for table header rows, code blocks, secondary button hover |
| --maroon-line | #d9b8c0 | dividers and card borders |

Validation colors. These are not part of the brand palette. They show behavior only.

| Token | Hex | Use |
| --- | --- | --- |
| --red | #da1e28 | error, invalid input, incorrect answer, failed check |
| --green | #198038 | correct answer, valid input, applied correction, success |

Utility:

| Token | Hex | Use |
| --- | --- | --- |
| --disabled-bg | #e8dadd | disabled fill |
| --disabled-ink | #6b565c | disabled text |

Rules:

- White background always. Maroon is the primary brand color for text and actions. Lighter maroon shades are for secondary elements only.
- Red and green appear only when the app reports behavior: an error, a failed or passed check, a correct or incorrect answer, a valid or invalid field, a correction. Never use them for decoration, headings, buttons, links, or hover states.
- A validation state is never color alone. It always carries text, for example "Correct", "Valid", "Error: Enter at least 20 characters.", "Incorrect, the answer is B". Border, text, and icon use the same color, for example a 1px green border, green text, and a green `Checkmark` icon.
- Use only the hex values in the tables, written in lowercase, with the 3-character form where possible (`#fff`). No other colors, no `rgba`, no opacity for color, no `color-mix`, no tints made with transparency.
- Light theme only. No dark mode.
- Red and green text go on white only. On --maroon-tint they fall below 4.5:1 (about 4.2:1), which WAVE reports as a contrast error.
- Use --maroon-line only for decorative dividers and card or table borders, never for the border of an input or a button, because it is only 1.8:1 on white.

### 5.2 Type

- IBM Plex Sans for all interface text and headings, with IBM Plex Sans Devanagari for Hindi text. IBM Plex Mono for numbers, IDs, codes, timestamps, tags, table figures, and status lines.
- Sizes: 12, 14, 16, 20, 28, 40 px only. Weights: 400, 500, 600 only. Body is 16px with a 1.5 line height, in --maroon.
- Headings are Plex Sans 600, left aligned, sentence case. Page title (h1) is 28px in --maroon. Section titles (h2) are 20px in --maroon-light. h3 is 16px in --maroon-light.
- No letter spacing, no uppercase transform, no italics, no text gradients, no text shadows.

### 5.3 Shape

- Every corner you draw is exactly 90 degrees. `border-radius` is 0 on everything: buttons, inputs, cards, images, tags, outlines.
- Banned shapes: circles, pills, ovals, blobs, rounded avatars, round dots, round spinners, round icon buttons, round radio buttons.
- Banned geometry: `rotate`, `skew`, any `transform`, `clip-path`, diagonal lines, triangles, chevrons, and arrows drawn by hand with CSS or SVG. For direction, use an IBM icon such as `ArrowRight` or `ArrowLeft` (section 5.9). Two exceptions: Leaflet places map panes and tiles with `transform`, and the route line on the map is straight and may be diagonal (section 4).
- The glyphs inside IBM icons are exempt from the shape rules above. The boxes around them are not: every button or container holding an icon is square.
- Do not use radio inputs. Use square toggle buttons with `aria-pressed`. Avoid checkboxes for the same reason.
- Borders are 1px solid on every boundary: inputs, buttons, cards, tables, images. Only 1px and 2px widths exist. Focus is a 2px solid maroon outline with no offset.

### 5.4 Components

- Button: min height 44px, padding 0 20px, Plex Sans 500 at 16px, square. The label is a short verb phrase in sentence case, at most 3 words. A button may hold a 16px IBM icon to the left of its label, with an 8px gap. An icon-only button is a 44px by 44px square and must have an `aria-label`.
  - Primary: maroon fill, white text, 1px maroon border.
  - Secondary: white fill, maroon text, 1px maroon border.
  - Hover swaps to the hover token instantly (maroon-hover, or maroon-tint for secondary). Disabled uses --disabled-bg and --disabled-ink with a --maroon-line border. On hover the border stays --maroon, because the validator warns when background and border colors match.
  - Buttons are never red or green.
- Input and textarea: label above, min height 44px, 1px --maroon border, white fill, 12px side padding. Textarea min height 160px. Helper text is 14px --maroon-light below the field.
  - Invalid: 1px red border plus red 14px text that starts with "Error", with a red `ErrorFilled` or `WarningAlt` icon at 16px.
  - Valid, when the app checks a value: 1px green border plus green 14px text that says "Valid", with a green `Checkmark` icon at 16px.
- Card: 1px --maroon-line border, white fill, 24px padding. Never nest cards.
- Table: real `<table>`, 1px --maroon-line borders, --maroon-tint header row, figures in Plex Mono.
- Result states, such as quiz answers or checks: a 1px border, a text label, and an icon in green for correct, red for incorrect.
- Charts, if the problem needs them: hand-built with div or SVG `rect`, solid --maroon and --maroon-light fills, square ends, labels in Plex Mono, no animation.

### 5.5 Layout

- Content is left aligned in a column that spans the full window width, with 24px page padding.
- Spacing scale is 8, 16, 24, 32, 48, 64 px only.
- Separate sections with space or a 1px --maroon-line rule, not with extra boxes.
- Must work at 360px and at 1440px wide.
- Header: the app name as plain text with a 1px bottom line. No logo, no footer, no sidebar, no navigation on a one-screen app, no sticky or fixed bars.

### 5.6 Motion

None. Everything changes instantly. No transitions, animations, keyframes, smooth scroll, hover transforms, skeleton shimmer, spinners, progress animations, typing effects, or confetti. A loading state is static Plex Mono text such as "Generating" plus a disabled button.

### 5.7 Banned visuals

- Any gradient: linear, radial, conic, mesh.
- Shadows: `box-shadow`, `drop-shadow`, `text-shadow`. Also glow, blur, `backdrop-filter`, glassmorphism.
- Blue, purple, orange, or any color outside the palette.
- Emoji of any kind (section 5.9), icons from any set other than IBM, hand-drawn SVG icons, sparkle or magic-wand marks, stock illustrations, hero images, background patterns, blobs, decorative dividers.
- Modals, toasts, tooltips, carousels, tabs, accordions, and badges, unless the problem statement requires one.
- Landing-page filler: a centered hero with subtitle and two buttons, a three-card feature grid with icons, "how it works in 3 steps", testimonials, logo walls, invented statistics, "Powered by AI" labels, lorem ipsum.

### 5.8 Base CSS (paste into app/globals.css, then build on it)

This block was run through the W3C CSS Validator (profile CSS Level 3 + SVG, warnings All) and returned zero errors and zero warnings. It follows the comment and blank line rules in section 7.1 and the Google CSS style guide (section 7.2). Keep that style in every CSS file. Rules that one comment describes are stacked with no blank lines between them.

It uses literal hex values and no custom properties on purpose. The validator rejects `@property` as an error and warns on every `var()`. The `--name` labels in section 5.1 are shorthand for hex values, not CSS variables. Never declare a custom property.

```css
/* Removes rounding, shadows, and motion from every element. */
*, *::before, *::after {
  animation: none;
  border-radius: 0;
  box-shadow: none;
  box-sizing: border-box;
  scroll-behavior: auto;
  text-shadow: none;
  transition: none;
}

/* Sets the page background, base text color, font, size, and body margin. */
html {
  background-color: #fff;
  color: #6d1a2b;
  font-family: 'IBM Plex Sans', 'IBM Plex Sans Devanagari', system-ui, sans-serif;
  font-size: 16px;
  line-height: 1.5;
}
body {
  margin: 0;
}

/* Styles headings: h1 in primary maroon, h2 and h3 in light maroon. */
h1, h2, h3 {
  font-weight: 600;
  line-height: 1.2;
  margin: 0 0 16px;
}
h1 {
  background-color: inherit;
  color: #6d1a2b;
  font-size: 28px;
}
h2 {
  background-color: inherit;
  color: #a04458;
  font-size: 20px;
}
h3 {
  background-color: inherit;
  color: #a04458;
  font-size: 16px;
}

/* Styles links in maroon with an underline and a darker hover. */
a {
  background-color: inherit;
  color: #6d1a2b;
  text-decoration: underline;
}
a:hover {
  background-color: inherit;
  color: #4a0f1c;
}

/* Sets monospace text and the code block fill. */
code, pre, .mono {
  font-family: 'IBM Plex Mono', ui-monospace, monospace;
}
pre {
  background-color: #f6e9ec;
  border: 1px solid #d9b8c0;
  color: #6d1a2b;
  padding: 16px;
}

/* Makes form controls inherit the page font and keep square corners. */
button, input, textarea, select {
  border-radius: 0;
  font: inherit;
}

/* Styles the primary button and its hover and disabled states. */
button {
  align-items: center;
  background-color: #6d1a2b;
  border: 1px solid #6d1a2b;
  color: #fff;
  cursor: pointer;
  display: inline-flex;
  font-weight: 500;
  gap: 8px;
  justify-content: center;
  min-height: 44px;
  padding: 0 20px;
}
button:hover {
  background-color: #4a0f1c;
  border-color: #6d1a2b;
  color: #fff;
}
button:disabled {
  background-color: #e8dadd;
  border-color: #d9b8c0;
  color: #6b565c;
  cursor: not-allowed;
}

/* Styles the secondary button with a white fill and a maroon border. */
button.secondary {
  background-color: #fff;
  color: #6d1a2b;
}
button.secondary:hover {
  background-color: #f6e9ec;
  color: #6d1a2b;
}

/* Makes an icon-only button a 44px square. */
button.icon-only {
  padding: 0;
  width: 44px;
}

/* Lines up an IBM icon with the text beside it. */
.icon-label {
  align-items: center;
  display: inline-flex;
  gap: 8px;
}

/* Styles text fields with a 1px maroon border and a 44px minimum height. */
input, select {
  background-color: #fff;
  border: 1px solid #6d1a2b;
  color: #6d1a2b;
  min-height: 44px;
  padding: 8px 12px;
  width: 100%;
}
textarea {
  background-color: #fff;
  border: 1px solid #6d1a2b;
  color: #6d1a2b;
  min-height: 160px;
  padding: 8px 12px;
  resize: vertical;
  width: 100%;
}

/* Styles helper text and the two validation states. */
.helper {
  background-color: inherit;
  color: #a04458;
  font-size: 14px;
}
.invalid {
  background-color: inherit;
  border: 1px solid #da1e28;
  color: #da1e28;
}
.valid {
  background-color: inherit;
  border: 1px solid #198038;
  color: #198038;
}

/* Draws the keyboard focus outline as a 2px solid maroon square. */
:focus-visible {
  outline: 2px solid #6d1a2b;
  outline-offset: 0;
}
```

### 5.9 Icons (IBM only) and emoji ban

- Emoji are banned everywhere: interface, AI output, code, comments, logs, the README, commit messages, and file names. Emoticons such as ":)" are banned too. So are symbol characters used as icons, such as check marks, crosses, stars, and arrows typed as text. An emoji in this project is treated as a defect.
- Every icon in the app comes from the IBM icon set: https://www.ibm.com/design/language/iconography/ui-icons/library/. Use the `@carbon/icons-react` package, which is the code package for that set. This covers button icons, subheading icons, status icons, and any other small image.
- Install the latest version with `npm install @carbon/icons-react@latest`. The IBM web library always shows the newest icons, so an older installed version can be missing a name you see on the site.
- Use UI icons only. Pictograms and app icons are separate sets, and they are not allowed.
- Import icons by name and never with `import *`: `import {Add, Checkmark} from '@carbon/icons-react';`.
- Never invent an icon name. If a name does not exist, `npx tsc --noEmit` fails, so pick the closest IBM icon from the library. Never fall back to an emoji, a text symbol, or a hand-drawn SVG.
- Sizes are 16, 20, 24, and 32 only. Use 16 inside buttons and beside body text, 20 beside an h3, 24 beside an h2, and 32 only for large empty states.
- Icons inherit the text color. Never set an icon color by itself, except to match a validation state (green or red) that also has text.
- Put an icon next to a subheading with the `icon-label` class: the icon first, an 8px gap, then the heading text.
- An icon beside visible text is decorative and needs no label. An icon that stands alone, such as in an icon-only button, must have an `aria-label`.
- Prefer plain glyphs (`Checkmark`, `Close`, `Add`) over circled or filled ones (`CheckmarkFilled`, `ErrorFilled`) when both exist.
- If imports make the dev server or build slow, add `'@carbon/icons-react'` to `experimental.optimizePackageImports` in `next.config.ts`.

## 6. Writing rules for all text

This covers interface copy, comments, and the README. Commit messages follow section 7.5.

### 6.1 American English only

- Use American English spelling, vocabulary, and formats everywhere: interface copy in English, identifiers, comments, the README, and commit messages. Set `<html lang="en-US">`.
- Spelling: -ize not -ise (organize, summarize), -or not -our (color, behavior, favorite), -er not -re (center, meter), -ense not -ence for defense and license, single l in canceled, labeled, and modeling, "analyze" not "analyse", "program" not "programme", "catalog" not "catalogue", "gray" not "grey".
- Words: "while" not "whilst", "toward" not "towards", "learned" not "learnt", "check" not "cheque", "mom" not "mum", "zip code" not "postcode".
- Large numbers use commas, like 1,000. Use a period as the decimal mark.
- Dates follow section 6.4.

### 6.2 Punctuation, words, and sentence shapes

- Banned punctuation: the em dash and the en dash. Use a comma, a period, a colon, or parentheses. Write ranges as "1 to 5".
- No exclamation marks, no emoji, no semicolons in interface copy, no ellipsis character.
- Sentence case everywhere, including headings and buttons.
- Banned words and phrases: delve, leverage, seamless, seamlessly, robust, elevate, unlock, empower, streamline, cutting-edge, revolutionize, game-changer, supercharge, harness, dive into, navigate (as a metaphor), landscape, tapestry, realm, ecosystem, journey, "in today's fast-paced world", "all-in-one", "say goodbye to", "effortless", "intelligent", "smart", "AI-powered", "magic", "simply", "feel free to", "please note", "welcome to", "oops", "let's", "ready to", "imagine".
- Banned sentence shapes: "not just X, but Y", "X, not Y" contrast framing, "whether you are X or Y", rhythmic lists of exactly three items, rhetorical questions, mirrored paired clauses, an opening line that restates the task, a closing summary paragraph, "I hope this helps".
- Write short declarative sentences with concrete nouns in the present tense. Name things by what they do. Button labels are verbs.
- Good: "Paste your notes, then generate 5 questions." Good: "Could not reach the server. Try again."
- Bad: "Unlock seamless learning with AI-powered quizzes!"
- Error messages say what happened and what to do next. No apologies.

### 6.3 Colons (AP style)

- Capitalize the first word after a colon when it begins a complete sentence. Keep it lowercase when what follows is a phrase, a fragment, a single word, or a list.
- Proper nouns and acronyms stay capitalized either way.
- Complete sentence, capitalized: "Error: Enter at least 20 characters."
- Complete sentence, capitalized: "Result: The answer is B."
- Phrase, lowercase: "Status: ready".
- List, lowercase: "Needs three things: a title, a date, and a name."
- This applies to English interface copy, comments, and the README.

### 6.4 Dates

- Every date shown to a user is wrapped in a `<time>` element with a machine-readable `datetime` attribute and the full American date as its text: `<time datetime="2026-12-26">December 26, 2026</time>`.
- Always spell out the full month. Never abbreviate it ("December 26, 2026", never "Dec 26, 2026"). No ordinal suffixes ("26th"), no numeric forms such as 12/26/2026, and no bare date strings.
- A date with a time uses `datetime="2026-12-26T14:30"` and reads "December 26, 2026, 2:30 PM".
- Build one component, `components/DateText.tsx`, that takes an ISO string and renders the `<time>` element. Every date in the app goes through it.
- Format inside `DateText` with `toLocaleDateString('en-US', {year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC'})`. The UTC time zone prevents off-by-one-day errors.
- Dates in `lib/data.ts` and in saved complaints are ISO strings in their own fields (section 4) and are rendered with `DateText`. Never print a raw date string.
- In Hindi mode, `DateText` formats with `'hi-IN'` and the same options. It still renders the `<time datetime>` element with the full month spelled out.
- Dates written in a README or a comment use the full American form without the `<time>` tag.

### 6.5 Hindi text

- Hindi appears only through `lib/strings.ts`. Write short, plain Devanagari sentences with the same meaning as the English string. No word-for-word copies, and no sentences that mix in English. The app name and IDs such as `SW-0001` stay in Latin script.
- Use Western digits (0 to 9). End sentences with a danda or a period. No em dash, en dash, emoji, exclamation mark, or marketing word.
- Buttons are short verbs. Errors say what happened and what to do next.
- Wrap the Hindi view in an element with `lang="hi"`. The `<html>` element stays `lang="en-US"`.

## 7. Code rules

### 7.1 Comments and blank lines (Microsoft style)

1. Every comment sits on its own line. Inline and trailing comments are strictly prohibited, in every file type. This keeps the code readable and parseable.
2. A comment only describes the code directly below it, up to the next blank line. A function comment covers that whole function. A comment inside a function covers the statements below it until the next blank line. It never covers other files, history, or future plans.
3. A comment and the code it describes form one block. The comment sits directly above its code, with no blank line between them.
4. Blank lines exist only to separate a comment and code block from the rest of the code. A blank line may appear only immediately before a comment line, or immediately after the last line of the code a comment describes. No blank line is allowed anywhere else.
5. Unnecessary blank lines are strictly prohibited in code files, including:
   - Two or more blank lines in a row.
   - A blank line at the start or end of a file, or right after an opening brace or right before a closing brace.
   - A blank line between import lines, between object properties, between array items, between JSX siblings, or between CSS declarations.
   - A blank line between two uncommented statements.
   - A blank line between CSS rules that one comment describes. Stack them directly.
6. Start each comment with an uppercase letter and end it with a period. Put one space after the comment delimiter. Write in present tense, in plain American English, and describe what the code does: "Returns an error message when the notes are empty, otherwise null."
7. Use `//` lines in TypeScript, one line per sentence, stacked for multiple lines. Do not use `/* */` or `/** */` in TypeScript. In CSS, use `/* */` on its own line. In JSX, use `{/* */}` on its own line. In `.env.example`, use `#` on its own line.
8. No commented-out code, no TODO comments, no banner or divider comments, no emoji.
9. Comment every function, component, route handler, and non-obvious step. Do not comment trivial statements.
10. These rules apply to code files. Prose in the README and this file keeps normal paragraph spacing.

Example, for comment style only (this app caps its complaint note at 200 characters):

```ts
// Sets the maximum number of characters accepted in the notes field.
const MAX_NOTES_LENGTH = 4000;

// Returns an error message when the notes are empty or too long, otherwise null.
export function validateNotes(notes: string): string | null {
  if (notes.trim().length === 0) {
    return 'Error: Enter some notes.';
  }

  // Rejects input above the character cap.
  if (notes.length > MAX_NOTES_LENGTH) {
    return `Error: Use ${MAX_NOTES_LENGTH.toLocaleString('en-US')} characters or fewer.`;
  }

  return null;
}
```

### 7.2 Google style guides fill the gaps

- Wherever this file is silent, follow the Google style guide for the specific language you are writing: the Google TypeScript Style Guide for `.ts` and `.tsx`, the Google HTML and CSS Style Guide for markup and styles, and the Google Shell Style Guide for any shell script. This covers naming, formatting, and language-specific habits.
- This file always wins over the Google guides. Where they differ, use the rule in this file. Examples: Google's `/** */` doc comments, Google's blank line between every CSS rule, and Google's advice to omit inferable type annotations (section 7.4 wins).
- Next.js needs default exports in `page.tsx`, `layout.tsx`, and similar special files. Those are the only default exports allowed.
- TypeScript highlights, so you do not guess:
  - Names: UpperCamelCase for components, classes, interfaces, types, and enums. lowerCamelCase for variables, functions, methods, and properties. CONSTANT_CASE for module-level constants and enum values.
  - No leading or trailing underscores, and no `I` prefix on interfaces. Treat acronyms as words, for example `loadHttpUrl`, not `loadHTTPURL`.
  - Use `const` by default, `let` only when a value is reassigned, and never `var`. Use `===` and `!==`.
  - Always end statements with semicolons. Use single quotes for strings, and template strings for interpolation. JSX attributes use double quotes.
  - Use named exports. Use `interface` for object shapes and `T[]` for simple array types.
  - Use 2-space indentation with spaces only, and a 100-column limit. Prettier enforces this with the config in section 3.
- HTML and CSS highlights:
  - Lowercase everything: element names, attributes, selectors, properties, values, and hex colors.
  - Use 2-space indentation and one declaration per line.
  - Use single quotes in CSS strings. Write 3-character hex where possible. Omit units on zero.
  - Sort declarations alphabetically. Do not use `!important`. Do not style by ID.
  - Class names are lowercase words separated by hyphens, for example `icon-label`. In CSS modules, read them as `styles['icon-label']`.

### 7.3 Other code rules

- No line in any file is longer than 100 characters, counting every file type: code, CSS, JSON, config, scripts, README, and commit message bodies. Break long lines the way the Linux kernel style does: split a call after a comma or an operator, and indent the continuation. Break long strings and comments across lines. The only exceptions are `AGENTS.md` and `package-lock.json`.
- Indent with spaces only. A tab character is never allowed, in any file, including Makefiles, shell scripts, and Markdown. Indent is 2 spaces.
- Plain names, small functions, one job per file. Identifiers use American spelling (`color`, `behavior`, `center`).
- No leftover `console.log`, no dead code, no unused dependencies.
- No fake data shown as real. Simulated data is always labeled (section 4).
- README is at most 25 lines: the problem, the solution, the features, how to run it, and a note that all data is simulated. No badges, no environment section.

### 7.4 Typing: use the strongest level the language offers

- Every language gets its strongest typing. If a language has no strong typing, such as Python, use maximum caution and full type hints. If hints are not possible either, add the type as a suffix on the variable name, such as `retries_int` or `name_str`.
- TypeScript is the main language, so it gets the strictest setup. Keep the settings Next.js generates in `tsconfig.json` and add these flags to `compilerOptions`:

```json
{
  "compilerOptions": {
    "allowUnreachableCode": false,
    "noFallthroughCasesInSwitch": true,
    "noImplicitOverride": true,
    "noImplicitReturns": true,
    "noUncheckedIndexedAccess": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "strict": true
  }
}
```

- Annotate explicitly: every function parameter and return type (including arrow functions and React components, which return `React.ReactElement`), every `let`, every empty or object or array literal (`const questions: QuizQuestion[] = [];`), every exported value, and every generic hook (`useState<string>('')`, `useRef<HTMLTextAreaElement | null>(null)`). Event handler parameters get their React event types.
- Only primitive literal constants (`const MAX_NOTES_LENGTH = 4000;`) and contextually typed callback parameters may rely on inference.
- No `any`, whether written or implicit. No `as` casts except `as const`. No non-null assertion `!`. No `@ts-ignore`, `@ts-expect-error`, or `@ts-nocheck`.
- Everything from outside the program is `unknown` until a type guard proves its shape. In this app that is the localStorage data. Write the guards as `value is Type` functions in `lib/validate.ts`. Add no validation library.
- Model data with `interface` and `readonly` properties, `readonly T[]` for arrays, string literal unions for fixed sets instead of plain `string`, and discriminated unions for states, such as a `status` field of `'idle' | 'loading' | 'error' | 'success'`.
- End every `switch` over a union with an exhaustive check that assigns the leftover value to `never`.
- Never read environment variables. This app has none.
- Never add type suffixes to TypeScript names. Suffixes are only for languages that have no other way to carry a type.
- CSS: no custom properties, no `var()`, and no `@property`. The W3C CSS Validator rejects `@property` and warns on `var()`. Colors are literal lowercase hex from section 5.1, and the hex check in section 10 enforces the palette.
- Shell scripts, if any: start with `set -euo pipefail`, use `declare -r` for constants, `declare -i` for integers, and `local` inside functions, and end every variable name with its type, such as `retries_int`, `config_path`, `names_arr`.
- Python or any other language, if ever used: full type hints, a strict type checker (`mypy --strict` for Python), and a type suffix on any name whose type cannot be expressed.

Example, for typing style only (this app has no quiz and no API):

```ts
// Describes one quiz question returned by the API.
export interface QuizQuestion {
  readonly answerIndex: number;
  readonly options: readonly string[];
  readonly question: string;
}

// Returns true when an unknown value has the shape of a QuizQuestion.
export function isQuizQuestion(value: unknown): value is QuizQuestion {
  return (
    typeof value === 'object' &&
    value !== null &&
    'answerIndex' in value &&
    typeof value.answerIndex === 'number' &&
    'options' in value &&
    Array.isArray(value.options) &&
    value.options.every((option: unknown): boolean => typeof option === 'string') &&
    'question' in value &&
    typeof value.question === 'string'
  );
}
```

### 7.5 Git: commits, branches, and pushes

Commits follow Conventional Commits 1.0.0 (conventionalcommits.org). Branches follow Conventional Branch (conventionalbranch.org).

- Format: `type(scope): description`. The scope is optional and is one lowercase noun, such as `quiz` or `api`.
- Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.
- The description is lowercase, in the imperative mood, with no period, and the subject line is at most 72 characters. The AP colon rule in section 6.3 does not apply to commit subjects.
- Mark a breaking change with `!` before the colon, as in `feat(api)!: drop the old route`.
- An optional body follows one blank line after the subject. Its lines are at most 100 characters.
- End every commit message with a blank line and then this trailer, followed by the sign-off line below, in this exact sentence case, with the real model name and version of the agent that wrote the change and that model company's noreply address in place of the placeholders:

```text
Co-authored-by: Model Name and Version <noreply@COMPANY.TLD>
```

- Always commit with `git commit --signoff` (short form `-s`), including when you commit with `-m` or `-F`. It adds a `Signed-off-by: Name <email>` trailer after the `Co-authored-by` trailer, built from my Git identity. This is a sign-off, not a GPG signature, so do not add `-S`.
- Take the identity from `git config user.name` and `git config user.email`. Never invent, change, or override it, and never put yourself in the author or sign-off line. If either value is empty, stop and ask me for it. That is the second place where you stop and ask, after the push to `main`.
- The two trailers are the only lines allowed to use capital letters in a commit message. Never leave the placeholders in, and never use `Co-Authored-By` or any other casing.

Example:

```text
feat(quiz): add the generate quiz route

Co-authored-by: Model Name and Version <noreply@COMPANY.TLD>
Signed-off-by: Your Name <you@example.com>
```

Branches:

- The default branch is `main`, never `master`. Create the repository with `git init -b main`, and if a repository already exists with `master`, rename it with `git branch -m master main` before the first commit. Create the GitHub repository with `main` as its default branch too. Never create, push, or mention a branch named `master`.
- Never commit on `main`. Create a branch for every change and every test, named `type/description`.
- Types: `feat`, `fix`, `chore`, or `ai` for an experiment that the agent starts on its own. The spec also allows `feature`, `bugfix`, `hotfix`, and `release`.
- The description uses only lowercase letters, digits, hyphens, and dots. No uppercase letters, underscores, or spaces. A hyphen or dot never starts the description, ends it, or sits next to another one. Examples: `feat/quiz-route`, `fix/empty-notes-error`, `ai/mock-mode-test`.
- Push the branch freely. Vercel builds each branch as a preview deployment.

Pushing to `main`:

- Never push to `main`, merge into `main`, rebase `main`, or force push anything, unless I have approved that exact push in this chat.
- When a branch is ready, stop and tell me the branch name, the commits on it, and that the three validators pass (section 8.4). Wait for my yes. This and a missing Git identity are the only points where you stop and ask.
- My approval covers one push. For the next push, ask again.

## 8. Validators: zero errors and zero warnings

Target, checked on the live site: the Nu Html Checker, the W3C CSS Validator, and WAVE all report nothing to fix. The rules below come from running the real Next.js output through the validators.

### 8.1 Nu Html Checker (HTML)

Tested: the real Next.js page for this stack returns "No errors or warnings to show". It also lists a few Info messages, "Trailing slash on void elements has no effect", for the `<meta/>` and `<link/>` tags that Next.js writes itself. Info is not an error or a warning, and it cannot be removed, so ignore it.

- Set metadata in `app/layout.tsx` and `app/page.tsx` with `export const metadata`, with a title and a description. Next.js then writes `<title>`, the description, the viewport, and the charset. Keep `<html lang="en-US">`.
- One `<main>`, one `<h1>` per page, and heading levels in order with none skipped.
- Every `<section>` and `<article>` has a heading inside it, or use a `<div>` instead. The checker warns on a section with no heading.
- Every id is unique. Generate ids for labels with `useId`. Every `<label>` uses `htmlFor` and points at a real field.
- Every `<button>` has an explicit `type`. No `<div>` or `<a>` inside a `<button>`, and no block element inside a `<p>`.
- Tables: `<caption>`, `<thead>`, `<th scope="col">`. No `align`, `border`, `width`, or `bgcolor` attributes, and no `<center>` or `<font>`.
- No redundant `role` attributes. `role="button"` on a `<button>` and `role="main"` on `<main>` are warnings. Use `aria-label` only on a button, a link, a form control, a landmark, or an element that has a valid `role`.
- No `style` attributes and no `style` props. All styling lives in `app/globals.css`.
- No `tabIndex` above 0, no empty `href`, and no `target="_blank"` without `rel="noopener noreferrer"`.

### 8.2 W3C CSS Validator (CSS)

Settings: profile CSS Level 3 + SVG, warnings All. Tested on the block in section 5.8 and on a fontsource `@font-face` file: zero errors and zero warnings. These rules are what it took to get there.

- No `@property`, no custom properties, no `var()`. They produce errors and warnings.
- A rule that sets `color` also sets `background-color`, and the reverse. Use `background-color: inherit` when the element sits on whatever is behind it.
- A selector sets each property once. Do not put `color` or `min-height` in a shared group rule and then set it again for one of its selectors in a later rule. Split the rules instead, as the base block does for `input, select` and `textarea`.
- Never give `background-color` and `border-color` the same value in one rule, even on hover or disabled.
- End every font stack with a generic family: `sans-serif` or `monospace`.
- No `!important`, no vendor prefixes such as `-webkit-`, and no property or value that the validator flags. If it flags a construct, remove the construct.
- Import fonts from the subset files, not from the package root: `latin-400.css`, `latin-500.css`, and `latin-600.css` for IBM Plex Sans, `devanagari-400.css`, `devanagari-500.css`, and `devanagari-600.css` for IBM Plex Sans Devanagari, and `latin-400.css` and `latin-500.css` for IBM Plex Mono. If a file name does not exist, list the package files and pick the matching subset file.
- Plain CSS files only: no Tailwind, no CSS-in-JS, no styled-jsx.
- `leaflet/dist/leaflet.css` is third-party and may produce validator warnings. Accept those, list them in the report, and keep all of your own CSS at zero.

### 8.3 WAVE (accessibility)

WAVE cannot reach localhost, so it can only be run on the deployed site (section 8.4). Aim for zero errors, zero contrast errors, and zero alerts.

Contrast, computed (WCAG AA needs 4.5:1 for text and 3:1 for control borders):

| Pair | Ratio |
| --- | --- |
| --maroon on --bg | 11.5 |
| --maroon on --maroon-tint | 9.7 |
| --maroon-light on --bg | 6.1 |
| --maroon-light on --maroon-tint | 5.1 |
| --bg on --maroon (button text) | 11.5 |
| --bg on --maroon-hover (button hover text) | 15.3 |
| --red on --bg | 5.0 |
| --green on --bg | 5.0 |
| --disabled-ink on --disabled-bg | 5.0 |

Any pair that is not in this table is not allowed. In particular, never put red or green text on --maroon-tint.

- Every field has a visible `<label>`. A placeholder never replaces a label.
- Every button and link has visible text or an `aria-label`. No empty button, link, or heading.
- Icons come from Carbon and render with `aria-hidden="true"`. Never add an `aria-label` to an icon that sits next to text.
- Never fake a heading with bold text. Use a real `<h2>` or `<h3>`.
- Do not repeat the same text in a `title` attribute and in the element. Avoid `title` attributes altogether.
- Show an error in text beside the field, tie it with `aria-describedby`, and set `aria-invalid="true"` on the field.
- No text under 12px, no justified text, and no layout tables.

### 8.4 Run all three on the live site

Do this after every deploy, on the production URL. Preview URLs on Vercel can sit behind a Vercel login, and then the validators would check the login page.

- HTML: `https://validator.w3.org/nu/?doc=<LIVE_URL>`. Done when it says "No errors or warnings to show".
- CSS: `https://jigsaw.w3.org/css-validator/validator?uri=<LIVE_URL>&profile=css3svg&usermedium=all&warning=2&lang=en`. Done when it says "No Error Found" and shows no warnings section.
- Accessibility: `https://wave.webaim.org/report#/<LIVE_URL>`. Done when errors, contrast errors, and alerts are all 0.
- These tools only see the first HTML that the server sends. States that appear after a click, such as a saved complaint, an error message, or the Hindi view, are not in it. For each such state, open the page in that state, copy the page source from the browser tools (Elements panel, "Copy outerHTML" on the html element), and paste it into the Nu checker under "text input". Run the WAVE browser extension on that state too.
- Fix what each tool reports, redeploy, and run all three again until all three are clean.

## 9. Deploy

- The site is a static export. `output: 'export'` is set in `next.config.ts`, `app/api` does not
  exist, and no environment variable is set anywhere, including in the Vercel project settings.
- `npm run build` must pass locally before every push and must write the `out` folder.
- Push each branch to GitHub. Vercel builds a preview for it. Production deploys only from `main`,
  and only after I approve the push (section 7.5).
- The GitHub repository is the final submission. Keep `README.md`, `PROMPTS.md`, and the commit
  history clean and on GitHub.
- Before pitching, run the three validators on the production URL (section 8.4) and fix everything
  they report.
- Confirm the live Vercel link works on a phone, in English and in Hindi, and that the map tiles load there.
  With the network off, the tables and route still work and the map area is blank.

### 9.1 Speaker notes (generate last)

After the app works, generate `SPEAKER_NOTES.md` in the repository root. I will read it aloud to the
judges while I demo the app, so write it to be spoken, in the first person singular ("I"), because this is a solo entry. It
is not part of the app and is never shown on any page. Commit it on its own, for example
`docs(pitch): add speaker notes`.

Use exactly these five labels, in this order, each as its own paragraph with a blank line between
paragraphs. Do not join them into a list or into one block, because Prettier would merge adjacent
lines into one paragraph:

```text
Problem: [Who] struggles with [what], because [why].

Solution: I built [name], an app that [one thing it does]. Let me show you.

Demo: [click through it]

How I built it: I gave Antigravity [the main prompt idea]. It broke at [thing], so I [fix].

Next: With more time I'd add [one thing].
```

Fill every bracket from the real project, then delete the brackets:

- Problem: take the who, what, and why from the problem statement in section 1. One sentence.
- Solution: use the real app name from the page title. Describe one thing the app does, in plain
  words, with no marketing words.
- Demo: write 3 to 5 numbered steps. Each step names the real button or field by its exact label on
  screen, and says what the judges will see. Cover the core flow, one error or invalid state, and
  the language toggle. Say once that the data is simulated.
- How I built it: state the real main prompt idea in one sentence. For the part that broke, use
  something that really broke or needed a second prompt during this build. Never invent a bug. If
  nothing broke, write one honest sentence about the hardest part and how it was solved.
- Next: one realistic addition that fits the problem statement, with no promises.

Rules:

- The whole file is at most 150 words, so it takes about a minute to say. Short sentences, plain
  words, one idea per sentence.
- Follow section 6: American English, no em dashes, no emoji, no filler or marketing words, and no
  dates. A colon is followed by a capital letter only when a complete sentence follows.
- No placeholder brackets, no TODO, and no claim that the app does not do. Name only features that
  exist.
- Follow section 7: lines at most 100 characters, spaces only, and Prettier passes.

## 10. Self-check before saying done

Run these. Fix every hit, except matches for `none` inside the reset block in `app/globals.css`, and import aliases or `as const` in the cast check.

```bash
npx prettier --check .
npx tsc --noEmit
npm run build
grep -rnE "gradient|box-shadow|text-shadow|filter:|backdrop|transition|animation|@keyframes|transform|clip-path|rounded" app components lib | grep -v "none"
grep -rnE "border-radius: *[1-9]" app components
grep -rn "—\|–" app components lib README.md
grep -rnP "[\x{1F000}-\x{1FAFF}\x{2190}-\x{21FF}\x{2300}-\x{23FF}\x{2600}-\x{27BF}\x{2B00}-\x{2BFF}\x{FE0F}]" app components lib README.md
grep -rnE "(^|[^A-Za-z0-9])[:;]-?[)(DPp]([^A-Za-z0-9]|$)" app components lib README.md
grep -rnE "lucide|heroicons|fontawesome|font-awesome|material-icons|react-icons|@mui/icons|iconify" package.json app components lib
grep -rnE "from '[^']*icons[^']*'" app components lib | grep -v "@carbon/icons-react"
grep -rnoiE "#[0-9A-F]{3,8}\b" app components | grep -viE "#(fff|6d1a2b|4a0f1c|a04458|f6e9ec|d9b8c0|da1e28|198038|e8dadd|6b565c)$"
grep -rniE "colour|behaviour|centre|organis|favourite|licence|analyse|catalogue|grey|cancelled|labelled|programme|whilst|towards" app components lib README.md
grep -rnE "\b(Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)\b\.? [0-9]" app components lib README.md
grep -rnE "\b[0-9]{1,2}/[0-9]{1,2}/[0-9]{2,4}\b" app components lib
grep -rnP "\S[ \t]+//" app components lib
grep -rnP "\S[ \t]*\{/\*" app components
grep -rnP "^(?![ \t]*/\*).*/\*" app components --include="*.css"
grep -rn "\"" app components --include="*.css"
git ls-files -z --cached --others --exclude-standard | grep -zvE '^(AGENTS\.md|package-lock\.json)$' | xargs -0 grep -nIE '.{101,}'
git ls-files -z --cached --others --exclude-standard | grep -zvE '^(AGENTS\.md|package-lock\.json)$' | xargs -0 grep -nIP '\t'
git branch --show-current | grep -vE '^(feat|feature|fix|bugfix|hotfix|release|chore|ai)/[a-z0-9]+([.-][a-z0-9]+)*$'
git log --format='%s' main..HEAD | grep -vE '^(build|chore|ci|docs|feat|fix|perf|refactor|revert|style|test)(\([a-z0-9-]+\))?!?: [a-z0-9]'
git log --format='%B' main..HEAD | grep -E 'Co-[Aa]uthored-[Bb]y' | grep -v '^Co-authored-by: .* <noreply@.*\..*>$'
for hash in $(git log --format='%h' main..HEAD); do git show -s --format='%B' "$hash" | grep -q '^Signed-off-by: .* <.*@.*>$' || echo "$hash: missing sign-off"; done
test "$(grep -cE '^(Problem|Solution|Demo|How I built it|Next): ' SPEAKER_NOTES.md)" -eq 5 || echo "speaker notes: need exactly 5 labels"
grep -nE '\[[^]]*\]|TODO' SPEAKER_NOTES.md
test "$(wc -w < SPEAKER_NOTES.md)" -le 150 || echo "speaker notes: over 150 words"
test ! -d app/api || echo "backend: app/api must not exist"
ls -A | grep -E '^(\.env.*|vercel\.json)$'
grep -rnE "fetch\(|XMLHttpRequest|WebSocket|sendBeacon|geolocation|process\.env|'use server'" app components lib
grep -rniE "genai|gemini|openai|api[_-]?key|mapbox|maplibre|google ?maps|nominatim|osrm" app components lib package.json
grep -rnE "bindPopup|bindTooltip|L\.popup|iconUrl" app components lib
grep -rnE "https?://" app components lib | grep -vE "tile\.openstreetmap\.org|openstreetmap\.org/copyright"
test "$(grep -c "output: 'export'" next.config.ts)" -eq 1 || echo "next.config.ts: need output export"
test "$(grep -c "" README.md)" -le 25 || echo "README: over 25 lines"
test -s PROMPTS.md || echo "PROMPTS.md is missing"
grep -rnE "var\(|@property|^[ \t]*--[a-z-]+:|!important|-webkit-|-moz-|-ms-" app components --include="*.css"
grep -rnE "style=|role=|title=|tabIndex=|target=\"_blank\"" app components
grep -rnE "\bvar |@ts-(ignore|expect-error|nocheck)|: any\b|<any>|\bas any\b" app components lib
grep -rnE "\bas [A-Za-z{\[]|[A-Za-z0-9_)\]]!(\.|\[|\)|;|,)" app components lib | grep -vE "as const|import "
find app components lib -type f \( -name "*.ts" -o -name "*.tsx" -o -name "*.css" \) -exec awk 'FNR==1 && /^[ \t]*$/ {print FILENAME ":" FNR ": blank first line"} prev ~ /^[ \t]*$/ && FNR>1 && (/^[ \t]*$/ || /^[ \t]*[})\]]/) {print FILENAME ":" FNR ": double blank or blank before closer"} prev ~ /[{(\[][ \t]*$/ && /^[ \t]*$/ {print FILENAME ":" FNR ": blank after opener"} {prev=$0}' {} \;
```

Then confirm each item:

- [ ] Every corner is square and every border is 1px or 2px solid.
- [ ] Only the 10 palette colors appear, on a white background, with maroon as the brand.
- [ ] Red and green appear only for validation, error, correct, and incorrect states, always with text.
- [ ] Only IBM Plex Sans, IBM Plex Sans Devanagari, and IBM Plex Mono are used.
- [ ] No animation, gradient, or shadow exists.
- [ ] No emoji, emoticon, or text-symbol icon exists anywhere, including comments and the README.
- [ ] Every icon comes from `@carbon/icons-react`, and every icon-only control has an `aria-label`.
- [ ] No banned word or punctuation appears in any text, and all spelling is American English.
- [ ] The first word after a colon is capitalized only when a complete sentence follows.
- [ ] Every date renders through `DateText` as `<time datetime="...">` with the full month spelled out.
- [ ] No inline or trailing comment exists. Every comment is on its own line and describes only the code below it.
- [ ] Blank lines appear only before a comment or after the code that a comment describes.
- [ ] Every function has explicit parameter and return types, outside data is `unknown` until a type guard proves it, and there is no `any`, cast, or `!`.
- [ ] Code follows the Google style guide for its language wherever this file is silent, and Prettier passes.
- [ ] The Nu Html Checker, the W3C CSS Validator (CSS Level 3 + SVG, warnings All), and WAVE all report nothing to fix on the live production URL (section 8.4).
- [ ] No custom property, `var()`, or `@property` exists, and every rule that sets `color` also sets `background-color`.
- [ ] Every text and background pair is in the contrast table in section 8.3.
- [ ] No line is longer than 100 characters, no tab exists, and indentation is 2 spaces.
- [ ] Every commit follows Conventional Commits, ends with the `Co-authored-by` and `Signed-off-by`
  trailers, and sits on a Conventional Branch name. Nothing was pushed to `main` without my approval.
- [ ] `SPEAKER_NOTES.md` exists, has the five labels in order, uses only real buttons and a real
  build story, and has no brackets left.
- [ ] No backend, AI call, environment variable, or app-made network request exists (section 1.3). The tables and route work with the network off, and only the map tiles need it.
- [ ] The map shows the OpenStreetMap attribution, needs no API key, and has no default Leaflet zoom control, popup, tooltip, marker image, or animation.
- [ ] English and Hindi both work, and every visible string comes from `lib/strings.ts`.
- [ ] `README.md` and `PROMPTS.md` exist and match section 1.2.
- [ ] The core flow works from a fresh page load.
- [ ] The live page matches section 1.4 in English and in Hindi, on a laptop and at 360px wide.
