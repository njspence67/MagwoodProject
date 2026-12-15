# Magwood Herd App Project Start

## Current target

The team has presented the demo and confirmed IONOS Starter hosting. The account is a legacy plan described as roughly equivalent to standard hosting; Starter is selected, while its actual runtime, deployment, backup, recovery, and renewal details still need verification. A teammate has uploaded a Laravel/PHP backend prototype on the separate `php-backend` branch. Keep it as the provisional backend path, but validate its deployment requirements against the account before production work. The client confirmed cellphone/Wi-Fi use with weak cellular areas and asked for a low-maintenance app that is easy to update. The static phone-first prototype remains the client-review surface while the team scopes field use and reconciles the consolidated workbook.

This document is a working recommendation. It does not represent client approval of the unresolved rules below. See [Client database and direction discovery](CLIENT_DISCOVERY_AND_DEPLOYMENT.md) for the next meeting agenda and backend/hosting readiness checklist.

The December 2 client feedback, December 4 meeting transcript, December 4 draft consolidated tracker, and additional client wants relayed December 8 are captured in [Client feedback intake](CLIENT_FEEDBACK_2026-12-02.md), the [meeting brief](CLIENT_MEETING_2026-12-04.md), and [Client-requested product capabilities](CLIENT_REQUESTS_2026-12-08.md). The consolidated workbook is explicitly unreconciled; its 239 animal rows include historical/provisional records and its Review tab contains 59 flags. Use it to guide client-assisted review, not as an import-ready source of truth.

## What the team workspace adds

- The earlier Trello plan focused on selecting services, splitting research, and preparing the demo that has now been presented. Use the board to track the next client meeting, database/hosting decision, and one end-to-end workflow instead of carrying forward the old demo milestone.
- The Trello backlog and December 8 client wants include voice, app-store distribution, local weather/farm information, butcher prices, bull-feeding guidance, calf birth/tag/vaccination tracking, paddock changes, forage/feed measurements, an AI Q&A tab, and a guided demo. Treat these as client-requested direction, then validate sources, approved rules, cost, and support before committing production behavior. See [Client-requested product capabilities](CLIENT_REQUESTS_2026-12-08.md) for the proposed sequence and guardrails.
- The Teams “data from client” folder contains the birthing workbook and a ZIP with four cattle photos. The ZIP does not contain the earlier eight-tab app proposal.
- The accessible OneNote tab currently shows an empty Loop paragraph rather than project notes. Trello is the clearer source for sprint planning until the notebook is populated.
- The `php-backend` branch now contains a Laravel 13 API prototype that preserves animal and event concepts and includes a local demo file store. It has not been integrated with the front end or deployed to IONOS. It has no production database adapter or authentication; the backend README explicitly blocks production herd endpoints until those are implemented.
- Client feedback gives the project concrete constraints: smartphones, Wi-Fi with weak cellular pockets, low maintenance/easy record updates, Elba/Coffee County context, rotational grazing and winter pasture notes, and a dated meat-processor fee quote. These details and their verification needs are in the client feedback intake note.

## Product order

1. Establish and search a client-reviewed herd baseline; preserve uncertain records for review.
2. Open an animal record that preserves identity when tags change or get reused, with explicit reviewed dam/calf links.
3. Make vaccination and tag-change capture quick and structured; retain dependable manual entry and let users correct a draft before saving.
4. Show history and a short daily queue on the dashboard. Add a local four-to-five-day weather view with source and update time after selecting a sustainable data source; keep alerts as sourced observations, not care or fieldwork recommendations.
5. Keep ordinary cow-calf/stockyard sales distinct from the developing feedlot/finishing workflow.
6. Validate the weak-signal workflow on Android phones. Decide whether local drafts and later sync are needed before implementing sync; voice input, notifications, AI, feed advice, and automated care guidance remain later slices. Production use still requires security, database, and backup readiness.

## Recommended work split

| Person | Ownership | Next deliverable |
|---|---|---|
| Noah, front end | Phone-first interaction design and prototype; align screens to a shared event and animal shape. | Roster, animal detail, quick event capture, overview, grazing view. |
| Brendan | Own the PHP backend and IONOS compatibility check; document the real database/auth route. | Backend review, exact hosting capability matrix, and deployment recommendation. |
| Mason | Client-data inventory and migration staging; keep raw notes and identify ambiguous matches. | Source-of-truth map, sample import, and client confirmation list. |
| Nicholas | Operations workflows, integration scenarios, and low-maintenance handoff. | Client meeting facilitation, workflow acceptance scenarios, and support/ownership outline. |

