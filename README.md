# Magwood Herd Management

Capstone demo for a phone-first herd-management workflow. The [published demo](https://njspence67.github.io/MagwoodProject/) runs on GitHub Pages. The team selected IONOS Starter for hosting. Compatibility checks for the separate Laravel API on `php-backend` are still pending.

## Start here

- Read `docs/PROJECT_START.md` for the recommended scope, team split, and provisional answers to unresolved questions.
- Use `docs/CLIENT_DISCOVERY_AND_DEPLOYMENT.md` for the next client meeting, database discovery questions, IONOS checklist, and production-readiness gates.
- Read `docs/CLIENT_MEETING_2026-12-04.md` for the meeting brief and `docs/CLIENT_REQUESTS_2026-12-08.md` for subsequent requests and prototype progress.
- Read `docs/DATA_STAGING_PLAN.md` before treating the client workbook as an active roster.
- Run the local server below to review this branch. The Herd roster is illustrative. Health loads client-reviewed history from `prototype/reviewed-records.json`.
- Review the [GitHub repository](https://github.com/njspence67/MagwoodProject) and [CAPSTONE TRELLO board](https://trello.com/b/s1IEApC3/capstone-trello) for the shared team plan.

The prototype uses plain HTML, CSS and JavaScript. New demo entries stay in the visitor's browser. **Reset demo** clears those entries and leaves the reviewed history intact. Use sample entries only. The demo provides no shared storage or backup.

## Run the prototype

    npm start

Open [the local demo](http://localhost:4173/). In **Health**, choose **Vaccinations** or **Tag history**. Search across the full list and use **Next** or **Previous** to browse results. Switching lists preserves each search and page until reload.

## Run the tests

    npm test

Node’s built-in tests cover tag search, event creation, dates, reviewed history loading, search and pagination.

## Current limitations

The static demo runs independently of the API. Keep the PHP prototype private until production storage, migrations, authentication, roles and a reviewed import process are ready. Offline synchronization and a verified roster remain future work. Historical entries do not establish current treatment protocols or animal identities.
