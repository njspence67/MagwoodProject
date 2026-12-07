# Magwood Herd Management

Capstone demo for a phone-first herd-management workflow. After the initial presentation, the team selected IONOS as the hosting provider (plan TBD) and a teammate created a Laravel/PHP API prototype on the separate `php-backend` branch. The PHP branch is the provisional backend direction pending an IONOS compatibility check; this checkout still contains the independent front-end prototype.

## Start here

- Read `docs/PROJECT_START.md` for the recommended scope, team split, and provisional answers to unresolved questions.
- Use `docs/CLIENT_DISCOVERY_AND_DEPLOYMENT.md` for the next client meeting, database discovery questions, IONOS checklist, and production-readiness gates.
- Read `docs/CLIENT_FEEDBACK_2026-12-02.md` for the latest client responses and reconciliation implications; the meeting transcript and referenced grazing document are still pending.
- Read `docs/DATA_STAGING_PLAN.md` before treating the client workbook as an active roster.
- Open `prototype/index.html` for the phone-first clickable demo. All displayed records are illustrative.
- Review the [GitHub repository](https://github.com/njspence67/MagwoodProject) and [CAPSTONE TRELLO board](https://trello.com/b/s1IEApC3/capstone-trello) for the shared team plan.

The prototype uses plain HTML, CSS, and JavaScript so the team can review the field workflows independently of the backend. It makes no network requests. Event forms collect type-specific demo details for births, weights, treatments, tag changes, and paddock moves. Events are stored only in that browser's local storage and can be cleared with **Reset demo**. This is not shared or backed up and must not be used for ranch records. The `php-backend` branch contains a separate Laravel API prototype; do not use its local JSON demo storage for real client data.

## Run the prototype

    npm start

Then open http://localhost:4173.

## Run the tests

    npm test

The tests cover tag search, approximate event creation, date validation, and local date formatting using Node’s built-in test runner.

## Current limitations

This front-end prototype does not connect to a backend and uses illustrative records. The PHP branch is not production-ready: it still needs a production database adapter/migrations, authentication and roles, reviewed client-data import, and front-end integration. Neither branch includes offline synchronization, approved medical protocols, or a client-verified roster. Do not use sample records for ranch decisions.
