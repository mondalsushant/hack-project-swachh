# Project Swachh

Citizens and sanitation staff in Jabalpur lack a shared view of local waste spots and pickup order.
Project Swachh is a single-page web app that lets citizens report waste spots, track collection
status, and view a nearest-neighbor truck route.

## Features

- Report a waste spot by ward, category, and a short note stored in localStorage.
- Track complaints in a table and mark open spots as collected.
- View 12 simulated Jabalpur wards, a depot, and the planned 5-stop route on a Leaflet map.
- Compare the straight-line planned route distance against ward-number order.
- Switch the interface, ward names, and dates between English and Hindi.
- Read live counts and charts, filter complaints, and view a projected improvement scenario.
- Browse a landing section, a footer, and About, Contact, Privacy, and Terms pages.

## Run locally

```bash
npm install
npm run dev
```

All ward coordinates, complaints, and route distances are simulated data for demonstration. Nothing
is sent to any municipal authority.
