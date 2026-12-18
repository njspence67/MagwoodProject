# Client-Requested Product Capabilities

**Recorded:** December 8, 2026
**Source:** Client wants relayed by the capstone project owner.
**Status:** Captured as requested outcomes; details, rules, data sources, costs, and release order still need confirmation.

## Product goal

The client wants an easy, accessible “ONE STOP SHOP” that brings the farm's herd records, reminders, local information, and questions into one place. They also want a demo video or presentation that walks them through the product.

## Requested capabilities

- Voice interaction, including speaking to the app and voice-assisted entry.
- A mobile app distributed through an app store.
- Local weather and local farm information.
- Local butcher prices.
- A dedicated AI question-and-answer tab.
- Bull feeding guidance: what to feed and when.
- Recording expected calf birth dates.
- Knowing when to tag and vaccinate a calf.
- Knowing when cows should move to another paddock.
- Recording grass and feed length/height.
- One place for the information, with a simple, accessible interface.
- A demo video or presentation that explains how to use the app.

## Delivery and data guardrails

1. Keep the manual record workflow usable without voice. Voice input should show a draft for correction before saving and must not silently create or alter an animal record.
2. Treat expected birth dates as estimates unless the client confirms a birth. Preserve the source and confidence/approximation state; ask which breeding-date convention to use.
3. Tagging, vaccination, feeding, and paddock reminders need client-approved rules. Feeding and vaccination guidance must come from the client's confirmed protocol and, where appropriate, their veterinarian. Do not invent a ration, dosage, or care schedule.
4. Show the source and last-updated time for weather, farm references, and butcher prices. Confirm which locations, providers, update frequency, and price units the client expects, and whether manual updates are acceptable if no reliable free feed exists.
5. Grass/feed length should be an observation with a date, unit, location/paddock, and optional note/photo. Any threshold or grazing recommendation needs client-confirmed rules.
6. Scope the AI tab after the record model and approved information sources are stable. Confirm what questions it should answer, what farm data it may use, and how it should handle questions outside its sources. Keep answers traceable and avoid unsupported animal-care advice.
7. Confirm whether “App Store app” means Apple App Store, Google Play, or both. Evaluate an installable web app/PWA as the lower-maintenance first release; native store publication adds accounts, review, updates, and ongoing support requirements.
8. Build the walkthrough around one practical task from start to finish. Confirm whether the client wants a recorded demo video, a live presentation, or both, plus the intended audience and length.

## Suggested implementation sequence

1. Make the six current workspaces feel like one product: Overview, Herd, Health, Calendar, Grazing, and Operations.
2. Prioritize calf expected-birth tracking and client-approved tag/vaccination reminders, while clearly labeling estimates and configurable rules.
3. Add sourced local weather and farm reference information, then evaluate butcher-price entry or feeds after data source and cost checks.
4. Add grass/feed measurement capture and client-approved paddock reminder settings.
5. Explore voice capture after the manual workflow is reliable; include review-before-save and a manual fallback.
6. Define and prototype the AI Q&A tab only after deciding allowed sources, data access, and safe responses.
7. Decide PWA versus app-store distribution after confirming devices, hosting, budget, and who maintains releases.
8. Prepare the client walkthrough presentation/video as part of each reviewable demo increment.

## Prototype progress (December 11, 2026)

- The Grazing view now supports browser-local grass/feed length observations with measurement type, date, unit, paddock/feed location, and an optional note. It displays recent observations in the same view.
- The capture flow records observations only. It does not calculate target lengths, determine readiness, or recommend paddock moves; client-confirmed rules are still required for those features.

## Prototype progress (December 13, 2026)

- Calendar now supports manually entering an expected calf date, an optional ranch-supplied note, and an approximate-date flag. Expected dates appear in the Calendar view.
- The prototype does not infer due dates from breeding records. Confirm the client's date convention before adding any calculation or reminder rules.

## Prototype progress (December 14, 2026)

- In the review branch, search Herd for the sample former tag `#8 White`, open `#20 White`, and choose **Add note** or **Log weight**. Saving returns to **Field records** with the newest entry first. Closing the profile preserves the search.
- Entries stay in the browser and follow the sample animal's internal ID. A matching tag alone cannot attach another animal's entries or reviewed Health records to a profile.

## Prototype progress (December 15, 2026)

- The Health review branch shows **Try again** when the history file fails to load, takes longer than 15 seconds, or lacks required columns or row sources. The timeout is a demo setting. Both manual entry buttons remain available while history is unavailable.
- Health displays counts only after both sheets pass validation. Empty sheets have their own messages. A search with no matches leaves the source count visible.
- A local browser walkthrough simulated a failed request and an invalid file. Retrying restored search across 336 vaccination rows and 26 tag-history rows without reloading the page. The reviewed file and public demo were unchanged.

## Prototype progress (December 16, 2026)

- The review branch adds **Vaccinations** and **Tag history** at the top of Health. Each list remembers its search and page until reload. **Clear** resets the active search. These are prototype design choices for the phone workflow discussed on December 4.
- Search checks values across the selected sheet before showing 10 rows per page in source order. Phones show labeled fields, including the source and any tag date qualifier. Spreadsheet dates ending in `T00:00:00` show the calendar day without changing the reviewed file.
- To review locally, search Vaccinations for `2022`, choose **Next**, switch to Tag history and search for `HW #10`. Return to Vaccinations and check that page two and the search are still visible. The tag search shows historical values only and does not assign a current identity.

## Overview review (December 17–18, 2026)

- The December 4 meeting left dashboard metrics unverified. The review branch replaces the fixed totals with six sample profiles, the number of demo entries in this browser, and separate counts for the 336 vaccination rows and 26 tag-history rows in the reviewed file. The sample profiles include a historical example. Active herd size remains unknown.
- Select either history count to open its list in Health. A failed download shows **Unavailable** until a successful retry. A validated empty sheet shows zero.
- Overview shows the four most recently added entries and an **Older entries** section for the rest. The latest grazing entry and manually entered calf estimate replace placeholder progress bars and calendar dates on Overview. Entry order is independent of the date on each record.
- Local walkthrough with sample data confirmed that five entries survived reload and that **Reset demo** cleared only those entries. The reviewed file stayed unchanged.
