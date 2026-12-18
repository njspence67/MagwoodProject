# Agent Guide

## Project

`MagwoodProject` is a capstone herd-management application and demo for Magwood Triple-C & D Cattle Ranch, LLC near Elba, Coffee County, Alabama. The ranch's public site describes a family-run cow-calf operation, rotational grazing, direct-sale beef, and farm eggs; confirm current operating details before treating the public profile as implementation rules.

- **Frontend (`codex/field-records-prototype`):** Dependency-free, phone-first static HTML/CSS/JavaScript in `prototype/`. The six views are Overview, Herd, Health, Calendar, Grazing, and Operations. Herd rows remain illustrative. The Health view loads the client-reviewed historical `Health` and `Tag History` records from a local JSON file. New demo events stay in that browser's local storage.
- **Backend (`php-backend` branch):** Separate Laravel API prototype. It is not production-ready and must not be exposed publicly or used with client data until its production database, authentication, and deployment requirements are completed.
- **Hosting:** IONOS Starter is the confirmed plan (legacy account, described as standard-equivalent). Verify its actual PHP/CLI runtime, MariaDB, Composer/SSH, document root, renewal cost, backups, and restore process before backend deployment. The static frontend is published through GitHub Pages from `prototype/`; the reviewed vaccination/tag history is public with client approval. IONOS `/demo/` upload remains blocked on valid webspace access; see `docs/CLIENT_DISCOVERY_AND_DEPLOYMENT.md`.

## Repository map

- `prototype/index.html` — UI shell, sample-data banner, quick-record and animal-record dialogs.
- `prototype/app.js` — client-side view rendering, sample herd/event state, and dialog handlers.
- `prototype/domain.mjs` — domain helpers for animal search, Overview summaries, demo event creation, and local date formatting.
- `prototype/reviewed-history.mjs` — loads the reviewed JSON file, checks both sheets and row sources, and supports search, pagination and date display.
- `prototype/styles.css` — responsive desktop and mobile layouts.
- `test/domain.test.mjs` — Node built-in test-runner coverage for frontend domain behavior.
- `test/reviewed-history.test.mjs` — checks reviewed data preservation, empty sheets, malformed files, timeouts, and retry.
- `docs/PROJECT_START.md` — product direction, team work split, and implementation order.
- `docs/DATA_STAGING_PLAN.md` — handling and review plan for client source records.
- `docs/CLIENT_DISCOVERY_AND_DEPLOYMENT.md` — client discovery questions, IONOS checklist, and production readiness gates.
- `docs/CLIENT_FEEDBACK_2026-12-02.md` — dated feedback, source-workbook findings, and open client questions.
- `docs/CLIENT_REQUESTS_2026-12-08.md` — additional client-requested capabilities, proposed implementation order, and confirmation/safety gates.
- `docs/CLIENT_MEETING_2026-12-04.md` — transcript-derived meeting brief, separating client requests, team proposals, and unresolved decisions.
- `prototype/reviewed-records.json` — client-reviewed historical health and tag-history rows with source references; do not treat as current medical guidance or a verified full herd roster.
- `presentations/` — project presentation artifacts.
- `deployment/ionos-demo/` — prepared static upload bundle for the separate `/demo/` path; this does not include the landing page.
- `.github/workflows/pages.yml` — publishes only `prototype/` to GitHub Pages when the frontend branch changes.
- On `php-backend`, `backend/` contains the Laravel API and `scripts/` contains backend helpers. Read `backend/README.md` before changing or deploying it.

## Branch roles and Git safety

Branches are distinct; inspect `git status --short --branch` before editing:

- `main` — shared default branch.
- `codex/field-records-prototype` — frontend prototype and project documentation work.
- `php-backend` — separate Laravel API prototype.

Do not merge, publish, or deploy a branch unless the user explicitly asks. Preserve unrelated user changes and do not stage generated or sensitive files.

## Setup and commands

Frontend requires Python 3 and Node.js:

```sh
npm start   # serves prototype/ at http://localhost:4173
npm test    # runs node --test
```

