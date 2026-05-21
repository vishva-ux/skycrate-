# ☁️ SkyCrate

A self-hosted cloud storage and collaboration platform — inspired by Nextcloud.
Built with React + Vite.

## Features

- 📁 File & folder browsing (grid and list view)
- ☁️ Storage usage meter
- 📊 Stats dashboard
- 🔗 File sharing indicators
- 📋 Recent activity feed
- 🔔 Toast notifications
- 🌐 Workspace apps (Calendar, Talk, Notes stubs)

## Quick Start

### Prerequisites
- [Node.js](https://nodejs.org) v18 or higher

### Run locally

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Then open **http://localhost:5173** in your browser.

### Build for production

```bash
npm run build
npm run preview
```

### Deploy to Vercel (free)

```bash
npm install -g vercel
vercel deploy
```

Or drag the `dist/` folder to [netlify.com/drop](https://netlify.com/drop)

## Project Structure

```
skycrate/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx          # React entry point
    ├── App.jsx           # Root component
    ├── index.css         # Global styles & CSS variables
    ├── data.js           # App data & constants
    ├── useToast.js       # Toast notification hook
    └── components/
        ├── Sidebar.jsx
        ├── Topbar.jsx
        ├── StatsRow.jsx
        ├── FileGrid.jsx
        ├── FileList.jsx
        ├── ActivityFeed.jsx
        └── Toast.jsx
```

## License
MIT
