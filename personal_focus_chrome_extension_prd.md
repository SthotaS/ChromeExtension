# PRD: Personal Focus Chrome Extension

## Document Status
- **Version:** 1.0
- **Type:** Product Requirements Document
- **Format:** Handoff-ready spec for AI coding tools
- **Primary Target:** Chrome Extension (Manifest V3)
- **Last Updated:** 2026-04-19

---

## 1. Product Summary

Build a Chrome extension that replaces the browser new tab experience with a personal focus dashboard and adds an optional distraction-blocking mode.

The extension should help the user start the day with intention, keep a single daily focus visible, manage lightweight tasks, and reduce distractions by blocking selected websites with a custom motivational focus screen.

### Core Value Proposition
A simple, visually calming productivity extension that combines:
1. A personalized full-screen dashboard
2. A daily focus prompt that persists all day
3. A lightweight task list
4. A Focus Mode that blocks distracting sites
5. Easy settings for personalization and control

---

## 2. Problem Statement

People often open a new tab or visit distracting websites without intention. Existing productivity tools are often too heavy, too complex, or visually cluttered.

This extension should solve that by:
- turning every new tab into a meaningful reset point,
- making the user’s top priority impossible to forget,
- keeping task capture simple,
- and blocking distractions in a gentle but motivating way.

---

## 3. Goals

### Primary Goals
- Help the user define **one main focus per day**
- Keep that focus visible throughout the day
- Provide a beautiful personalized dashboard using the user’s own wallpaper
- Support a simple task workflow: add, complete, delete
- Block distracting sites when Focus Mode is enabled
- Make personalization easy through settings

### Secondary Goals
- Make the extension feel lightweight and fast
- Keep the UX minimal and calming
- Avoid account creation, cloud sync, or complex setup for MVP

### Non-Goals (for MVP)
- No team collaboration
- No calendar integration
- No AI-generated coaching
- No cross-device sync requirement
- No analytics dashboard
- No Pomodoro timer in initial release
- No browser history analysis
- No native mobile app

---

## 4. Target User

### Primary User
A productivity-minded individual who wants a clean daily dashboard and a simple way to reduce distraction while working.

### Likely Use Cases
- Professionals working from a browser all day
- Students who want a visual daily focus
- Anyone who tends to get distracted by social media or video sites

---

## 5. Product Vision

When the user opens a new tab in the morning, they should immediately see:
- a beautiful personal background,
- a motivating greeting,
- the current time,
- and a clear question: **“What is your main focus today?”**

Once entered, that focus becomes the anchor for the rest of the day and appears:
- on the dashboard,
- and on blocked-site pages during Focus Mode.

The experience should be calm, fast, and intentionally minimal.

---

## 6. Key User Stories

### Dashboard / Daily Focus
- As a user, I want a personalized full-screen dashboard so my new tab feels inspiring rather than distracting.
- As a user, I want to upload my own wallpaper so the extension feels personal.
- As a user, I want to see a greeting and live clock so the dashboard feels alive and useful.
- As a user, I want to be asked for my main focus each morning so I start my day intentionally.
- As a user, I want my focus to remain visible all day so I do not forget it.
- As a user, I want the focus to reset the next day so I can start fresh.

### Tasks
- As a user, I want to add simple tasks quickly.
- As a user, I want to mark tasks as done.
- As a user, I want to delete tasks when they are no longer needed.

### Focus Mode
- As a user, I want to toggle Focus Mode on and off.
- As a user, I want selected distracting websites blocked while Focus Mode is on.
- As a user, I want a custom focus page shown instead of a browser/network error.
- As a user, I want the blocked page to remind me of my daily focus.

### Settings
- As a user, I want to set my name so greetings feel personal.
- As a user, I want to change my wallpaper at any time.
- As a user, I want to manage which websites are blocked.
- As a user, I want settings to be easy to find through a settings icon.

---

## 7. Scope

