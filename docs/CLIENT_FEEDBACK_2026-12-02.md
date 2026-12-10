# Magwood Client Feedback Intake

**Received:** December 2, 2026
**Status:** Working notes from client feedback, source files, and the December 4 client meeting transcript. Additional client wants relayed December 8 are captured in [Client-requested product capabilities](CLIENT_REQUESTS_2026-12-08.md). See [December 4 meeting brief](CLIENT_MEETING_2026-12-04.md) for a dated summary separating requests, team proposals, and open decisions.

## What changed in our understanding

- The client expects to use cellphones and Wi-Fi on the ranch. Some locations have weak cellular service. The app should therefore be evaluated in those actual weak-signal areas; do not assume either reliable connectivity or a full offline requirement until the client confirms what work must continue without a connection.
- The client wants low maintenance and an app they can update easily. Clarify whether “update” means adding/editing cattle records, changing settings and rules, or maintaining the software. Design simple record updates for ranch users and assign the technical maintenance separately.
- The client asked the team to define what data is needed and how it should be provided or imported. The team should give them a short field template and a sample-import request after choosing the first workflow. Avoid requesting a complete history before agreeing on scope and review responsibilities.
- The client proposed administrator email accounts. Confirm the account owners and recovery contact directly with the client; keep addresses and credentials out of source control and public artifacts.
- The client supplied local context for Elba, Coffee County, Alabama, a USDA-certified processor, rotational grazing, round-bale hay, and winter grazing acreage.
- **Public client profile reviewed December 8:** Magwood Ranch's website describes Magwood “Triple-C & D” Cattle Ranch, LLC as a family-run cow-calf operation just outside Elba on Highway 125 North. It describes rotational grazing, commercial calves weaned at nine months, direct-sale beef, and fresh farm eggs; its beef is described as primarily grass-fed with optional grain feeding. The site states a mission focused on responsible ranching, animal care, sustainable practices, and land stewardship. Use this for the client-introduction slide and design context; verify current operating facts before encoding them as app rules. [Magwood Ranch](https://magwoodranch.com/).
- An example dashboard was supplied. It shows a dashboard-led layout with modules for herd, vaccinations, breeding, calving, pasture rotations, minerals, weather/drought, alerts, reports, and calendar. Treat it as a design reference, not an approved feature list or source of current animal counts. Do not reproduce the mock metrics or operational alerts as live facts.

## December 4 meeting transcript

The meeting transcript confirms and sharpens the client's priorities:

- **One operational home:** The client wants weather, local/agricultural reference information, herd activity, and actionable reminders gathered in one place. Carlos described repeatedly researching sources and then separately communicating or saving the results as an efficiency problem.
- **Weather and alerts:** They asked for local current conditions and roughly a four-to-five-day outlook, including rain/precipitation, temperature/heat, and severe-weather awareness. They also want drought information relevant to their Southeast Alabama area. The client connected weather to decisions such as field work, protecting exposed feed, and timing planting. This is a request for sourced information and reminders; it is not authorization to generate veterinary or agronomic prescriptions.
- **Field entry:** Vaccination and tagging are recurring high-effort tasks. Carlos described notes being captured across phone notes, paper, and books, then reconciled later. Charleene prefers voice entry when practical. The client explicitly accepted a consistent manual input flow if voice is not reliable or feasible. Therefore, quick structured entry is a core requirement; voice is a desired enhancement, not a launch dependency.
- **Workload and handoff:** Carlos described carrying most field operations while Charleene handles much of the administration. The app should make field records available to the admin user without a separate end-of-day transcription and retain enough history/process guidance for another person to take over.
- **Operation model:** The client described a cow-calf operation that typically sells calves at the stockyard and a developing feedlot/finishing activity for selected calves that may be processed. Both paths matter, but the first release should not conflate routine calf sales with the smaller finishing/processor workflow.
- **Cattle identity:** The client explained a possible numbering convention that relates calves to dams, with color/type variants and suffixes as a herd grows. Tags can still be lost or replaced. Use it as a client preference to test; keep immutable app IDs and explicit dam links so a tag pattern never silently asserts identity or parentage.
- **Animal lifecycle:** The client described heifers becoming cows after their first calf, and described herd-retention decisions based on calving productivity and age. These statements need precise confirmation before they become rules or alerts. Keep dated history and human-reviewed prompts; do not auto-classify, cull, or prescribe breeding actions.
- **Devices:** The client confirmed Android phones and an Android tablet. The tablet is used less often; phone-first layout remains the priority.
- **Data workflow:** The client asked the team to import the spreadsheets into the app and offered to combine vaccination records into the workbook if needed. The user later reported client review is complete for the two vaccination workbooks and tag inventory. The demo imports the consolidated tracker's `Health` and `Tag History` sheets, preserving source references (336 health rows; 26 tag-history rows). This does not verify the full consolidated tracker: the animal roster, births, finance/feed data, and 59 review flags remain a separate scope.
- **Visual direction:** The dashboard mockup was inspiration, and the team offered to connect the existing website's “Explore demo” button to the app. The client acknowledged the offer, but did not explicitly approve a production website redesign or deployment in the transcript.

