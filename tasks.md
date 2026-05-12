# Personal Focus Chrome Extension — Tasks

## Overview
This document breaks down the PRD into atomic, phase-based tasks with clear dependencies. Tasks are designed to be tracked and completed in order within each phase.

---

## Phase 0: Project Setup (Foundation)
*Must complete before any development tasks*

Verification: `npm run type-check` and `npm run build` passed on 2026-04-19.

- [x] **P0.1** Initialize project structure with Vite + React + TypeScript
  - Dependencies: None
  - Creates: manifest.json, vite.config.ts, tsconfig.json, basic folder structure

- [x] **P0.2** Set up Manifest V3 configuration
  - Dependencies: P0.1
  - Configure permissions: storage, declarativeNetRequest, declarativeNetRequestWithHostAccess

- [x] **P0.3** Create base storage utility module
  - Dependencies: P0.1
  - Creates: `src/storage/storage.ts` with localStorage/chrome.storage wrapper

- [x] **P0.4** Set up IndexedDB utility for wallpaper storage
  - Dependencies: P0.3
  - Creates: `src/storage/wallpaperDb.ts` with IndexedDB access functions

- [x] **P0.5** Create utility modules (date, domains, motivation, blocking rules)
  - Dependencies: P0.1
  - Creates: `src/utils/date.ts`, `src/utils/domains.ts`, `src/utils/motivation.ts`, `src/utils/blockingRules.ts`

---

## Phase 1: Foundation + New Tab Dashboard

Verification: implementation tasks below passed `npm run type-check` and `npm run build` on 2026-04-19.

### 1.1 — New Tab Page Structure & UI Foundation
*Core dashboard layout and component structure*

- [x] **P1.1.1** Build App shell for new tab page (React component)
  - Dependencies: P0.1
  - Creates: `src/newtab/App.tsx`, `src/newtab/index.html`, `src/newtab/main.tsx`

- [x] **P1.1.2** Implement Wallpaper background component with fallback
  - Dependencies: P0.4, P1.1.1
  - Creates: `src/newtab/components/Wallpaper.tsx`
  - Fetches wallpaper from IndexedDB or shows default gradient

- [x] **P1.1.3** Implement overlay layer for text readability
  - Dependencies: P1.1.2
  - Adds semi-transparent overlay over wallpaper

- [x] **P1.1.4** Build responsive layout grid for dashboard
  - Dependencies: P1.1.1
  - Creates CSS grid structure with top, center, lower areas
  - Ensures mobile/tablet/desktop compatibility

### 1.2 — Greeting & Clock Components
*Time-based personalization*

- [x] **P1.2.1** Implement Live Clock component
  - Dependencies: P1.1.1, P0.5 (date utils)
  - Updates every second
  - Displays HH:MM or 12-hour format with AM/PM

- [x] **P1.2.2** Implement Greeting component with name support
  - Dependencies: P1.2.1, P0.3
  - Reads userName from chrome.storage.local
  - Changes message based on time of day (morning/afternoon/evening)

- [x] **P1.2.3** Create motivational messages list
  - Dependencies: P0.5
  - Populates `src/utils/motivation.ts` with message list
  - Includes 8-12 motivational messages

### 1.3 — Motivational Message Display
*Daily inspiration*

- [x] **P1.3.1** Implement Motivation component (display only)
  - Dependencies: P1.2.3, P0.3
  - Reads/selects message from motivation utils
  - Displays one message on dashboard

### 1.4 — Daily Focus: Prompt & Persistence
*Core daily focus feature with date-based reset*

- [x] **P1.4.1** Create daily focus data model & storage schema
  - Dependencies: P0.3, P0.5 (date utils)
  - Schema: { focusText, focusDate }
  - Write helper functions: get, set, clear, isExpired

- [x] **P1.4.2** Implement Daily Focus Reset Logic
  - Dependencies: P1.4.1
  - Creates `src/utils/focusReset.ts`
  - Compares today's date with stored focusDate
  - Clears focus if date is different

- [x] **P1.4.3** Build Daily Focus Prompt component
  - Dependencies: P1.4.1, P1.4.2
  - Creates: `src/newtab/components/DailyFocus.tsx`
  - Shows input when no focus exists for today
  - Stores input on Enter key

