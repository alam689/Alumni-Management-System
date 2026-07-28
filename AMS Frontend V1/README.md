# AlumniConnect — Alumni Management System (Frontend)

React frontend for the Alumni Management System, built to the **DataMart Enterprise
Suite** design context (`DESIGN_CONTEXT from DMES.md`) so it sits alongside the
existing ERP modules without looking like a bolt-on.

## Run

```bash
npm install
npm run dev     # http://localhost:5173
npm run build
```

The login screen is a demo gate — any credentials sign you in (the fields are
pre-filled). Swap `RequireAuth` in `src/App.jsx` for real JWT/OAuth session
handling when the backend lands.

## What's here

| Screen | Route | Notes |
|---|---|---|
| Login | `/` | Split brand/form panel, module chips, theme toggle, register link |
| Register | `/register` | 7-section membership form, cascading searchable geography |
| Dashboard | `/app` | Greeting, KPI strip, giving trend, distributions, worklist, feed |
| Alumni Directory | `/app/directory` | Live search + department/industry/year filters |
| Event Management | `/app/events` | Type tabs, registration progress, ticket/status table |
| Donations | `/app/donations` | Campaign thermometers, gift ledger, donor tiers |
| Job Portal | `/app/jobs` | Application funnel, listings with tags and status |
| The other 11 modules | `/app/:moduleId` | Shared `ModuleHome` layout |

The **AI assistant** is a floating panel available on every authenticated screen.

All 16 core modules from the requirements doc are represented. The four above are
built out deep; the rest render the reusable `ModuleHome` pattern (breadcrumb →
gradient mark header → KPI strip → function tiles → two-column panels) driven
entirely by `src/data/modules.js`.

## Design conventions

Everything follows the DMES context. The rules worth restating:

- **No hardcoded hex in components.** Every colour is a CSS variable defined for
  *both* themes in `src/styles/index.css`. If you're about to type a hex, add a
  token instead.
- **Teal is for primary actions.** Module accents are decorative organizers only —
  icon tiles, KPI left-borders, hover borders, status pills. Never body text.
- **Theme** lives in `src/theme/ThemeContext.jsx`: `data-theme` on `<html>`,
  persisted to `localStorage['dm-theme']`, OS `prefers-color-scheme` on first
  visit. An inline script in `index.html` applies it before first paint so the
  page never flashes the wrong theme.
- **Reduced motion** disables all animation globally; focus rings are visible
  everywhere.

### Module accents

DMES ships 12 module accents; AMS has 16 modules, so four new ones were added in
the same low-saturation register, with light **and** dark values:

| Token | Module | Light | Dark |
|---|---|---|---|
| `--acc-gallery` | Photo & Media Gallery | `#9b6fb0` | `#b992c9` |
| `--acc-surveys` | Surveys & Feedback | `#3f9fa8` | `#63c0c9` |
| `--acc-finance` | Finance & Payments | `#5f7fb0` | `#85a3cf` |
| `--acc-analytics` | Reports & Analytics | `#7fa35c` | `#a0c47f` |

The other twelve map onto the existing DMES accents.

## Structure

```
src/
  styles/index.css        tokens (light+dark), base, .btn/.card/.pill/.field utilities
  theme/ThemeContext.jsx  data-theme + localStorage + OS default
  components/
    AppShell.jsx          teal gradient sidebar + glass topbar + Ctrl-K search
    ui.jsx                KPI variants, Delta, FunctionTile, Panel, Pill, Progress,
                          BarList, AreaChart, Avatar, Empty, table styles
  pages/
    Login, Dashboard, ModuleHome, Directory, Events, Donations, Jobs
  data/
    modules.js            the 16 modules: accent, KPIs, function tiles
    mock.js               demo data, shaped like the doc's entity list
```

Charts are inline SVG driven by tone tokens — no chart library, so they theme
correctly for free.

## Adding a module

1. Add an entry to `MODULES` in `src/data/modules.js` (reuse an accent or add a
   new token to **both** themes).
2. It appears in the sidebar and gets a working `ModuleHome` page automatically.
3. To go deeper, add a route in `App.jsx` and render `<ModuleHome module={mod}>`
   with your own content as children — see `Directory.jsx`.

## Registration form

`/register` implements the doc's **Alumni Registration & Profile Management**
module as seven sections: personal details, contact & emergency, academic
history, address, employment & skills, social & resume, and membership &
privacy.

Address is a cascading set of searchable comboboxes — Division → District →
Upazila/Thana → Union. Picking a level clears everything below it. All 8
divisions and 64 districts are seeded in `src/data/geo.js`; upazilas are seeded
for the high-volume districts, and the thana/union fields accept a typed value
(`allowCustom`) so the rest of the country isn't blocked.

`SearchableSelect` (`src/components/SearchableSelect.jsx`) is the combobox:
type-to-filter, arrow-key navigation, Enter/Escape, and an optional
"use this" row for custom values.

## AI assistant

`src/components/AiAssistant.jsx` is a floating panel mounted in `AppShell`. Its
six capability groups come from the doc's **Future Enhancements**: networking
recommendations, mentor–mentee matching, donation analytics, resume & career,
events & engagement, and data quality & compliance. Every answer is framed as
decision support — the assistant surfaces options and evidence, a human decides.

**Keys never touch the browser.** `src/lib/aiClient.js` posts the conversation
to *your* backend, which holds `ANTHROPIC_API_KEY` and calls the Claude Messages
API with **`claude-opus-4-8`**. Point the frontend at it with:

```bash
# .env.local
VITE_AI_API_URL=https://your-backend.example.com/api/ai
```

The backend should accept `{ messages: [{role, content}] }` and reply with
either `{ reply: "..." }` or a pass-through Messages API response. With
`VITE_AI_API_URL` unset — or the backend unreachable — the assistant falls back
to canned demo answers, so the UI is always demonstrable.

## Wiring to a backend

`src/data/mock.js` is the only fake. Its shapes mirror the entity list in the
requirements doc (Alumni, Event, Campaign, Job, Donation…), so replacing it with
API responses shouldn't touch the components.

Note that `lucide-react` no longer ships brand icons (Facebook, LinkedIn, X), so
the social fields use generic equivalents (`Share2`, `Link2`). If you want true
brand marks, add `simple-icons` rather than pinning an old lucide.