### Conflict to reconcile

The December 2 written feedback reports 15 acres planted for winter grazing in 2026, while the December 4 meeting says 20 acres were planted for the current winter period. Record both statements with their dates and ask which acreage is correct before displaying an operational total. This may reflect a correction, a different field, or a transcription/context difference.

## Proposed product implications

1. Keep the responsive app phone-first. The prototype currently groups work into six destinations: Overview, Herd, Health, Calendar, Grazing, and Operations. Use the dashboard as the central daily landing view for today's record queue, local weather, and sourced reminders. Do not copy mock metrics.
2. Prioritize fast, structured field capture for vaccination and tagging, alongside birth, weight, treatment, move, and general notes. Voice can be explored after the manual flow is dependable; it must be possible to correct the interpreted entry before saving.
3. Design a local weather panel for current conditions and a four-to-five-day forecast, plus severe-weather and drought context if a reliable source is selected. Show source and “updated at” time. Use external data for observation/alerts, while planting and grazing actions remain client decisions until rules are confirmed.
4. For weak-signal areas, determine whether drafts may wait until the user regains a connection. If needed, design an explicit offline queue with a visible “saved on this phone / pending sync” state and duplicate/conflict review. Existing browser-local demo storage is not secure multi-user storage, backup, or production offline synchronization.
5. Keep proposed schedules, warnings, and recommendations separate from recorded facts. Weather, drought, forage, vaccine, mineral, breeding, and grazing alerts require reliable sources and client-approved thresholds before they become advice.
6. Model the primary cow-calf path (dam, calf, identity, history, calf sold) separately from the selected feedlot/finishing path (feed inputs, weights, costs, processor). Keep any processor fees configurable, dated, and confirmed before calculating costs.

## Consolidated workbook review

The uploaded `ChatGPT_Consolidated_Cattle_Tracker_4DEC26.xlsx` is a useful reconciliation aid, not a verified roster. Its accompanying notes explicitly say the full workbook has not been reconciled with the client and that the original source files remain unchanged. Per the user's later update, the client reviewed the vaccination workbooks and tag inventory; only the corresponding `Health` and `Tag History` sheets are included in the demo. Do not infer approval of the other tabs from this limited review.

Workbook contents reported in the accompanying notes and confirmed from sheet structure:

- 239 animal records, including historical and provisional animals, not just the current herd.
- 98 birth/calving records.
- 336 vaccination and treatment rows.
- 650 archived source rows.
- 59 review flags: 30 class conflicts, 19 birth-date or identity verification issues, 6 tag-detail questions, 2 dam/tag ambiguities, 1 sale/death overlap, and 1 sale arithmetic check.

