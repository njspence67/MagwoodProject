# Magwood Client Meeting — December 4, 2026

**Source:** `Planning Meeting (Magwood and Capstone Group) 4DEC26.docx`
**Purpose:** Turn the meeting transcript into a working product brief. This note separates client-reported needs from team proposals and unresolved decisions. It is not a transcript or an approval to deploy client data.

## What the client described or requested

- **One operational home:** Bring herd activity, local agricultural information, weather, and useful reminders together. Repeatedly researching information and then relaying or saving it elsewhere is an efficiency problem.
- **Weather:** Current local conditions and an approximately four-to-five-day outlook, including precipitation, temperature/heat, severe-weather awareness, and regional drought context. The client connected weather information to field work, exposed feed, and planting. Display a source and update time; do not present observations as ranching advice.
- **Field records:** Vaccinations and tagging are frequent tasks. Field notes currently end up in phone notes, paper, and books, with administrative reconciliation later. Charleene prefers voice where it works; the client accepted a consistent manual flow as a fallback. A quick editable form is therefore required even if voice is explored.
- **Handoff:** Carlos described carrying much of the field work and Charleene handling administration. Timely shared records and concise process history could reduce later transcription and make handoff easier.
- **Two cattle paths:** The operation is primarily cow-calf, with calves usually sold through a stockyard. A developing feedlot/finishing subset may go to processing. Keep ordinary calf sales distinct from the smaller finishing workflow.
- **Identity:** The client described tag patterns that can encode a relationship to the dam, with color/type variants and suffixes, while tags can also be lost or replaced. Keep stable internal animal IDs and explicit, reviewed dam/calf links; never infer identity or parentage from a tag pattern alone.
- **Lifecycle practices:** The client described a heifer becoming a cow after its first calf and discussed retention based on calving history and age. Confirm precise definitions and thresholds before adding any prompts. The app should not classify or recommend culling automatically.
- **Devices:** Android phones and an Android tablet were identified; the tablet is used less often. Keep the interface phone-first.
- **Data handoff:** The client asked the team to specify the fields and format needed and offered to combine vaccination information in a workbook. The client expects the team to help load agreed records. Provide a small template and validate a sample with the client before import.
- **Follow-up:** The client was open to a ranch video or supervised walkthrough. Email was preferred for project materials. These are follow-up options, not completed actions.

## What was shown or proposed by the team

- The team showed the static demo with five views, illustrative records, and no connection to the client's database.
- The client referred the team to the supplied `Magwood HerdCycle Pro Herd Management.docx` and dashboard example for feature/tab direction. That proposal describes a broader module set; it remains a concept document, so the six current prototype destinations are a grouped proposal pending client confirmation.
- A dashboard mockup was discussed as visual inspiration. The client did not validate its metrics as operational facts.
- The team offered to connect the existing website's “Explore demo” link to the prototype. The conversation does not establish approval for a redesign or a production deployment with client data.
- Voice capture and centralized source links are product directions to prototype and validate, not delivered integrations.

## Reconciliation and safety notes

- The December 2 written feedback reports 15 acres planted for winter grazing in 2026; the December 4 meeting refers to 20 acres for the current winter period. Preserve both dated statements and ask whether 20 is a correction, separate field, or transcription/context difference. Do not display a single confirmed acreage yet.
- Existing weak cellular coverage means field testing is important. The meeting did not settle which actions must work offline or how multi-user sync/conflicts should behave. A local draft queue is a reasonable option to evaluate, not a confirmed requirement.
- The historical vaccination files are source records only. Do not turn their products, doses, or withdrawal notes into current health protocols without client and veterinarian confirmation.
- Client statements about feed, weather, pasture, breeding, and herd retention are context for recordkeeping. They do not authorize automated care, agronomic, feeding, or culling recommendations.

## Recommended next product slice

1. Phone-first dashboard with a short daily queue, verified herd counts only, and a local weather card once a source and cost/refresh limits are selected.
2. Fast structured vaccination and tag-change capture, with manual entry as the dependable path; make drafts editable before saving.
3. Animal search and history with immutable internal IDs, dated tag aliases, and explicit reviewed dam/calf relationships.
4. Separate cow-calf/stockyard sale tracking from a small feedlot/finishing path.
5. A client-reviewed sample import with source file/sheet/row provenance and unresolved items visibly held for review.

Voice input, offline synchronization, automated weather alerts, feed/forage guidance, and treatment schedules remain validation or later work. For a low-maintenance product, favor simple sourced display and robust record capture before integrations that need ongoing support.

## Decisions to get from Magwood

- Is the 2026 winter-grazing figure 15 or 20 acres, and which field/planting does it describe?
- Which official weather and drought sources should be used? Which conditions should be a dashboard card versus a notification, and how often should data refresh?
- Which record must be capturable in weak-signal areas, and can an entry wait on the phone until connectivity returns? What should happen if two people edit the same record?
- What exact tag format is used, including color/suffix, and which parent-child links are explicitly known?
- What do “heifer,” “cow,” and retention review mean in the client's practice? Should the app show source-backed review prompts only?
- Which workbook is current and authoritative? Can Carlos and the client review a small sample, including vaccination rows, before team-assisted import?
- Can the client provide the referenced grazing material and a short video or schedule a supervised walkthrough?

## Team follow-up

- **Frontend (Noah):** Prototype fast vaccination/tag capture and keep the weather card clearly sourced and timestamped; retain a clear manual path if speech entry is unreliable.
- **Data staging:** User reports client review is complete for the two vaccination workbooks and tag inventory. The demo uses the consolidated tracker's `Health` and `Tag History` sheets with source locations; verify the mapping against those reviewed source files. The larger herd roster and its review flags remain separate work.
- **Backend/integration:** Keep client data out of the demo JSON store. Confirm SQL, authentication, backup/restore, and IONOS constraints before production use.
- **Client liaison:** Ask the acreage, weather-source, offline, tag, and sample-review questions above; record answers with date and owner.
