# AlumniConnect — Alumni Management System (Frontend)

React frontend for the Alumni Management System, built to the **DataMart Enterprise
Suite** design context (`DESIGN_CONTEXT from DMES.md`) so it sits alongside the
existing ERP modules without looking like a bolt-on.

## Run

```bash
npm install
npm run dev       # http://localhost:5173
npm run build
npm run contrast  # WCAG AA audit over every colour token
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
- **Theme and palette** live in `src/theme/ThemeContext.jsx` as two independent
  dimensions on `<html>`: `data-theme` (`light`/`dark`, persisted to
  `localStorage['dm-theme']`, OS `prefers-color-scheme` on first visit) and
  `data-palette` (persisted to `localStorage['ams-palette']`). An inline script
  in `index.html` resolves both before first paint so the page never flashes.
- **Reduced motion** disables all animation globally; focus rings are visible
  everywhere.

### Themes

Nine themes, switchable at runtime from the palette button in the topbar (and
on login/register). **Each varies four axes, not just colour** — hue alone is a
weak differentiator, and eight hue-only variants read as one theme with the
slider moved.

| Theme | Brand | Accent | Display face | Radius | Elevation |
|---|---|---|---|---|---|
| **Oxford Navy** (default) | `#1e3a5f` | antique gold | Spectral serif | 6px | soft |
| **Heritage Burgundy** | `#6b2737` | gold | Fraunces serif | 10px | soft |
| **Ivy Green** | `#2d5540` | brass | Inter | 14px | soft |
| **Doctoral Aubergine** | `#4a2d5e` | champagne | Fraunces serif | 20px | deep |
| **Ink Indigo** | `#363c7d` | brass | Inter | 3px | soft |
| **Graphite & Vellum** | `#3d4248` | bronze | Spectral serif | 2px | **none** |
| **Sandstone & Verdigris** | `#7a4e30` | aged copper | Fraunces serif | 12px | soft |
| **Studio Frost** | `#4d4a8f` | mint | Poppins | 16px | frosted + bokeh |
| **DataMart Teal** | `#2f6f6a` | gold | Inter | 14px | soft |

The references are real: purple is the academic-regalia faculty colour for law,
dark blue for philosophy; sandstone-and-verdigris is what an old quad actually
looks like; Graphite & Vellum is a university-press book jacket, which is why it
is flat with hairline rules and no shadow.

Pick **DataMart Teal** if AlumniConnect must sit beside Accounts, Inventory and
Payroll as one suite; that's what `DESIGN_CONTEXT` §7 asks for, and it is the
one theme left exactly in the DMES register (Inter, 14px, soft tinted shadows).
The other seven are deliberate departures for a standalone alumni product.

CSS structure in `styles/index.css` is three layers:

| Layer | Selector | Holds |
|---|---|---|
| Character | `:root[data-palette]` | `--font-display`, `--radius` family — light/dark share a character |
| Theme | `[data-theme]` | shadows, status tones, the 16 module accents |
| Palette | `[data-palette][data-theme]` | brand, primary family, neutrals, `--gold`, elevation overrides |

Specificity does the work: character and palette are `0,2,0`, the theme layer
and `:root` defaults are `0,1,0`, so the more specific layers always win
regardless of source order.

- `--font-display` drives headings, panel titles and big numerals; body and UI
  chrome stay on Inter for legibility. Defaults to `--font-sans`, so a theme
  that doesn't set it is simply all-sans.
- `--gold` is the decorative metallic (marks, gradients); `--tone-gold` is its
  AA-safe text counterpart, used for the Founder's Circle donor tier.
- `--on-brand` / `--on-brand-strong` are the text colours over the brand
  gradient. Don't hardcode white on the sidebar — the audit checks these.
- `--bg-wash` holds the page background as a whole gradient stack, so a theme
  can swap the default sweep for something richer (Studio Frost puts a
  four-blob bokeh here).
- `--surface-blur` + a translucent `--surface` make cards frosted. **Off by
  default**, because translucency is what costs you contrast — see below.

### Studio Frost, and the frosted-glass trade-off

Studio Frost is built from a reference render: periwinkle letterforms, mint /
coral / amber traffic lights, a frosted panel floating on a blurred bokeh. It is
the one theme in a modern product register rather than posh-academic.

**It deviates from the reference in one way, deliberately.** The reference's
panel is roughly 55% white over its bokeh, which puts its own text at
**2.39:1** — nowhere near the 4.5:1 AA needs. It looks fine only because the
type is ~100px and extruded in 3D: the contrast comes from *form* (cast shadows,
specular highlights), not luminance. At 13px in a table, none of that exists and
the same palette is unreadable. So the frost here sits at 80%, which keeps the
bokeh visibly showing through while the text stays legible.

That trade-off is inherent: **you cannot have a heavily frosted card and AA
text.** Push `--surface`'s alpha lower and the audit will fail — that's the
guard rail working, not a bug to route around.

Because a translucent surface has no fixed colour until it's composited, the
audit flattens `rgba()` surfaces over `--audit-backdrop` (the darkest point of
that theme's wash) before measuring. Adding a frosted theme means declaring that
backdrop honestly. Studio Frost's frosted card composites to `#f5f6fa`, which is
darker than any solid surface in the set, so it became the worst case the shared
status tones and module accents are solved against.

**Performance note:** `backdrop-filter` on ~16 cards at once is not free.
It's scoped to this one theme via `--surface-blur`; every other theme resolves
`none` and pays nothing.

**Adding a theme** — three files must agree, and `npm run contrast` exits 1 if
they drift:

1. `styles/index.css` — a `:root[data-palette="x"]` character block plus one
   `[data-palette="x"][data-theme="light"|"dark"]` colour block each
2. `theme/ThemeContext.jsx` — an entry in `PALETTES`
3. `index.html` — the `known` allowlist in the pre-paint script (an unknown
   value would leave the brand tokens unset and render the page unstyled)

### Contrast

Every text/surface pair is verified against **WCAG AA** in all nine themes ×
light/dark — 784 pairs, all passing. Run it with:

```bash
npm run contrast   # exits 1 on any AA failure or palette-list drift
```

The audit discovers palettes by scanning the stylesheet, so a new one can't
silently skip it. It covers the awkward case too: status pills draw their text
in the tone colour on a 14% tint *of that same tone*, so each tone is solved
against its own tint on the lightest surface of any palette.

Body text lands at 13.3–14.4:1 (AAA), primary buttons at 5.6–11:1. Several
tones sit deliberately at ~4.51:1 — right on the line, to stay vivid rather than
muddy — so if you nudge a colour, re-run the audit.

### Module accents

DMES ships 12 module accents; AMS has 16 modules, so four new ones were added in
the same low-saturation register, with light **and** dark values:

| Token | Module | Light | Dark |
|---|---|---|---|
| `--acc-gallery` | Photo & Media Gallery | `#7c4f92` | `#b992c9` |
| `--acc-surveys` | Surveys & Feedback | `#217d86` | `#63c0c9` |
| `--acc-finance` | Finance & Payments | `#435f90` | `#85a3cf` |
| `--acc-analytics` | Reports & Analytics | `#5a7d3a` | `#a0c47f` |

The other twelve map onto the existing DMES accents, darkened where the original
values failed AA as tile-count text.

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