The workbook keeps a `Source Archive`, separates animal records, tag history, births, health, pregnancy checks, events, feed records, and a `Review` queue, and uses permanent internal Animal IDs. It also carries formulas for age, breeding/calving estimates, weight gain, and costs. The notes state that formula expansion for newly added rows and all animal linkages have not been fully validated. Keep original files untouched, reconcile sample records with the client, and inspect formulas before relying on calculations.

An additional structural scan found 9 animal rows whose `Class (reported)` value is `Yes`; these rows were not present in the Review sheet as `Class conflict` flags. Add them to the manual review queue and confirm their classes against the source archive. This is one reason not to rely solely on the workbook’s prebuilt Review tab.

The workbook retains the existing 45-day postpartum plus nine-calendar-month convention as an estimate. Do not call an estimated breeding or calving date a confirmed pregnancy or event. Preserve the raw date and approximation status.

### Import guidance

- The reviewed vaccination/tag-history sheets are staged in the prototype. For animal profiles and herd totals, start with a client-reviewed sample of current adults, calves, and linked events; do not bulk-import all 239 animal rows.
- Keep permanent internal IDs separate from tag strings. Tag color/type and handwritten, white, yellow, green, or red descriptions may be part of the identifier and must be preserved as entered.
- Leave uncertain calves unassigned. Require a source-backed dam link and client review before attaching them.
- Import health entries as historical observations (“recorded as given,” “recorded as not given,” or “not recorded”). Do not derive current care schedules from old worksheets.
- Keep sold/deceased animals and historical recommendations with their effective dates and review state; do not let old “cows to sell” notes trigger current culling prompts.

## Health and vaccination records

The two supplied vaccination workbooks contain dated historical treatment and pregnancy-check notes from 2022 and 2023. The 2023 sheets contain veterinarian/doctor remarks and withdrawal intervals tied to those specific treatments and dates. Those are historical source records, not current protocols. The app may preserve product name, dose-as-entered, date, animal/tag-as-entered, “Yes/No/blank” status, notes, and source location after reconciliation. Do not turn historical medicine notes or withdrawal dates into current reminders or veterinary advice without the client and veterinarian confirming an up-to-date protocol.

## Grazing, feed, and processor facts to verify

Client feedback reports:

- Rotational grazing and round bales of hay.
- Winter grazing uses a planted mix of rye, ryegrass, and fertilizer. The client reports 20 acres planted in 2025 and 15 acres in 2026, with a stated range of 15–20 acres.
- A USDA-certified meat processor charges, as reported on December 2, 2026: $1/lb on hanging carcass weight for processing; $80 custom-kill fee; $95 inspected fee; $10 disposal fee; $1.10/lb for specialty cuts and organs; and $1.99/lb for ground-beef patties when requested.

Before adding calculations, ask whether these figures remain current, whether each is per animal/order or per pound, how charges are split between ranch and customer, and whether the quoted specialty-cut rate is additive to the base processing charge. Confirm grazing dates, paddock names, group movements, acreage, and desired tracking detail. The client referenced a separate grazing-information document from the Teams meeting invite; it was not among the files attached here and is still needed.

## Questions for the next client meeting

### Data and import

1. Which workbook/system is currently authoritative for the living herd? Is the December 4 consolidated tracker the preferred reconciliation workspace, or only a team-generated draft?
2. Can the client and Carlos review its 59 flags together? Who approves an animal identity, tag history, dam link, and current status?
3. Which data should be entered first: current roster, recent births, health history, or events? How much historical history is useful for the first release?
4. Would the client prefer a spreadsheet import template, a guided form, or a team-assisted import? Who will maintain the source copy after import?
5. Which fields and abbreviations should be used for tag color/type and “no tag/unknown identity” records?

### Weak-signal use and usability