The names are a suggested split based on the current team, not an assessment of individual skills. Reassign if someone has a stronger fit for another workstream.

## Recommended answers to open questions

### 1. IONOS plan and runtime

Use the Laravel/PHP branch as the provisional backend direction; do not keep building a second backend in parallel. Before the team commits the hosting plan, verify the exact plan supports PHP 8.3+, the required Laravel extensions, the same PHP version in web and CLI, Composer installation/deployment, a reachable SQL database with PDO support, a private writable storage area, HTTPS, and a safe way to point the domain at `backend/public`. Ask IONOS whether the plan supplies automated database backups and how restoration works. If any requirement is missing or the client would have to manage a server, price a managed option before choosing a VPS. The production data must live in a database; the branch's JSON file store is only for local demo use. See the deployment checklist in [Client database and direction discovery](CLIENT_DISCOVERY_AND_DEPLOYMENT.md).

### 2. App name and earlier tab proposal

Use “Herd management” as a temporary label; do not invent a brand. The supplied `Magwood HerdCycle Pro Herd Management.docx` is a concept proposal, not a confirmed final information architecture. It describes dashboard, animal records, roster, quick add, voice, breeding/calendar, health, grazing/seasonal inputs, feedlot, butcher/sales, reports, AI, and help. The December 4 call showed the team’s five-view prototype; the client pointed to the supplied proposal and dashboard as UI references but did not approve a final tab list. Current six destinations—Overview, Herd, Health, Calendar, Grazing, Operations—are a practical grouped proposal for the next demo. Keep feedlot, butcher/sales, seasonal inputs, reports, and help as sections in Operations or the relevant workspace until the client confirms which deserve top-level tabs.

Treat “App Store app” as a future packaging idea. Start with a responsive web prototype; if the production hosting and field testing support it, make that web app installable as a PWA before considering native iPhone/Android store releases.

### 3. Breeding and calving dates

The workbook uses a 45-day step and then nine calendar months. Use that as the first compatibility default because it matches the client’s existing sheet. Store the two dates separately: “eligible to breed” and “projected calving.” Show a window and label it an estimate. Do not use the 90-day figure as a rule until the client explains it. Keep the interval configurable; a 283-day gestation calculation can be offered later if the client prefers it.

### 4. Culling flags

Make flags prompts for human review, never automatic removal. Start with configurable “no calf in two years” and “age review at 10 years” flags because those reflect the client’s notes. Show the underlying records and the reason. Treat a pregnancy check deadline, injury, teeth, or veterinary recommendation as recorded evidence only after the client confirms the rule.

### 5. Medicines and schedules

Import the listed product names and history, but leave future schedules unset until Carlos and Charleene provide veterinarian-approved protocols. The supplied medicine list is not a complete treatment plan. The UI can show “schedule not configured” and record product, date, dose as entered, and withdrawal information when supplied.

### 6. Paddocks and rotation

Start with Paddock 1 through Paddock 8 as editable placeholder names. Record group, from/to paddock, date, and notes. Show elapsed time since a move, but do not call a move overdue or give forage advice until the client supplies target graze/rest days and group rules. Include group identity from the beginning because the client is forming a separate herd.

### 7. Feed recipes and finishing costs

Start with actual feed logs: date, animal/group, number of buckets, bucket weight, ingredients, and cost where known. Allow a recipe to be entered without preloading the example 90% corn mix as an approved ration. Calculate costs only when the bucket weight, ingredient weights, and prices have confirmed units. Do not present feeding amounts as animal-care advice.

### 8. Current herd and tag history

The user reports client review is complete for the two vaccination workbooks and tag inventory. The demo now includes the consolidated tracker’s `Health` and `Tag History` sheets (336 health rows and 26 tag-history rows) with source references. This approval applies to those reviewed sheets, not automatically to the consolidated workbook’s full herd, birth, finance, or feed-out data. The tracker has historical/provisional animals and 59 review flags; keep those broader areas staged until the client confirms them. Preserve original notes and sheet/row. Give each animal an immutable ID; tags are dated aliases. Keep #1347 historical and do not infer the replacement bull’s identity.

### 9. Users, roles, and devices