GitHub Pages publishes the static prototype at `https://njspence67.github.io/MagwoodProject/`. It serves the current six-view frontend and reviewed historical records; it does not connect the Laravel API, and new events remain local to each browser. For IONOS hosting, upload `deployment/ionos-demo/` into a separate web directory such as `/demo/`; do not overwrite the landing page. The landing-page source is not in this repository.

Backend commands are branch-specific. On `php-backend`, follow `backend/README.md` for setup, serving, testing, linting, and deployment requirements.

## Product and data safety

- Treat all prototype records as illustrative, not client-verified; never use them for ranch decisions.
- Preserve raw source data and provenance when staging imports. Flag duplicate/reused tags, uncertain identities, conflicting values, and approximate dates for human review. Never silently merge records or invent facts.
- Only show Health row counts after both sheets pass validation. Keep manual demo entry available during loading and errors. Offer a retry if the file is unavailable or invalid, and distinguish empty sheets from searches with no matches.
- Overview counts sample profiles, local form entries and reviewed source rows separately. None of these totals measures active herd size. Exclude built-in activity examples from browser counts. Show grazing entries and calf estimates in order of entry without inferring current paddock occupancy or due dates.
- Within Health, Vaccinations and Tag history keep separate searches and page numbers until reload. Search the entire selected sheet before paging in source order. Preserve duplicate rows, date qualifiers and source references. Shorten spreadsheet midnight timestamps for display only.
- Use immutable internal animal IDs. Visible tags can change or be reused.
- Animal profiles support adding notes and weights. Match browser-local field records by animal ID only. Keep herd-wide entries and reviewed historical records separate from sample profiles.
- Do not encode treatment, feeding, breeding, or culling recommendations until the client confirms the underlying rules and source.
- The client wants voice interaction, an app-store app, local weather/farm information and butcher prices, bull-feeding guidance, expected calf-birth tracking, tag/vaccination reminders, paddock-change reminders, grass/feed measurements, an AI Q&A tab, a one-stop-shop experience, and a guided demo. Manual expected-birth date entry and grass/feed length observations are prototyped as browser-local records; due dates, thresholds, and recommendations are not calculated pending client rules. Other requests remain future work; see `docs/CLIENT_REQUESTS_2026-12-08.md`.
- Treat projected births as estimates, care/feed/grazing reminders as dependent on client-approved rules and suitable expert sources, and local information as requiring a verified source/update time. AI answers must be scoped to approved sources and must not invent animal-care advice. Keep manual entry available if voice is unavailable.
- “App-store app” distribution is undecided. Consider an installable PWA first; confirm Apple/Google scope, budget, hosting fit, and who will maintain releases before promising store publication.
- The client approved public publication of the reviewed vaccination and tag-history dataset in the static GitHub Pages demo on December 9, 2026. Do not include unreviewed roster data, credentials, or other private client records in public site artifacts.
- The backend's JSON file repository is demo-only. Its README requires a production database adapter/migrations and authentication before production use. CORS is not authentication. Do not expose unauthenticated endpoints or store client records in the demo store.
- Keep credentials, `.env`, database dumps, private client records, logs, and generated dependencies out of Git and public web roots. Never repeat or commit secrets provided in chat or screenshots.

## Change and verification workflow

- Read relevant code and project notes before editing; follow established patterns and keep changes focused.
- Whenever project information changes or new client/team requirements, decisions, data findings, or status are recorded, update the relevant dated project note and keep this `AGENTS.md` aligned with stable project scope, current stack/branch state, and safety constraints. Preserve source and date when facts conflict; do not silently replace earlier evidence.
- Keep frontend/backend field names and event types aligned during integration. Provide loading, empty, validation, and network-error states.
- Add or update tests for logic changes. Run relevant checks when the user requests testing or verification, and report what was run.
- Review `git diff` and `git status` before finishing. Do not discard existing changes or include unrelated artifacts.
- For hosting work, preserve the landing page, publish the static demo to an isolated directory, and verify its URL and entry link. Keep the PHP API private until production storage, authentication, and deployment configuration are ready.
