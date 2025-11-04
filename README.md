# Dynamic Data Table Manager (Next.js + Redux + MUI)

## Features implemented
- Table view with default columns: Name, Email, Age, Role
- Sorting on column headers (ASC/DESC toggle)
- Global search (searches visible columns)
- Client-side pagination (10 rows per page)
- Manage Columns modal: add new fields, show/hide columns
- Column visibility persisted to `localStorage`
- Import CSV (PapaParse) and Export CSV (only visible columns)
- Basic theme toggle, responsive MUI layout
- Row delete action (with instant delete)

## How to run
1. Unzip the project.
2. `npm install`
3. `npm run dev`
4. Open `http://localhost:3000`

## Notes & next steps / bonus ideas
- Add inline editing with validation and Save All / Cancel All
- Row edit confirmation modal
- Column reorder using `react-beautiful-dnd` or `@dnd-kit`
- Improve CSV import validation and show a preview with errors
- Add Redux Persist or server-side storage for multi-user sync

