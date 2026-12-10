# Client Direction, Database, and Hosting Discovery

Use this as the working agenda for the next herd-management meeting. The purpose is to leave with decisions and examples the team can implement, not a large list of feature ideas.

## Confirmed in December 2 feedback and December 4 meeting

- Ranch users expect to use cellphones and Wi-Fi; cellular coverage is weak in some areas. The exact offline tasks and sync expectations still need a field-workflow decision.
- The client wants a low-maintenance app that is easy to update. Clarify whether “update” means entering/editing ranch records or changing software, settings, and rules.
- The client asked the team to specify which data is needed and the import/input format. Bring a small sample template tied to the first agreed workflow.
- The client provided a dashboard mockup and identified Elba, Coffee County, Alabama, as the locality. Treat mockup counts and alert examples as illustrative.
- The client wants a centralized operational view, quick vaccination/tagging records, and current local weather with an approximately four-to-five-day outlook. Charleene prefers voice when practical, but the client accepts consistent manual input; weather sources, alert behavior, and voice workflow remain to be chosen. See the [meeting brief](CLIENT_MEETING_2026-12-04.md).
- The operation has a primary cow-calf/stockyard-sale path and a developing feedlot/finishing path. Keep them distinct in the data model and demo.
- Android phones and a less-used Android tablet were identified. Weak signal remains a known field condition, but offline queue and sync behavior are not yet decided.
- The client shared a processor fee quote and grazing details. They are recorded in [Client feedback intake](CLIENT_FEEDBACK_2026-12-02.md); confirm whether the figures/rates are still current before using them in calculations.
- IONOS Starter is the confirmed plan. The account is a legacy plan described as roughly standard-tier hosting; verify its actual capabilities, renewal cost, and recovery support. Plan selection is closed, but technical compatibility remains open.

## Static demo deployment status (December 9, 2026)

- The prepared `deployment/ionos-demo/` bundle matches the current prototype's HTML, JavaScript, CSS, and reviewed-records JSON. It is static-only and does not connect to the Laravel API.
- The supplied IONOS SFTP host is reachable on port 22, but the password shown in the shared screenshot was rejected for that SFTP account. Stop further password attempts to avoid locking the account. The IONOS control-panel login also requires an email verification code that is not currently available.
- Next step: have the hosting account owner provide working SFTP access (preferably a newly reset access-specific password through a secure channel) or restore access to the verification email. Once access works, upload the contents of `deployment/ionos-demo/` into `/demo/` only, preserve the existing landing page, then verify `https://herd.thesimplehomestead.com/demo/` and its Explore demo link.
- No access credentials are stored in the repository.

## GitHub Pages demo (December 9, 2026)

- The client approved public access to the reviewed vaccination and tag-history dataset used by the demo.
- `.github/workflows/pages.yml` publishes only `prototype/` to `https://njspence67.github.io/MagwoodProject/` when the frontend branch is updated. GitHub Pages serves the static UI and reviewed records; new demo events remain in each visitor's browser storage, and the Laravel API is not connected.
- Keep unreviewed roster records, credentials, and other private data out of public artifacts. The separate IONOS `/demo/` copy remains available as a hosting option after webspace access is restored.

## Recommended direction to propose

- Continue the responsive web demo and use the `php-backend` Laravel branch as the provisional backend. It already models animals, event history, groups, paddocks, and source provenance.
- Make the next usable slice a phone-friendly herd register, animal history, and quick vaccination/tag entry, with a sourced local weather card once source/refresh requirements are agreed. Keep breeding estimates, treatment reminders, finances, AI, and operational recommendations behind the verified core workflow.
- Treat the client's existing database as the authority until the client identifies a replacement. Stage a small copy for review; do not overwrite or silently clean the source records.
- Use the confirmed IONOS Starter account if it meets the runtime, deployment, database, backup, and recovery requirements below. Avoid a VPS unless a named person is willing to patch and administer it.
- Define “low maintenance” as few steps for ranch users plus a named technical owner, automatic backups, a documented restore process, and a predictable update/support plan. A hosted app still needs someone responsible for accounts, updates, and recovery.

## What the PHP branch currently gives us

The separate `php-backend` branch contains a Laravel 13 / PHP 8.3+ API prototype. It has endpoints and validation for animal records, events, groups, and paddocks, and a local JSON-file adapter so a demo can persist between requests. It also preserves source references such as document, sheet, row, and original text.

It is not yet a deployable ranch system. The branch README says its demo file store is not a production database or backup solution, and its production binding refuses herd endpoints until replaced. There is no production SQL adapter/migrations, authentication/roles, client workbook import, or frontend integration. CORS is not authentication. Keep actual client records out of the demo store until these gaps are addressed and reviewed.