## In Scope for MVP
1. New tab override page
2. Full-screen wallpaper background
3. User-uploaded image support
4. Personalized greeting
5. Live clock
6. Daily focus prompt with automatic next-day reset
7. Basic task list
8. Focus Mode toggle
9. Blocking configurable websites
10. Custom blocked-page experience using the user’s focus message
11. Settings for name, wallpaper, and block list

## Out of Scope for MVP
1. Browser sync across devices
2. Login/authentication
3. Calendar/tasks sync with Google/Microsoft
4. Multiple focus goals per day
5. Recurring tasks
6. Categories/tags/priority levels for tasks
7. Detailed productivity reports
8. Whitelist schedules
9. Team sharing
10. Mobile companion app

---

## 8. Functional Requirements

## 8.1 New Tab Dashboard

### Description
The extension overrides Chrome’s new tab page and shows a full-screen dashboard.

### Functional Requirements
- The extension must replace the default Chrome new tab page.
- The dashboard must occupy the full viewport.
- The dashboard must support:
  - wallpaper background,
  - greeting,
  - live clock,
  - daily focus section,
  - simple task list,
  - Focus Mode toggle,
  - settings icon.

### UI Requirements
- Background image should fill the full screen with responsive scaling.
- Use a subtle dark overlay or blur so text stays readable over any image.
- Clock should be large and readable.
- Greeting should feel personal, e.g. “Good morning, Saritha.”
- Layout should work on common laptop and desktop resolutions.

### Empty States
- If no wallpaper is uploaded, show a clean default gradient or bundled image.
- If no name is set, use a generic greeting like “Good morning.”
- If no focus is set for the day, show the focus prompt input prominently.
- If task list is empty, show a subtle prompt like “Add your first task.”

---

## 8.2 Wallpaper Upload

### Description
The user can upload a personal image to use as the dashboard wallpaper.

### Functional Requirements
- User can upload an image from local device.
- Supported formats: JPG, JPEG, PNG, WEBP.
- Store image locally for reuse across sessions.
- Wallpaper persists after browser restart.
- User can replace wallpaper from Settings.
- Optional: provide “remove wallpaper” to restore default background.

### Constraints / Notes
- Since Chrome extension storage quotas may be limiting, implementation should either:
  - use `chrome.storage.local` with compressed/base64 image only if size is manageable, or
  - prefer IndexedDB for storing uploaded image blobs for better reliability.
- The AI coding tool should choose the more robust option if possible: **IndexedDB preferred**.

---

## 8.3 Greeting + Motivational Message

### Description
Show a time-based greeting and a short motivational message.

### Functional Requirements
- Greeting changes by local time:
  - Morning
  - Afternoon
  - Evening
- Use user’s name if available.
- Show one motivational message at a time.
- Initial version can use a static local list of curated motivational messages.
- Optionally rotate the message on every new tab open or every page refresh.
- The message does not need to be user-editable in MVP.

### Example Messages
- “Small steps still move you forward.”
- “Focus on progress, not perfection.”
- “One clear goal can change your whole day.”
- “Do the important thing first.”

---

## 8.4 Live Clock

### Description
Display the current time and keep it updated live.

### Functional Requirements
- Clock updates every second or every minute depending on design choice.
- Use local device time.
- Must not require page refresh to update.
- Prefer 12-hour display with AM/PM unless easy to make configurable.
- Show date optionally if it fits the design cleanly.

---

## 8.5 Daily Focus Prompt

### Description
Each day the user is prompted once: **“What is your main focus today?”**

### Functional Requirements
- On first new tab open of a new day, if no focus exists for that date, show the prompt.
- Once user enters a focus, save it and display it prominently.
- Focus remains visible on dashboard all day.
- Focus resets automatically the next local calendar day.
- Reset must be based on local date, not 24 hours from entry time.
- User can edit or replace today’s focus manually.
- User can clear today’s focus manually.

### Data Behavior
Store:
- `focusText`
- `focusDate` in `YYYY-MM-DD` based on user local date

### Reset Logic
On dashboard load:
1. Read stored `focusDate`
2. Compare to current local date
3. If different, clear `focusText` for today and show prompt again

