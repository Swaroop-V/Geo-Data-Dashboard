Geo-Spatial Data Dashboard

A high-performance React dashboard that visualizes 5,000 data points using a synchronized Data Table and Interactive Map. Built as part of a technical assessment.

🚀 Features

Large Dataset Handling: Efficiently fetches, renders, and manages 5,000 rows of mock data.

Performance Optimized Map: Renders 5,000 points without lag using HTML5 Canvas rendering.

Virtualised Data Table: Uses DOM virtualization to scroll through large datasets smoothly.

Bi-Directional Sync:

Click Row: Map camera flies to the specific location.

Click Marker: Table auto-paginates to the correct page, scrolls to the row, and highlights it.

Advanced Filtering: Client-side sorting and global search via the Toolbar.

🛠️ Tech Stack

Framework: React (Create React App)

UI Library: Material UI (MUI) + MUI X Data Grid

Mapping: React-Leaflet (Leaflet.js)

Data: Faker.js (Mock data generation)

⚙️ Setup & Run

Install dependencies:

code
Bash
download
content_copy
expand_less
npm install

Start the development server:

code
Bash
download
content_copy
expand_less
npm start

Open in browser:
Navigate to http://localhost:3000

🧠 Architectural Decisions & Trade-offs
1. Handling 5,000 Map Markers (Performance)

Challenge: Rendering 5,000 standard Leaflet Marker components creates 5,000 individual DOM nodes (<img> tags). This causes significant browser lag and memory spikes.
Solution:

Switched to CircleMarker combined with preferCanvas={true}.

This forces Leaflet to render all points on a single HTML5 Canvas layer rather than creating DOM elements.

Result: The map remains 60fps smooth even with all data loaded.

2. Data Table Strategy (Virtualization vs. Pagination)

Challenge: Standard HTML tables crash with 5,000 rows.
Solution:

Used MUI DataGrid for its built-in DOM virtualization (only rendering rows currently in the viewport).

Constraint: The free (MIT) version of MUI DataGrid caps the pageSize at 100 rows.

Workaround: Implemented a "Smart Auto-Pager". When a user clicks a map marker that resides on Page 45:

The app calculates the page index programmatically.

The table automatically switches to that page.

The specific row is scrolled into view and highlighted.

3. State Management

Decision: Local State (Lifting State Up) instead of Redux/Context.
Reasoning:

The application state is relatively shallow (shared only between App, MapView, and DataTableView).

Introduced a single source of truth selectedId in App.js.

Redux would have introduced unnecessary boilerplate for this specific scope.

4. Search & Filtering

Decision: Client-side filtering.
Reasoning:

Since all 5,000 rows are loaded into memory for the map visualization, it is more efficient to filter immediately on the client rather than making repeated API calls.

Utilized GridToolbar for out-of-the-box Quick Search functionality.

📂 Project Structure
code
Text
download
content_copy
expand_less
src/
├── components/
│   ├── DataTableView.js  # Virtualized table with auto-pagination logic
│   └── MapView.js        # Leaflet map with Canvas rendering optimization
├── hooks/
│   └── useMockData.js    # Simulates async API fetch
├── utils/
│   └── generateData.js   # Generates 5,000 rows of geo-data
├── App.js                # Main layout and state container
└── index.js              # Entry point
🔮 Future Improvements

If this were a production application scaling to 50,000+ points:

Server-Side Clustering: Use Supercluster on the backend to serve map tiles instead of raw points.

Server-Side Pagination: Move sorting/filtering logic to the backend API.

Map Clustering: Use react-leaflet-cluster to group nearby points visually.