- [x] **P1.4.4** Build Daily Focus Display component
  - Dependencies: P1.4.1, P1.4.3
  - Shows saved focus text prominently
  - Includes button to edit or clear focus
  - Shows reset is logic working (shows prompt next day)

- [x] **P1.4.5** Integrate focus components into dashboard
  - Dependencies: P1.1.1, P1.4.3, P1.4.4
  - Position in center area of dashboard
  - Ensure prompt shows on first load of new day

### 1.5 — Settings Infrastructure
*Entry point and modal/panel structure*

- [x] **P1.5.1** Create settings state management
  - Dependencies: P0.3
  - Define settings schema in storage
  - Create getters/setters for: userName, wallpaperMeta, blockedDomains, focusModeEnabled

- [x] **P1.5.2** Build Settings Modal/Panel container
  - Dependencies: P1.1.1, P1.5.1
  - Creates: `src/newtab/components/SettingsPanel.tsx`
  - Toggles visibility via state
  - Provides close/save mechanisms

- [x] **P1.5.3** Add Settings launcher icon to dashboard
  - Dependencies: P1.1.1, P1.5.2
  - Positioned in top-right or top-left corner
  - Opens settings panel on click

### 1.6 — Settings: Name Personalization
*User profile in settings*

- [x] **P1.6.1** Build Name input component
  - Dependencies: P1.5.2, P1.5.1
  - Creates: `src/newtab/components/SettingsPanel.tsx` (Name section)
  - Reads/saves userName to chrome.storage.local
  - Updates greeting immediately

- [ ] **P1.6.2** Test name persistence
  - Dependencies: P1.6.1
  - Verify name saves and persists after browser restart

### 1.7 — Settings: Wallpaper Management
*User wallpaper upload and reset*

- [x] **P1.7.1** Build Wallpaper upload control
  - Dependencies: P1.5.2, P0.4, P1.1.2
  - Creates: `src/newtab/components/WallpaperUpload.tsx`
  - File input validates: jpg, png, webp, jpeg
  - Reads file as blob, stores in IndexedDB
  - Shows success/error message

- [x] **P1.7.2** Build Wallpaper reset/remove button
  - Dependencies: P1.7.1
  - Clears wallpaper from IndexedDB
  - Dashboard falls back to default background

- [x] **P1.7.3** Implement wallpaper preview in settings
  - Dependencies: P1.7.1, P1.7.2
  - Shows thumbnail of current wallpaper (optional, nice-to-have)

### 1.8 — Integration & Testing
*Assemble Phase 1 components*

- [x] **P1.8.1** Integrate all Phase 1 components into App
  - Dependencies: P1.2.2, P1.3.1, P1.4.5, P1.5.3, P1.6.2, P1.7.2
  - Verify layout is clean and responsive
  - Ensure no layout shifts on component updates

- [ ] **P1.8.2** Manual testing: New tab loads correctly
  - Dependencies: P1.8.1
  - Open new tab, verify dashboard appears
  - Check: wallpaper, clock, greeting, focus prompt, settings icon visible

- [ ] **P1.8.3** Manual testing: Name and wallpaper persistent across restart
  - Dependencies: P1.8.2
  - Set name in settings, close browser, reopen
  - Set wallpaper, close browser, reopen
  - Verify both persist

- [ ] **P1.8.4** Manual testing: Daily focus resets by date
  - Dependencies: P1.8.2
  - Set focus day 1, verify it appears all day
  - Simulate date change, verify prompt returns day 2

---

## Phase 2: Task List

Verification: implementation tasks below passed `npm run type-check` and `npm run build` on 2026-04-19.

### 2.1 — Task Data Model & Storage
*Lightweight task persistence*

- [x] **P2.1.1** Design and implement task data model
  - Dependencies: P0.3
  - Schema: { id, text, completed, createdAt }
  - Write storage functions: add, update, delete, list, clear

- [x] **P2.1.2** Create task ID generation utility
  - Dependencies: P0.1
  - Simple utility for generating unique task IDs (uuid or timestamp-based)

### 2.2 — Task List Components
*UI for task capture and management*