### Acceptance Criteria
- If user sets focus on Monday, it remains visible all Monday.
- On Tuesday morning, the focus prompt appears again automatically.
- If user reopens the browser midday, Monday’s focus still appears Monday.

---

## 8.6 Task List

### Description
A lightweight task list for quick personal tasks.

### Functional Requirements
- User can add a task
- User can mark a task complete/incomplete
- User can delete a task
- Task list persists across browser restarts
- Completed tasks remain visible until deleted, unless product later adds auto-hide
- Tasks are not required to reset daily in MVP

### Data Model
Each task should include:
- `id`
- `text`
- `completed`
- `createdAt`

### UX Expectations
- Adding a task should be quick and keyboard-friendly
- Pressing Enter in task input should add task
- Completed tasks should have clear visual difference
- Delete action should be easy but not too easy to trigger accidentally

### Non-Requirements for MVP
- No due dates
- No drag-and-drop sorting
- No subtasks
- No tags or categories

---

## 8.7 Focus Mode Toggle

### Description
A toggle enables or disables blocking of distracting sites.

### Functional Requirements
- User can turn Focus Mode ON from dashboard
- User can turn Focus Mode OFF from dashboard
- Toggle state persists across browser restarts
- When ON, configured blocked sites should redirect to the extension’s custom block page
- When OFF, blocked sites should open normally

### UX Notes
- Toggle should be obvious and easy to understand
- Include status label such as:
  - “Focus Mode: On”
  - “Focus Mode: Off”

---

## 8.8 Site Blocking

### Description
When Focus Mode is enabled, visits to blocked sites are intercepted and redirected to a custom in-extension page.

### Initial Default Block List
Provide a default list such as:
- instagram.com
- www.instagram.com
- youtube.com
- www.youtube.com
- linkedin.com
- www.linkedin.com
- x.com
- twitter.com
- facebook.com
- reddit.com

### Functional Requirements
- User can add domains to block list
- User can remove domains from block list
- Block list persists locally
- Matching should work for both bare domain and common subdomains
- Redirect blocked navigation to a custom extension page, not a browser error screen
- Block page shows the user’s current daily focus message

### Technical Requirement
Preferred implementation:
- Chrome Extension Manifest V3
- Use `declarativeNetRequest` or another MV3-compatible redirection approach
- Redirect blocked domains to a local extension page like `blocked.html`

### Important Design Note
The experience should show:
- a friendly focus message,
- today’s focus,
- optionally a “Go back” button,
- and optionally a temporary “Disable Focus Mode” control only if product wants convenience.

### Recommendation
For MVP, **do not include one-click bypass per blocked site**, because it weakens Focus Mode.  
If bypass is added later, it should be intentional and constrained.

---

## 8.9 Blocked Page Experience

### Description
Instead of showing an error page, redirect the user to a branded focus reminder page.

### Required Content
- Headline such as “Stay with your focus.”
- Show today’s focus text prominently
- Show motivational line
- Show button: “Back to work” or “Go back”
- Optionally show current time

### Optional Content
- “Focus Mode is active”
- Small button to open dashboard/new tab
- Small button to open settings

### Acceptance Criteria
- Visiting a blocked site while Focus Mode is ON never shows a blank/error browser page
- The user sees a branded focus page with their focus message
- If no focus is set today, show a fallback phrase like “Remember what matters most today.”

---

## 8.10 Settings

### Description
A settings entry point allows the user to manage personalization and blocking behavior.

### Settings Access
- Settings icon on dashboard
- Opens modal, side panel, or separate settings page
- MVP recommendation: modal or slide-over panel for speed

### Settings Sections
1. **Profile**
   - Name field
2. **Wallpaper**
   - Upload new image
   - Remove/reset image
3. **Blocked Sites**
   - View list
   - Add domain
   - Remove domain
4. **General**
   - Optional: reset all data