The runtime is a real hosting constraint: Laravel 13 needs PHP 8.3 or later and its required extensions. IONOS documents Composer setup as requiring an SSH-enabled hosting plan. Verify the precise Starter account and web/CLI runtimes before backend deployment; the confirmed plan name alone does not establish compatibility. [Laravel deployment requirements](https://laravel.com/docs/13.x/deployment) · [IONOS Composer setup](https://www.ionos.com/help/hosting/using-php-for-web-projects/installing-php-composer-in-ionos-web-hosting/)

## Meeting flow (30–45 minutes)

1. **Show a real record:** Ask them to walk through one animal from the record they trust most. Follow the animal from identification to its latest update.
2. **Map where data lives:** Ask them to open the current files, sheets, software, paper notes, or devices they actually use. Identify which one wins when two records disagree.
3. **Walk one frequent task:** Have them describe or demonstrate what they do after a birth, treatment, weight, tag change, sale/death, or paddock move. Pick the most frequent and painful workflow for the first release.
4. **Resolve identities and uncertainty:** Use one animal with a reused/changed tag and one calf whose birth date or identity is uncertain. Ask how they know they are the same animal and what the app should display when they are unsure.
5. **Choose the first data slice:** Agree on a manageable import sample and who will review it. Decide which fields must be correct for the app to be useful.
6. **Check real-world use:** Ask where people will enter records, which phones they use, whether they have reception, and who will do routine entry and corrections.
7. **Define low-maintenance support:** Agree who owns accounts, who should receive reminders, how much training is realistic, and what happens if someone changes phones or the service is unavailable.
8. **Close with decisions:** Read back the decisions, open questions, owner, and date for each next action. Ask the client to correct the summary.

If time is short, prioritize steps 1–5. Those answers determine data design, import work, and the first screen flow.

## Questions for the client

### A. Existing database and records

1. When you say “database,” what do you mean in practice: Excel/Google Sheets, a ranch-management service, accounting software, paper books, phone notes, or a mix? Can you show us the actual version you use now?
2. Which file, sheet, or system is the **source of truth** for current animals? If two records disagree, who decides which one is right?
3. Who creates and updates those records, how often, and where do they do it? Are there backup copies or older versions we need to preserve?
4. How many active animals are there today? Which records are active, sold, dead, missing, or uncertain? Is the existing November workbook still current?
5. Which fields do you rely on for each animal (visual tag, ear tag, name/description, breed, sex, birth date, dam/sire, status, location, notes)? Which are essential and which can wait?
6. Are tags reused or changed? How do you distinguish two animals that had the same tag at different times? What should the app show if identity is uncertain?
7. What history must come across: births, weights, treatments, breeding, movement, sale/death, costs, attachments/photos? How far back is useful?
8. Can we receive a **copy** of one representative workbook/file, with private information removed if needed, and have someone identify the authoritative tabs, headers, formulas, units, and any abbreviations?
9. Do formulas or color conventions in the current sheets carry meaning? Are dates sometimes approximate, ranges, blank, or entered later than the event?
10. What should the app do with conflicts, duplicate IDs, missing values, and unclear matches: flag for a person, keep both source values, or leave the record out until confirmed?

### B. First workflow and product direction

11. Which task causes the most repeated effort or mistakes today? Please rank: finding an animal, recording a birth, treatment, weight, tag change, paddock move, breeding dates, feed/costs, sales, or something else.
12. Walk us through the last time you completed that task. What did you write down, what did you need to look up, and what happened next?
13. What would make you say after a short trial, “this is easier than our current process”? Can we agree on one or two observable success criteria?
14. Which information should appear first when opening the app? What should be one tap away while standing in the field?
15. Who is allowed to add, correct, archive, or delete records? Should corrections retain the original value and who changed it?
16. Do you need to print/export lists or share records with a veterinarian, processor, accountant, or family member? What format and what should be hidden?
17. Which proposed features are must-haves for the first use and which are later ideas? In particular, should recommendations, schedules, or dates be displayed only after an approved rule is supplied?

### C. Field conditions and low-maintenance use

18. Which cellphone types and browser versions are in use, and do multiple people need simultaneous access?
19. In the weak-signal areas, which actions must still work: viewing a roster, opening a record, drafting an event, or submitting an update? Is it acceptable for a saved draft to sync when service returns?
20. Would large buttons, minimal typing, saved common choices, barcode/tag scanning, speech-to-text, or photos help? Which would you use consistently?
21. Who will be the day-to-day record keeper and who can correct their mistakes? What is the simplest onboarding that would work for them?
22. When you say the app should be easy to “update,” do you mean adding and correcting herd records, changing app rules/settings, or installing software updates? Which routine tasks should ranch users be able to do without technical help?
23. Who should own the subscription, domain, admin login, and recovery email/phone after the capstone ends? Who is willing to be contacted when something breaks?
24. What level of downtime or lost-entry risk is acceptable? How often should data be backed up, and who should be able to restore it?
25. Are there records that should only be visible to particular people, such as costs, treatment notes, or contact details?

### D. Hosting and project constraints (team/client together)

26. Who can confirm the exact features and limits of the existing legacy IONOS account, and who owns its admin login? Can the account owner provide a redacted plan/runtime details view before deployment?
27. Is the plan acceptable only if it can run PHP 8.3+ and Laravel's required extensions, including PDO and the MySQL driver if we choose MySQL/MariaDB?
28. Does the plan provide SSH and Composer-compatible CLI access, and can the CLI use the same PHP version as web requests?
29. Can the domain document root point to the Laravel `backend/public` folder while keeping `.env`, source files, logs, and storage private?
30. Which SQL databases and limits are included? Are automated database backups included, what is their retention, and how does a restore work?
31. What recurring hosting, domain, database, email, backup, or support costs are acceptable? Who will pay them after the class project? (The legacy hosting account exists; verify any extra costs and renewals.)
32. Is a managed plan preferred even if it costs more than the cheapest tier, if it reduces maintenance? Who will own security updates and dependency upgrades?

## Suggested client decisions to record

At the end of the meeting, fill in:

| Decision | Client/team answer | Owner / due date |
|---|---|---|
| Authoritative current herd source |  |  |
| File/version and copy we can stage |  |  |
| First workflow to build |  |  |
| Fields required for that workflow |  |  |
| Identity/tag rule and uncertain-record handling |  |  |
| Users and edit/correction permissions |  |  |
| Phone types and connectivity/offline expectation |  |  |
| IONOS Starter capability, renewal cost, and backup/restore owner |  |  |
| Backup/restore and ongoing technical owner |  |  |
| Success criteria for the next demo/trial |  |  |

## IONOS plan verification checklist

Have the teammate who can access the account answer each item with a link or screenshot from the exact package, then run a deployment smoke check on a staging domain before adding client records.

- PHP 8.3+ is selectable for both the website and command line; Laravel-required extensions are enabled.
- SSH/CLI access allows the team to install locked Composer dependencies and run Laravel migrations/caches.
- A supported SQL database is included or separately priced; PHP has the database driver enabled and the database is reachable from the PHP app.
- The domain can serve from `backend/public`; application source, `.env`, logs, and private storage are not web-accessible.
- HTTPS certificates, private writable storage, environment configuration, and reasonable upload/storage limits are available.
- Automated backup coverage, retention, and a documented restore path are known. A backup is not considered reliable until a restore has been demonstrated.
- No always-running queue or Node server is needed for the current API scope. If later features add scheduled jobs, offline sync, push, or queues, re-check plan capabilities before promising them.
- The cost and renewal price fit a named budget owner; the client/team can retain account access and recover it after the course ends.

If any critical item fails, compare another managed PHP hosting option before falling back to an IONOS VPS. A VPS gives more control but creates regular server patching and recovery work, which conflicts with the low-maintenance goal unless a specific owner accepts that work.

## Team actions after the meeting

1. **Backend owner:** document the API's animal/event fields and update the proposed schema from client answers. Keep the demo store clearly separate from production data.
2. **Data owner:** create an import inventory (source file, tab, row count, headers, date/unit conventions, duplicate/uncertain rows). Preserve raw values and source locations; prepare a reviewed sample, not a blind full import.
3. **Frontend owner:** map the first agreed task into a phone flow; show what happens for missing/uncertain data and make field entry short. Use client language for labels.
4. **Integration owner:** connect one end-to-end flow to the API after the schema and validation are agreed; capture loading, empty, validation, and network error states.
5. **Operations owner:** confirm IONOS capabilities, budget, backups, account ownership, training, and support responsibilities. Write a one-page handoff before launch.
6. **Whole team:** review the meeting notes and demo data together; do not claim client data is verified until the client approves the import.

## What “ready for real data” means

- A production SQL database and migrations replace the JSON demo file store.
- Authentication, least-privilege roles, account recovery, and private deployment configuration are in place.
- A representative import has been reconciled by the client, with original values and provenance retained where appropriate.
- Create/read/correct flows preserve a history of important changes and handle duplicate/reused tags without merging animals silently.
- A backup has been restored successfully in a rehearsal; a named person knows the steps.
- The client has completed a short trial on their actual phones and confirmed the first workflow and support handoff.