- [x] **P2.2.1** Build Task List container component
  - Dependencies: P2.1.1, P1.1.1
  - Creates: `src/newtab/components/TaskList.tsx`
  - Displays list of tasks
  - Empty state: "Add your first task"

- [x] **P2.2.2** Build Task Item component
  - Dependencies: P2.2.1
  - Shows task text
  - Checkbox/button to mark complete/incomplete
  - Delete button with confirmation (optional)
  - Visual styling for completed tasks (strikethrough, opacity)

- [x] **P2.2.3** Build Task Input component
  - Dependencies: P2.2.1, P2.1.2
  - Text input for new task
  - Submit on Enter key
  - Clear input after submit
  - Prevent empty submissions

### 2.3 — Task Actions & State Management
*Task workflow logic*

- [x] **P2.3.1** Implement add task functionality
  - Dependencies: P2.2.3, P2.1.1
  - Capture input, generate ID, save to storage
  - Refresh task list display

- [x] **P2.3.2** Implement toggle task completion
  - Dependencies: P2.2.2, P2.1.1
  - Update task.completed state
  - Save to storage
  - Update UI immediately

- [x] **P2.3.3** Implement delete task functionality
  - Dependencies: P2.2.2, P2.1.1
  - Remove task from storage
  - Update UI immediately
  - Optional: confirmation dialog for safety

### 2.4 — Task List Integration & Testing
*Assemble Phase 2 components*

- [x] **P2.4.1** Integrate TaskList into dashboard
  - Dependencies: P2.2.1, P1.8.1
  - Position in lower or sidebar area
  - Ensure layout remains responsive and clean

- [ ] **P2.4.2** Manual testing: Add tasks
  - Dependencies: P2.4.1
  - Add multiple tasks via input
  - Verify text input and persistence

- [ ] **P2.4.3** Manual testing: Complete/incomplete task
  - Dependencies: P2.4.1
  - Mark task done, verify visual state changes
  - Mark task undone, verify state returns

- [ ] **P2.4.4** Manual testing: Delete task
  - Dependencies: P2.4.1
  - Delete a task, verify it's removed
  - Verify task list stays consistent

- [ ] **P2.4.5** Manual testing: Task persistence across restart
  - Dependencies: P2.4.1
  - Add tasks, close browser, reopen
  - Verify all tasks and their states persist

---

## Phase 3: Focus Mode & Site Blocking

Verification: implementation tasks below passed `npm run type-check` and `npm run build` on 2026-04-19.

### 3.1 — Focus Mode Toggle Component
*Enable/disable blocking*

- [x] **P3.1.1** Build Focus Mode Toggle component
  - Dependencies: P0.3, P1.5.1
  - Creates: `src/newtab/components/FocusModeToggle.tsx`
  - Reads focusModeEnabled from chrome.storage.local
  - Toggle button with clear ON/OFF label
  - Updates state immediately on click

- [x] **P3.1.2** Integrate FocusModeToggle into dashboard
  - Dependencies: P3.1.1, P2.4.1
  - Position in visible, accessible location (lower area or sidebar)
  - Ensure toggle is obvious and easy to find

### 3.2 — BlockedPage HTML & Components
*Distraction-blocking redirect page*

- [x] **P3.2.1** Create blocked.html page structure
  - Dependencies: P0.1
  - Creates: `src/blocked/blocked.html`
  - Layout: header, focus display, message, back button
  - Minimal styling (no complexity)

- [x] **P3.2.2** Build BlockedPage React component
  - Dependencies: P0.1, P3.2.1
  - Creates: `src/blocked/BlockedPage.tsx`, `src/blocked/main.tsx`
  - Reads current daily focus from storage
  - Displays focus text prominently
  - Shows motivational message
  - "Back to work" button

- [x] **P3.2.3** Implement fallback message for blocked page
  - Dependencies: P3.2.2
  - If no focus set today, show: "Remember what matters most today."
  - Ensure page is always useful even if focus is missing

- [x] **P3.2.4** Style blocked page for calmness and readability
  - Dependencies: P3.2.2
  - Clean, centered layout
  - Large readable text
  - Professional but warm tone

### 3.3 — Default Block List
*Predefined distracting sites*