### Functional Requirements
- Name changes reflect immediately in greeting
- Wallpaper updates reflect immediately
- Block list changes take effect without requiring extension reinstall
- Validation should prevent invalid empty domain entries
- Prevent duplicates in blocked list

---

## 9. UX / UI Requirements

## Design Principles
- Calm
- Minimal
- Intentional
- Personal
- Fast

## Visual Direction
- Full-screen immersive background
- Readable layered layout with subtle overlay
- Large clock as primary visual anchor
- Focus section prominent but uncluttered
- Tasks secondary but easy to access
- Settings unobtrusive
- Focus Mode toggle visible but not overwhelming

## Suggested Layout
### Top Area
- Greeting
- Settings icon

### Center Area
- Large clock
- Motivational message
- Daily focus prompt or saved focus

### Lower Area / Side Panel
- Task list
- Focus Mode toggle

### Alternative Layout
- Clock and greeting centered
- Tasks in right sidebar
- Focus prompt centered below clock

The AI coding tool may choose final layout, but it must preserve calm hierarchy and readability.

---

## 10. Technical Requirements

## 10.1 Platform
- Chrome Extension
- Manifest V3

## 10.2 Recommended Architecture
- `newtab.html` / `newtab.js` or a React/Vite new tab app
- `background.js` or service worker
- `blocked.html` / `blocked.js`
- shared storage utility
- optional settings modal integrated into new tab app

## 10.3 Recommended Stack
### Preferred
- React + TypeScript + Vite
- Chrome Extension Manifest V3
- Chrome Extension APIs
- IndexedDB for wallpaper storage
- `chrome.storage.local` for settings, tasks, focus state, and toggle state

### Acceptable Simpler Alternative
- Vanilla JavaScript + HTML + CSS if the AI coding tool is optimizing for speed
- Still use modular structure and clean separation of concerns

## 10.4 Suggested Extension Permissions
Only request what is necessary. Likely:
- `storage`
- `declarativeNetRequest`
- `declarativeNetRequestWithHostAccess`
- `tabs` only if truly needed
- host permissions for blocked domains or broad host patterns if required

### Caution
Keep permissions minimal to make the extension easier to trust and install.

---

## 11. Data Model

## 11.1 Settings
```json
{
  "userName": "Saritha",
  "focusModeEnabled": true,
  "blockedDomains": [
    "instagram.com",
    "youtube.com",
    "linkedin.com"
  ],
  "wallpaperMeta": {
    "storageType": "indexeddb",
    "updatedAt": "2026-04-19T08:00:00.000Z"
  }
}
```

## 11.2 Daily Focus
```json
{
  "focusText": "Finish architecture proposal",
  "focusDate": "2026-04-19"
}
```

## 11.3 Tasks
```json
[
  {
    "id": "task_001",
    "text": "Review PRD",
    "completed": false,
    "createdAt": "2026-04-19T08:15:00.000Z"
  }
]
```

---

## 12. Page / Component Requirements

## 12.1 New Tab Page Components
- App shell
- Wallpaper background
- Overlay layer
- Greeting component
- Live clock component
- Motivational message component
- Daily focus component
- Task list component
- Focus Mode toggle component
- Settings launcher
- Settings modal/panel

## 12.2 Blocked Page Components
- Focus reminder header
- Today’s focus display
- Motivational message
- Back button
- Optional button to open new tab dashboard

## 12.3 Settings Components
- Name input
- Wallpaper upload control
- Wallpaper reset/remove button
- Blocked domains list
- Add domain input
- Remove domain action
- Save/reset actions as needed

---

## 13. Domain Blocking Rules

## Domain Matching Expectations
The implementation should block:
- exact domains
- common `www` variants
- subdomains when reasonable

### Example
If the list contains `youtube.com`, block:
- `youtube.com`
- `www.youtube.com`
- `m.youtube.com`

### Recommendation
Normalize domain entries before storage:
- lowercase
- trim whitespace
- strip protocol (`https://`)
- strip path/query if pasted accidentally

