[README-DEPLOY.txt](https://github.com/user-attachments/files/36871821/README-DEPLOY.txt)
CIN & LLPIN CHECKER — DEPLOYMENT PACKAGE

CONTENTS
- index.html: application code and UI (map data is loaded only when the map/statistics panel is opened)
- data/india-states.geojson: exact original 36-feature map geometry extracted from the source HTML
- data/india-states.meta.json: exact original map source/licence metadata

IMPORTANT
Keep the data folder beside index.html. Do not upload index.html alone.
The browser loads data/india-states.geojson and data/india-states.meta.json on demand using a relative URL, so it works at a Vercel root domain and under a GitHub Pages project subpath.

VERCEL
1. Put index.html and the data/ folder at the project root (same directory level).
2. Import the GitHub repository into Vercel.
3. For this static HTML project, select the Other framework preset and leave the build command empty.
4. Deploy from the directory containing index.html.

GITHUB
Commit and push index.html plus the entire data/ folder. If also using GitHub Pages, publish the same project root.

LOCAL PREVIEW
Because the map is fetched as a separate file, do not test by double-clicking index.html (file://). Use a local static server or the deployed URL.

PRESERVATION CHECK
The GeoJSON is extracted without simplifying coordinates or dropping features. The metadata JSON is copied unchanged.