- [x] **P3.3.1** Define default blocked domains list
  - Dependencies: P0.5 (domains utils)
  - Create constant with: instagram.com, youtube.com, linkedin.com, x.com, twitter.com, facebook.com, reddit.com, etc.
  - Include common www and m subdomains

### 3.4 — Blocking Rules & Redirects
*Manifest V3 blocking implementation*

- [x] **P3.4.1** Design declarativeNetRequest rules structure
  - Dependencies: P0.5 (blockingRules utils), P3.3.1
  - Creates `src/utils/blockingRules.ts`
  - Function to generate MV3-compatible rules from blockedDomains list
  - Rules redirect to blocked.html

- [x] **P3.4.2** Implement rule generation from blocked domains
  - Dependencies: P3.4.1, P0.5 (domains utils)
  - Normalize domains (lowercase, strip protocol)
  - Generate redirect rules for each domain variant
  - Support: exact domain, www subdomain, m subdomain

- [x] **P3.4.3** Create background service worker for rule updates
  - Dependencies: P0.2, P3.4.1
  - Creates: `src/background/serviceWorker.ts`
  - Listen to storage changes in blockedDomains
  - Update declarativeNetRequest rules on change

- [x] **P3.4.4** Implement rule enable/disable based on Focus Mode toggle
  - Dependencies: P3.4.3, P3.1.1
  - When focusModeEnabled = true: activate blocking rules
  - When focusModeEnabled = false: deactivate rules (or empty rule set)
  - No hard browser restart required

### 3.5 — Settings: Blocked Sites Management
*User control over which sites block*

- [x] **P3.5.1** Build blocked domains list display in settings
  - Dependencies: P1.5.2, P3.3.1
  - Show current blocked domains
  - Show default list as starting point

- [x] **P3.5.2** Build add domain input in settings
  - Dependencies: P3.5.1, P0.5 (domains utils)
  - Text input for domain
  - Validate format (domain normalization)
  - Prevent blank entries

- [x] **P3.5.3** Implement add domain functionality
  - Dependencies: P3.5.2, P3.4.4, P0.3
  - Parse and normalize input (trim, lowercase, strip protocol)
  - Check for duplicates
  - Add to blockedDomains list in storage
  - Trigger service worker to update rules

- [x] **P3.5.4** Build remove domain control in settings
  - Dependencies: P3.5.1
  - Delete button or remove action per domain
  - Show clear visual affordance

- [x] **P3.5.5** Implement remove domain functionality
  - Dependencies: P3.5.4, P3.4.4, P0.3
  - Remove from blockedDomains list
  - Trigger service worker to update rules
  - Update UI immediately

- [x] **P3.5.6** Add validation feedback in settings
  - Dependencies: P3.5.2, P3.5.3, P3.5.5
  - Show error for invalid domains
  - Show success for add/remove
  - Prevent duplicate entries with feedback

### 3.6 — Integration & Testing
*Assemble Phase 3 components*

- [x] **P3.6.1** Verify manifest.json has correct blocking permissions
  - Dependencies: P0.2, P3.4.1
  - Check: declarativeNetRequest, declarativeNetRequestWithHostAccess, storage
  - Verify no unnecessary broad permissions

- [ ] **P3.6.2** Manual testing: Focus Mode toggle saves state
  - Dependencies: P3.1.2
  - Toggle ON, close browser, reopen
  - Verify state persists

- [ ] **P3.6.3** Manual testing: Enable Focus Mode and visit blocked site
  - Dependencies: P3.4.4, P3.2.2
  - Enable Focus Mode
  - Visit a blocked domain (e.g., youtube.com in list)
  - Verify redirect to blocked.html occurs
  - Verify blocked page shows current focus

- [ ] **P3.6.4** Manual testing: Disable Focus Mode and verify normal browsing
  - Dependencies: P3.6.3
  - Disable Focus Mode
  - Visit same blocked domain
  - Verify it loads normally

- [ ] **P3.6.5** Manual testing: Add/remove blocked domain
  - Dependencies: P3.5.3, P3.5.5, P3.4.4
  - Add new domain to block list in settings
  - Visit it, verify redirect (Focus Mode ON)
  - Remove domain, visit again, verify normal access