Design mobile web first and support installation as a PWA if the hosting choice allows it. Propose three roles: owner/admin, field editor, and read-only helper. Provisionally, Charleene manages records and finances, Carlos records field events, and helpers get the least access they need. Confirm role assignments and whether both iPhone and Android must be supported before launch.

### 10. Notifications

For the demo, use in-app due lists and badges only. For a real release, begin with optional email reminders and browser push after the client chooses timing and recipients. Avoid paid SMS until the team has a budget and the client requests it.

The client has requested a local weather view and roughly four-to-five-day outlook. Research a reliable Coffee County source and its refresh, alert, and cost limits before choosing an integration; show source and retrieval time. Keep drought context sourced and informational. Butcher-price feeds remain deferred until processor coverage and any service costs are understood.

## Questions to take back to the client

- Confirm the reviewed `Health` and `Tag History` sheets match the two vaccination workbooks and tag inventory, including how blank/No/Yes and tag-link ambiguities should display. Separately identify the authoritative living-herd roster and how it is updated.
- Verify the November roster, current living animals, new bull identity, and how old/reused tags are distinguished.
- Confirm the 45-day / nine-month projection and explain the 90-day reference.
- Supply approved vaccine/deworm schedules and withdrawal periods.
- Name the paddocks, confirm target rotation ranges, and identify separate groups.
- Confirm feed bucket weight, recipe quantities, and ingredient costs.
- Confirm user devices, who will maintain records, access roles, preferred notifications, expected internet availability, and any existing eight-tab proposal.
- Ask the client to define “low maintenance”: who can enter and correct records, who is the ongoing contact, what training is realistic, and what service interruption or data-loss recovery they expect.
- Have Carlos and the client disposition the consolidated workbook's 59 broader roster/linkage flags before importing those sheets.
- Confirm whether the provided processor fee quote is current and how each per-pound/fixed fee is billed; request the referenced grazing-information document and confirm the acreage/paddock details.
- Review the [December 4 meeting brief](CLIENT_MEETING_2026-12-04.md): settle the 15-versus-20-acre discrepancy, weather sources/alert behavior, weak-signal entry/sync, tag conventions and explicit parentage, and a client-reviewed import sample.

## Updated implementation order

1. Review the `php-backend` branch contract and keep the frontend/backend field names aligned. Avoid production-like client data in the demo JSON store.
2. Treat the two vaccination workbooks and tag inventory as client-reviewed scope; verify the consolidated `Health` and `Tag History` mapping against them. Identify the authoritative herd roster and record ownership separately.
3. Stage remaining herd/birth/feed data only after preserving source sheet/row and verbatim notes; flag duplicate, missing, approximate, and conflicting entries for client review.
4. Verify the confirmed IONOS Starter account against the capability checklist before backend deployment. Record database availability, automatic backup/restore procedure, renewal cost, and who owns updates.
5. Implement the production database adapter and migrations, then authentication and roles, before putting real client data or public write access on the internet.
6. Wire the phone-first frontend to one complete read/write workflow and validate it with the client before importing the full herd history.
7. Prepare an operator handoff: simple user guide, account recovery, backup/restore owner, dependency-update owner, and a named support contact.

## Team working agreement

- Treat imported data as proposed until reviewed; preserve the original text and source.
- Use internal IDs for animal identity and tag history for visible numbers.
- Label estimated, approximate, and uncertain values in the interface.
- Keep care, ration, and culling suggestions advisory and traceable to confirmed rules.
- Integrate once each week against the same animal/event examples.
- Do not add AI or weather integrations until the roster, event history, and ownership of data are reliable.

## Prototype walkthrough for the next client review

Use one short, connected scenario:

1. Search the roster using a former tag and open the animal record.
2. Show the current tag and former tag together, with the identity marked for review.
3. Choose **Add note** or **Log weight**, save the dated entry, and show it under **Field records** on the same profile.
4. Record a herd move from one placeholder paddock to another.
5. Point out where estimated dates are labeled and where client confirmation is still needed.

Keep the demo data visibly labeled. The goal is to show the intended workflow, not to imply the November roster is verified.

## Local prototype

The static prototype uses an illustrative herd and loads reviewed historical records from a local JSON file. To load the JavaScript modules and history, run this command from the repository root and open [the local demo](http://localhost:4173/).

    python3 -m http.server 4173 --directory prototype

The prototype is for workflow review, not a production app. Do not treat its sample counts, dates, paddock timing, or animal statuses as client-confirmed data.
