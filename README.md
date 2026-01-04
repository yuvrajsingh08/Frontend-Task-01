# Product Management Dashboard

This is a simple product management dashboard built using React and Tailwind CSS.  
All data is handled in memory, and no backend or external APIs are used.

The application focuses on clean UI, responsiveness, and common real-world features like search, pagination, and view toggling.

---

## Features

### Product Listing
- Displays products in two formats:
  - List view (table)
  - Grid view (cards)
- Toggle between views using a button

### Search
- Search products by name
- Search works in real time
- Debounce of 500ms is applied to improve performance


### Pagination
- Products are paginated
- Navigation using previous and next buttons
- Pagination updates automatically when searching

### UI & UX
- Fully responsive (mobile and desktop)
- Uses icons for better usability
- Clean, minimal dashboard-style layout

---

## Tech Stack

- React (functional components & hooks)
- Tailwind CSS
- lucide-react (icons)

---

## How It Works

- All product data is stored in React state
- Filtering and pagination are derived from state (no unnecessary effects)
- Search input is debounced to avoid frequent recalculations
- No backend, database, or API calls are involved



---