6. In weak-service areas, what must users still be able to do: view a roster, open records, create draft events, or submit changes immediately?
7. Can a record wait to sync, and how soon must it reach other users? What should happen if two people edit the same animal offline?
8. Which phone models, screen sizes, and browsers should the team use in the field trial? Is there ranch Wi-Fi in the locations where data is entered?
9. When the client says they want to “update” the app easily, do they mean entering/editing ranch records or changing app rules, labels, and settings?

### Rules and dashboard

10. Which dashboard cards from the supplied mockup are genuinely useful on day one? Which should show only verified values?
11. What is the exact meaning of the 90-day breeding reference, compared with the workbook’s 45-day postpartum plus nine-month estimate?
12. What current, veterinarian-approved health protocols should be recorded, if any? Who is authorized to confirm them and withdrawal periods?
13. What grazing information should be tracked first, and are alerts desired now or only a record of actual moves?
14. Confirm the processor quote, billing basis, and whether the cost breakdown belongs in the ranch app or an export-only report.

### Ownership and support

15. Who should hold the administrator accounts and recovery method? Which users need edit, read-only, or finance access?
16. Who will own the IONOS account, domain, backups, renewals, and technical updates after the capstone? The IONOS Starter plan was confirmed December 8; verify this legacy account's actual features rather than relying on current plan names.
17. What training and support handoff would make the system comfortable for the client to keep using? What short process guide would help another person take over field records?
18. Which official weather/drought/agriculture sources should be surfaced, and which alerts should be notifications versus dashboard cards? How often should the app refresh them?
19. Confirm the winter-grazing acreage (15 or 20 acres for 2026) and the planting date/field; are these separate plots or a correction?
20. What field/tag format should represent a cow's successive calves (including color and suffix), and should this be only a visual tag convention or a formal parent-child linking rule?
21. Confirm the exact policy for a cow that does not calve in a year or across two breeding seasons, and what “around ten years” means in their own retention practice. Should the app only show a review flag?
22. Would the client be willing to provide a short ranch video or supervised field walkthrough to inform field-device and offline workflow design?

## Pending material

- Client/Carlos disposition of the consolidated tracker's 59 animal-roster/linkage flags and confirmation of the authoritative current roster.
- “Recommended Grazing Information For Magwood Triple C D 3DEC26” or the Google/source research material mentioned in the meeting invite; not attached in this batch.
- Client/Carlos review results for the consolidated workbook's 59 verification items.
- Confirmation of the legacy IONOS plan's PHP version/extensions, SQL connectivity, Composer/SSH access, document-root controls, and database backup/restore process.

## Sources reviewed

- `Magwood HerdCycle Pro Herd Management.docx` — broad concept and tab/module proposal. Treat advanced recommendations, analytics, integrations, and subscription tiers as aspirational until the client confirms scope.
- `codex_mega_prompt_herd_app.md` — team planning prompt with proposed architecture, phased scope, and extensive draft business rules. These are implementation hypotheses, not client-approved policy; especially defer health, feeding, culling, breeding, grazing, and AI rules until confirmed.
- `questions for magwood ranch Feedback 2DEC26.pdf` — client answers and supplied dashboard image.
- `ChatGPT Notes For Consolidated Cattle Tracking Workbook 4DEC26.docx` and `ChatGPT_Consolidated_Cattle_Tracker_4DEC26.xlsx` — draft consolidation description and review workbook.
- `CATTLE VACCINATIONS 13DEC2022.xlsx` and `CATTLE VACCINATIONS 6&20MAR2023.xlsx` — historical vaccination/pregnancy-check data and dated notes.
- `Copy of Birthing Dates Wkg 8NOV26 (1).xlsx` — original roster and birth-date workbook for historical reconciliation.
- `Planning Meeting (Magwood and Capstone Group) 4DEC26.docx` — client meeting transcript, summarized in [December 4 meeting brief](CLIENT_MEETING_2026-12-04.md).