- [ ] **P3.6.6** Manual testing: Blocked page shows fallback if no focus
  - Dependencies: P3.2.3
  - Clear daily focus
  - Visit blocked site
  - Verify fallback message displays

---

## Phase 4: Polish & Hardening

### 4.1 — Validation & Error Handling
*Robust input and edge-case handling*

- [ ] **P4.1.1** Add domain format validation
  - Dependencies: P0.5 (domains utils), P3.5.2
  - Reject: empty, malformed, invalid characters
  - Normalize before validation (strip protocol, www)
  - Provide clear error messages

- [ ] **P4.1.2** Add wallpaper upload validation
  - Dependencies: P1.7.1, P0.4
  - Check file type (jpg, jpeg, png, webp only)
  - Check file size limits, compress if needed
  - Handle upload failures gracefully

- [ ] **P4.1.3** Add storage fallback and corruption handling
  - Dependencies: P0.3, P0.4
  - If storage read fails, use sensible defaults
  - If data is corrupted, clear and reset
  - Log errors for debugging (optional)

- [ ] **P4.1.4** Validate focus and task data on load
  - Dependencies: P1.4.1, P2.1.1
  - Check date format validity
  - Check task IDs and text validity
  - Sanitize any user input before display

### 4.2 — Accessibility
*Keyboard navigation, contrast, screen readers*

- [ ] **P4.2.1** Ensure keyboard navigation for all controls
  - Dependencies: P1.8.1, P2.4.1, P3.1.2, P3.5.1
  - Tab through: focus input, task input, task buttons, toggle, settings launcher
  - Verify logical tab order
  - Test with keyboard only (no mouse)

- [ ] **P4.2.2** Add visible focus states to all interactive elements
  - Dependencies: P4.2.1
  - CSS :focus-visible styles or focus rings
  - Ensure clarity on all buttons, inputs, toggles

- [ ] **P4.2.3** Verify text contrast over wallpaper
  - Dependencies: P1.2.2, P1.3.1, P1.4.4
  - Check: greeting, clock, focus, motivational message, tasks
  - Overlay should ensure minimum WCAG contrast (4.5:1 for text)
  - Test with light and dark wallpapers

- [ ] **P4.2.4** Add semantic HTML and ARIA labels
  - Dependencies: P4.2.1, P4.2.2
  - Use button, input, label elements correctly
  - Add aria-label or aria-labelledby where needed
  - Screen reader friendly task actions

### 4.3 — Browser & Storage Resilience
*Ensure robustness during edge cases*

- [ ] **P4.3.1** Test wallpaper loading with missing/large files
  - Dependencies: P1.1.2, P1.7.1
  - If wallpaper fails to load, confirm fallback to default background
  - If IndexedDB unavailable, confirm page still loads

- [ ] **P4.3.2** Test task and focus data persistence across browser versions
  - Dependencies: P2.1.1, P1.4.1
  - Close Chrome, clear cache, reopen
  - Verify tasks and focus still exist (or gracefully reset if corrupted)

- [ ] **P4.3.3** Test blocking rules under various conditions
  - Dependencies: P3.4.4
  - Toggle Focus Mode multiple times
  - Verify rules update without errors
  - Verify no rule conflicts

### 4.4 — Visual Polish
*UI refinement and consistency*

- [ ] **P4.4.1** Review and finalize color scheme
  - Dependencies: P1.8.1
  - Ensure calm, minimal aesthetic per PRD
  - Check consistency across: dashboard, settings, blocked page

- [ ] **P4.4.2** Refine animations and transitions
  - Dependencies: P4.4.1
  - Keep minimal (avoid heavy animations)
  - Smooth transitions for: toggle, modal open/close, task completion
  - Ensure no janky or slow animations

- [ ] **P4.4.3** Test responsive design on multiple resolutions
  - Dependencies: P1.1.4, P4.4.1
  - Laptop (1920x1080, 1366x768)
  - Tablet (iPad-like: 1024x768)
  - Ensure no layout breaks or text overflow

- [ ] **P4.4.4** Polish settings modal/panel UI
  - Dependencies: P1.5.2, P3.5.1
  - Check alignment, spacing, typography
  - Ensure all sections feel cohesive

