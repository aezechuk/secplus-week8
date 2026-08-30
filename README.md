# Domain 5 — Security Program Management & Oversight

Interactive final-review app for CompTIA Security+ (SY0-701) Domain 5. Built as both a
teacher-led classroom presentation and a self-paced student review tool.

Six big questions, 19 interactive activities, a scored capstone ("Security Manager for a
Day"), a 15-question lightning round, and a searchable/filterable glossary of 63 terms.

Built with React + Vite + TypeScript + Tailwind CSS. No backend, no database, no API
keys, no paid services — everything runs client-side, progress is saved to the
student's own browser via `localStorage`.

## Run it locally

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`.

## Build

```bash
npm run build
```

Runs a full TypeScript check (`tsc -b`) before the Vite production build, so a broken
build will fail loudly with a type error rather than shipping silently.

## Deploy (same flow as your other class sites)

1. Push this folder to a new GitHub repo.
2. In Vercel: **New Project → Import** the repo. Vercel auto-detects Vite — no config
   needed. Deploy.
3. Every push to `main` auto-redeploys.

## How it's organized

- `src/types.ts` — the shared TypeScript types every activity's data conforms to.
- `src/data/*.ts` — all lesson content: questions, scenarios, vendor profiles, the
  capstone, the lightning round, the glossary. This is almost certainly the only place
  you'll want to edit. Each file is plain arrays/objects — no JSX, no logic.
- `src/components/*.tsx` — the six reusable interactive primitives every activity is
  built from: `SortActivity` (tap-to-classify, used ~11 times), `ChoiceActivity`
  (scenario multiple-choice), `CalculatorActivity` (SLE/ARO/ALE), `VendorComparisonActivity`,
  `RiskRegisterBuilder`, `TrainingBuilder`. Reusing six primitives across 19 sections
  instead of writing 19 bespoke components is what keeps this maintainable.
- `src/sections/SectionRegistry.tsx` — the single place that maps a section id to which
  primitive component renders it, with which data. To add a 20th activity: add its data
  to a file in `src/data/`, add one line here, add one line to `CONTENT_SECTIONS`, done.
- `src/sections/CapstoneSection.tsx`, `LightningRoundSection.tsx`, `GlossarySection.tsx`,
  `WelcomeSection.tsx`, `TopNav.tsx`, `InstructorPanel.tsx` — the pieces that aren't
  reused elsewhere, so they stay as their own files.
- `src/App.tsx` — routing (a small custom hash-based router, no external dependency),
  progress persistence, fullscreen, the instructor-mode keyboard shortcut, and the
  reset logic.

### Routing

Plain `window.location.hash`-based routing (`src/hooks/useHashRoute.ts`) rather than a
router library — one fewer dependency, and the whole app is one page with 23 possible
views, so a full router wasn't worth the added complexity. Every section still gets its
own shareable/bookmarkable URL fragment (e.g. `#/risk-sle-aro-ale`).

### Instructor mode

Hidden by default. A nearly-invisible control sits in the bottom-right corner
(opacity ramps up on hover), or press **`i`** anywhere outside a text field. From
there: jump to any section, reset the current activity, reset all progress, jump
straight to the capstone or lightning round, toggle fullscreen, and see a one-line
speaker note for whichever section is currently open.

### Capstone scoring

Per your instruction not to force one perfect answer, each of the capstone's six
categories has 3–4 options worth 0–3 points, with several defensible full-credit paths
per category rather than a single "correct" pick. The point values are a teaching
signal (why one answer is stronger than another), not a strict rubric.

## Testing notes

Before delivery, this was:

- Type-checked and production-built with zero errors.
- Checked for data integrity — every sorting/matching answer key verified to actually
  exist in its category list, every quiz question verified to have exactly one correct
  option, the capstone verified to have a full-credit option in every category, the
  glossary checked for duplicate terms.
- Driven end-to-end in a headless browser through all 19 sections, the capstone, and
  the lightning round with deliberately correct answers, confirming every score and
  completion state is accurate.
- Checked with deliberately wrong answers too, to confirm the incorrect-answer visual
  state and reveal text render correctly.
- Checked with a stress pattern (rapid-fire clicks with no delay between them — faster
  than any real user) to catch state-update race conditions before they could reach
  a classroom. This caught two real bugs during development, both fixed:
  1. Navigating between two sections that used the same underlying component type
     could leak leftover state from the previous section into the new one.
  2. Several components read stale state when calculating what to save, which could
     silently drop an update if two changes landed close together.
- Checked that instructor-panel controls (keyboard shortcut, jump-to-section, reset
  current activity, reset entire lesson, close) all work correctly.
- Checked that progress saved to `localStorage` correctly restores on a fresh page
  load, simulating a student closing their browser and returning later.

## Future enhancement ideas

- **Teacher visibility into student progress.** Right now progress lives only in each
  student's own browser — you have no way to see who finished what. That needs a real
  backend (even something lightweight like a shared spreadsheet via a serverless
  function) and is a meaningfully bigger project than anything here.
- **TypeScript is already in place**, so adding stricter prop validation or converting
  the capstone scoring into a shareable results card (e.g. a downloadable image or PDF
  of a student's capstone performance) would layer in cleanly.
- **Timed mode for more than the lightning round** — the timer infrastructure already
  exists there; extending it to any section would mostly mean lifting that logic into
  a shared hook.
- **Print/export view of the glossary** for students who want a physical study sheet.
