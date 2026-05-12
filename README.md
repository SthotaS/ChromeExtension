# Personal Focus Chrome Extension

A Chrome extension that replaces the new tab with a personalized focus dashboard and includes a distraction-blocking mode.

## Project Status: Phase 0 Setup Complete ✓

### Phase 0 Deliverables Completed:
- [x] P0.1: Project structure initialized with Vite + React + TypeScript
- [x] P0.2: Manifest V3 configuration created
- [x] P0.3: Base storage utility module (`src/storage/storage.ts`)
- [x] P0.4: IndexedDB utility for wallpaper storage (`src/storage/wallpaperDb.ts`)
- [x] P0.5: Utility modules created:
  - `src/utils/date.ts` - Date handling and formatting
  - `src/utils/domains.ts` - Domain normalization and validation
  - `src/utils/motivation.ts` - Motivational messages list
  - `src/utils/blockingRules.ts` - Manifest V3 blocking rules

---

## Getting Started

### Prerequisites
- Node.js 16+ and npm
- Chrome browser (Manifest V3 support)

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Build the extension:**
   ```bash
   npm run build
   ```

3. **Load in Chrome:**
   - Open `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked"
   - Select the `dist/` folder

### Development

Build in watch mode for Chrome extension development:
```bash
npm run dev
```

Then load the `dist/` folder in `chrome://extensions` using **Load unpacked**.

If you want the regular Vite browser dev server for UI-only work:
```bash
npm run dev:web
```

Important: do not load the project root folder as an unpacked extension. Chrome must load `dist/` because the source folder contains TypeScript/TSX files that are compiled during build.

---

## Project Structure

```
personal-focus-chrome-extension/
├── manifest.json                 # Chrome extension manifest (Manifest V3)
├── package.json                  # Dependencies and build scripts
├── vite.config.ts               # Vite build configuration
├── tsconfig.json                # TypeScript configuration
├── .prettierrc                  # Code formatting config
│
├── src/
│   ├── storage/
│   │   ├── storage.ts           # Chrome storage API wrapper (local)
│   │   └── wallpaperDb.ts       # IndexedDB utilities for wallpapers
│   │
│   ├── utils/
│   │   ├── date.ts              # Date/time utilities
│   │   ├── domains.ts           # Domain normalization and validation
│   │   ├── motivation.ts        # Motivational messages
│   │   └── blockingRules.ts     # Manifest V3 blocking rule generation
│   │
│   ├── newtab/
│   │   ├── index.html           # New tab HTML
│   │   ├── App.tsx              # Root React component
│   │   ├── main.tsx             # React entry point
│   │   ├── components/          # Phase 1 components (coming soon)
│   │   └── styles/
│   │       └── global.css       # Global styles
│   │
│   ├── blocked/
│   │   ├── index.html           # Blocked page HTML
│   │   ├── BlockedPage.tsx      # Blocked page component
│   │   ├── main.tsx             # React entry point
│   │   └── styles/
│   │       └── blocked.css      # Blocked page styles
│   │
│   └── background/
│       └── serviceWorker.ts     # Chrome service worker (MV3)
│
├── public/
│   └── icons/                   # Extension icons (add PNG files)
│
└── dist/                        # Build output (generated)
```

---

## Data Model

### Chrome Storage (chrome.storage.local)

**Settings:**
```json
{
  "userName": "string",
  "focusModeEnabled": boolean,
  "blockedDomains": ["string"],
  "wallpaperMeta": {
    "storageType": "indexeddb" | "none",
    "updatedAt": "ISO 8601 date"
  }
}
```

**Daily Focus:**
```json
{
  "focusText": "string",
  "focusDate": "YYYY-MM-DD"
}
```

**Tasks:**
```json
[
  {
    "id": "string",
    "text": "string",
    "completed": boolean,
    "createdAt": "ISO 8601 date"
  }
]
```

### IndexedDB (Wallpapers)
- **Database:** PersonalFocusExtension
- **Store:** wallpapers
- **Key:** "currentWallpaper"
- **Value:** Blob (JPEG, PNG, WEBP)

---

## Available Scripts

### Development
```bash
npm run dev         # Start dev server with hot reload
```

### Build
```bash
npm run build       # Build for production
npm run type-check  # Check TypeScript without emitting
```

### Preview
```bash
npm run preview     # Preview built extension locally
```

---

## Phase Overview

- **Phase 1:** New Tab Dashboard + Settings (name, wallpaper)
- **Phase 2:** Task List (add, complete, delete)
- **Phase 3:** Focus Mode + Site Blocking
- **Phase 4:** Polish, Accessibility, Hardening

See `tasks.md` for detailed atomic tasks with dependencies.

---

## Manifest V3 Permissions

Currently requested:
- `storage` - Access to chrome.storage.local
- `declarativeNetRequest` - For site blocking
- `declarativeNetRequestWithHostAccess` - With host permissions for blocking

Additional permissions will be added as needed for specific features.

---

## Notes for Development

1. **Storage:** Use `src/storage/storage.ts` for all settings/task access
2. **Wallpapers:** Use `src/storage/wallpaperDb.ts` for image storage
3. **Utilities:** Leverage pre-built utilities in `src/utils/`
4. **Styling:** Use CSS or add a CSS-in-JS library as needed
5. **Type Safety:** Keep TypeScript strict mode enabled

---

## Testing

After Phase 0 setup is complete, manual testing starts in Phase 1:
- Open a new tab → should show dashboard (Phase 1)
- Verify settings persist across browser restart
- Check Focus Mode blocking (Phase 3)
- Accessibility and validation checks (Phase 4)

See `tasks.md` for QA test scenarios.

---

## Questions / TODOs for Development

- [ ] Add extension icons (16x16, 48x48, 128x128) to `public/icons/`
- [ ] Decide on final dashboard layout (finalize in Phase 1)
- [ ] Choose motivational message rotation strategy (per load vs. per day)
- [ ] Plan analytics/telemetry approach (if desired beyond MVP)

---

## License

Personal Focus © 2026. All rights reserved.