### Validation Rules
- Reject blank entries
- Reject malformed domains
- Prevent duplicates after normalization

---

## 14. Behavioral Logic

## 14.1 Daily Reset Logic
Daily focus should reset based on local calendar date.
This logic should run:
- on new tab load
- on extension startup if useful
- on blocked page load when reading focus data

## 14.2 Focus Mode Blocking Logic
When Focus Mode is ON:
- blocked domains redirect to `blocked.html`
- blocked page reads current focus from storage

When Focus Mode is OFF:
- no redirection rules should actively block sites

## 14.3 Task Behavior
Tasks remain until user deletes them.  
They are not automatically reset by day in MVP.

---

## 15. Error Handling / Edge Cases

### Wallpaper
- If image fails to load, fall back to default background
- If user uploads unsupported file type, show clear error
- If image is too large, compress or reject with helpful message

### Focus
- If no focus exists for today, blocked page should show fallback text
- If stored date is invalid, treat as no focus and reset gracefully

### Blocking
- If block list is empty, Focus Mode should still be toggleable but block nothing
- If rule update fails, show a clear user-visible message in settings if feasible

### Settings
- If user adds duplicate domain, show non-disruptive validation message
- If user enters invalid domain format, do not save it

### General
- App must still render usable UI even if some stored data is corrupted or missing

---

## 16. Accessibility Requirements

- Ensure sufficient text contrast over wallpaper
- Keyboard support for:
  - daily focus input
  - task input
  - task actions
  - settings modal
  - Focus Mode toggle
- Add visible focus states for interactive elements
- Use semantic HTML where possible
- Buttons and inputs should have accessible labels
- Screen-reader friendly text for settings and task actions

---

## 17. Performance Requirements

- New tab page should feel fast and render meaningful content quickly
- Avoid heavy animation on first load
- Wallpaper loading should not freeze the UI
- Keep JavaScript bundle reasonably small
- Use local-first architecture; no backend requests required for MVP

---

## 18. Privacy / Security Requirements

- All user data remains local in browser storage
- No external server required for MVP
- No telemetry by default
- Do not upload user wallpaper anywhere
- Avoid requesting excessive permissions
- Validate user-supplied domain input before using it in rules

---

## 19. Success Metrics

For MVP, success is primarily usability and completion, not analytics. If later measured, useful product metrics could be:
- Daily focus set rate
- Focus Mode enable rate
- Average number of blocked redirects per day
- Task creation rate
- Settings completion rate (name + wallpaper upload)

Since MVP is local-first, metrics instrumentation is optional and should not be required for first release.

---

## 20. Release Plan / Phasing

## Phase 1 — Foundation + New Tab Dashboard
### Goal
Deliver a visually polished new tab dashboard with personalization basics.

### Scope
- New tab override
- Default background + uploaded wallpaper
- Greeting
- Motivational message
- Live clock
- Daily focus prompt
- Daily focus persistence + next-day reset
- Settings icon
- Name setting
- Wallpaper setting

### Deliverables
- Working Chrome extension loads on new tab
- User can set name
- User can upload wallpaper
- Daily focus works with date-based reset

### Acceptance Criteria
- Opening a new tab shows custom dashboard
- Name displays correctly in greeting
- Wallpaper persists after browser restart
- Focus persists same day and resets next day

---

## Phase 2 — Task List
### Goal
Add lightweight task capture and completion flow.

### Scope
- Add task
- Mark task done/undone
- Delete task
- Persist tasks in local storage

### Deliverables
- Task list UI integrated into dashboard
- Task state stored locally

### Acceptance Criteria
- User can add tasks quickly
- Completed tasks are visually distinct
- Tasks persist after restarting Chrome
- User can delete tasks without breaking list state

---

## Phase 3 — Focus Mode + Site Blocking
### Goal
Enable distraction blocking with custom redirect page.

### Scope
- Focus Mode toggle
- Default blocked sites
- Manage block list in settings
- Redirect blocked domains while Focus Mode is ON
- Custom blocked page with today’s focus