### 4.5 — Testing & QA
*Comprehensive test coverage*

- [ ] **P4.5.1** End-to-end test: Complete user flow for Phase 1–3
  - Dependencies: P3.6.6
  - Set name → upload wallpaper → set focus → add tasks → enable Focus Mode → test blocking
  - Verify all persists across restart

- [ ] **P4.5.2** Edge case testing
  - Dependencies: P4.3.1, P4.3.2, P4.3.3
  - No wallpaper uploaded: dashboard still works ✓
  - Focus cleared mid-day: blocked page shows fallback ✓
  - Empty task list: no UI breaks ✓
  - Invalid domain added: rejected with feedback ✓

- [ ] **P4.5.3** Cross-browser testing (Chrome variants)
  - Dependencies: P4.5.1
  - Test on Chrome stable
  - Test on Chrome beta (if available)
  - Verify manifest compatibility

- [ ] **P4.5.4** Accessibility audit
  - Dependencies: P4.2.4
  - Keyboard navigation: all controls reachable via Tab
  - Screen reader test: check key labels and structure
  - Color contrast check: meet WCAG AA standard

### 4.6 — Documentation & Handoff
*Prepare for release*

- [ ] **P4.6.1** Document extension setup and build instructions
  - Dependencies: P0.1
  - How to clone, install dependencies, build
  - Include: `npm run dev`, `npm run build`

- [ ] **P4.6.2** Document local data storage schema
  - Dependencies: P1.4.1, P2.1.1, P3.1.1
  - Explain: chrome.storage.local vs IndexedDB
  - Include example data structures

- [ ] **P4.6.3** Create or update README with feature overview
  - Dependencies: P4.6.1
  - Brief feature list
  - Screenshots or GIFs (optional)
  - Installation instructions for Chrome

- [ ] **P4.6.4** Create optional import/export settings feature
  - Dependencies: P0.3
  - NICE-TO-HAVE: allow users to export settings JSON
  - Allow users to import settings JSON
  - If time permits, add to settings modal

### 4.7 — Final Release Check
*Pre-release preparation*

- [ ] **P4.7.1** Review and finalize manifest.json
  - Dependencies: P0.2, P3.4.1
  - Verify all permissions are minimal and justified
  - Check version number, icons, descriptions

- [ ] **P4.7.2** Verify no console errors or warnings
  - Dependencies: P4.5.4
  - Open DevTools console
  - Check new tab, settings, blocked page
  - Ensure no unhandled errors

- [ ] **P4.7.3** Test loading extension in Chrome (as unpacked extension)
  - Dependencies: P4.7.1
  - Load extension from local folder
  - Verify new tab loads without errors
  - Test basic workflows

- [ ] **P4.7.4** Create extension ZIP/folder for submission
  - Dependencies: P4.7.3
  - Organize: manifest.json, src/, public/, package.json, etc.
  - Document: build process, dependencies

---

## Dependency Summary

### Critical Path
1. **P0 (Setup)** → All phases depend on this
2. **P1 (Dashboard)** → Foundation for P2, P3
3. **P2 (Tasks)** → Independent, can run parallel with P3
4. **P3 (Blocking)** → Depends on P1 (for storage and settings)
5. **P4 (Polish)** → Final phase, depends on P1–3

### Parallel Work Possible
- P1 and P2 can progress in parallel after P0 (different UI areas)
- P3 can start mid-P1 (needs settings foundation from P1.5)
- P4 can begin incrementally during P1–3 (validation, accessibility)

---

## Success Criteria by Phase

### Phase 1 ✓
- New tab page loads with dashboard
- Name, wallpaper, and focus persist correctly
- Daily focus resets by calendar date

### Phase 2 ✓
- Tasks can be added, completed, and deleted
- Task state persists across browser restart

### Phase 3 ✓
- Focus Mode toggle works
- Blocked sites redirect to custom page
- Blocked page shows current focus
- Block list can be modified in settings

### Phase 4 ✓
- All inputs validated with error feedback
- Keyboard navigation works throughout
- Text contrast is WCAG AA compliant
- No console errors or storage failures
- Responsive on laptop/tablet resolutions
