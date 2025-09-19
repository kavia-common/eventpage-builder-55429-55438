# EventPage Builder — Frontend Webapp

Modern, lightweight React single‑page app styled with Tailwind CSS (Ocean Professional theme) for:
- Creating branded event pages
- Collecting RSVPs
- Viewing/exporting attendee lists (CSV)

## Tech
- React 18 (Create React App)
- Tailwind CSS 3
- React Router v6
- Minimal utility components

## Available Scripts
- `npm start` — start dev server
- `npm test` — run tests
- `npm run build` — production build

## Config
Edit `src/config.js` to integrate backend later. Use env vars:
- REACT_APP_API_BASE_URL
- REACT_APP_DOCS_URL

## Styling
Ocean Professional theme:
- Primary: #2563EB, Secondary/Success: #F59E0B, Error: #EF4444
- Gradient: from-blue-500/10 to-gray-50
- Background: #f9fafb, Surface: #ffffff, Text: #111827
Design: modern, minimalist, rounded, subtle shadows, smooth transitions.

## Features
- Responsive navbar
- Homepage hero section
- Event creation form/view
- RSVP submission form/view
- Admin dashboard with CSV export

All data is stored in local state for now.