### Deliverables
- MV3-compatible blocking implementation
- Branded blocked page
- Dynamic rule updates when list changes

### Acceptance Criteria
- Turning Focus Mode ON blocks listed sites
- Visiting blocked sites shows custom focus page
- Turning Focus Mode OFF allows normal browsing
- Block list updates work without reinstalling extension

---

## Phase 4 — Polish + Hardening
### Goal
Make the extension production-ready and reliable.

### Scope
- Better validation
- Edge-case handling
- Accessibility improvements
- Storage resilience
- UI polish and animation restraint
- Optional import/export of settings (nice-to-have)
- Optional fallback defaults if storage read fails

### Acceptance Criteria
- Graceful behavior under bad input
- Keyboard navigation works
- No obvious visual bugs on common screen sizes
- Core flows are stable after browser restart and date change

---

## 21. QA Test Scenarios

## Dashboard
- Open new tab first time: see default background and focus prompt
- Set name: greeting updates
- Upload wallpaper: image appears and persists
- Refresh tab: wallpaper and settings persist

## Daily Focus
- Enter focus today: visible after refresh
- Simulate next day: focus prompt reappears
- Edit focus: updated value shows immediately
- Clear focus: prompt returns

## Tasks
- Add multiple tasks
- Complete one task
- Delete one task
- Refresh browser and confirm task persistence

## Focus Mode
- Enable Focus Mode
- Visit blocked domain
- Confirm redirect to custom blocked page
- Confirm focus text shows on blocked page
- Disable Focus Mode
- Visit same site and confirm access restored

## Settings
- Add valid blocked domain
- Add duplicate blocked domain and confirm validation
- Add malformed domain and confirm rejection
- Remove blocked domain and verify it no longer redirects

---

## 22. Recommended File / Folder Structure

```text
focus-extension/
  manifest.json
  public/
    icons/
  src/
    newtab/
      App.tsx
      components/
        Clock.tsx
        Greeting.tsx
        Motivation.tsx
        DailyFocus.tsx
        TaskList.tsx
        FocusModeToggle.tsx
        SettingsPanel.tsx
    blocked/
      BlockedPage.tsx
    background/
      serviceWorker.ts
    storage/
      storage.ts
      wallpaperDb.ts
    utils/
      date.ts
      domains.ts
      motivation.ts
      blockingRules.ts
    styles/
      global.css
```

For vanilla JS, keep equivalent separation by feature.

---

## 23. Open Decisions for the AI Coding Tool

The AI coding tool may choose implementation details, but should preserve product behavior.

### Decisions It Can Make
- React vs vanilla JS
- Modal vs side panel for settings
- Exact visual styling
- Whether clock updates every second or minute
- Whether motivational message rotates per load or per day

### Decisions It Should Not Change
- Daily focus must reset by local date
- Focus must remain visible all day
- Focus Mode must redirect to custom page, not browser error
- User must be able to manage block list
- Wallpaper must be user-uploadable and persistent

---

## 24. Nice-to-Have Future Enhancements

Not part of MVP, but worth keeping architecture open for:
- Pomodoro timer
- Daily quote categories
- Focus history / past daily focuses
- Daily task reset option
- Scheduled Focus Mode hours
- Temporary unblock with timer
- Cross-device sync via Chrome sync or backend
- Drag-and-drop task ordering
- Recurring tasks
- Dark/light overlay themes
- Import/export settings

---

## 25. Final Handoff Instruction for AI Coding Tool

Build this as a **Chrome Extension using Manifest V3** with a clean modular architecture. Prioritize:
1. reliability,
2. simple local persistence,
3. minimal permissions,
4. calm UI,
5. clear separation between dashboard, settings, storage, and blocking logic.

The build should be done phase by phase in this order:
1. New tab dashboard + personalization
2. Daily focus persistence/reset
3. Task list
4. Focus Mode + blocked page
5. Settings hardening and polish

When in doubt, prefer simpler UX over extra features, but do not omit any MVP requirements listed above.

---