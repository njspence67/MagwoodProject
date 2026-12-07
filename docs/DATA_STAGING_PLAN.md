# Client Data Staging Plan

## Goal

Turn the client’s working notes into a review queue for the herd baseline. Keep the source workbook and documents unchanged. No record becomes active until a person confirms its identity and current status with the client.

## Source handling

- Use the `2026 Herd Roster` sheet in `Copy of Birthing Dates Wkg 8NOV26.xlsx` as the first review batch (header row plus 25 populated data rows). It is an import candidate, not a verified roster.
- The client-provided follow-up includes `ChatGPT_Consolidated_Cattle_Tracker_4DEC26.xlsx`, described as a consolidation aid that the client plans to reconcile with Carlos. It contains 239 animal rows (historical and provisional included), 98 birth rows, 336 health rows, 650 source-archive rows, and 59 review flags. Do not treat this as a newer verified master roster or import it wholesale.
- Preserve every original cell and source location. The initial source key can be `workbook + sheet + row + column`; store the original text alongside any normalized value.
- The workbook also contains older roster, pregnancy-check, birthing, sale, and accountability sheets. Keep them as historical evidence for reconciliation. Do not append their rows to the 2026 candidate list or merge by tag alone.
- A structural scan found 9 consolidated `Animals` rows where `Class (reported)` contains `Yes`; none are listed as `Class conflict` in the workbook's Review sheet. Add these rows to manual review against their source archive entries.
- Keep meeting notes and the client’s dated raw notes as separate sources. A meeting statement or handwritten note can support review, but does not silently overwrite a workbook entry.
- The supplied December 2022 and March/April/October 2023 vaccination workbooks are historical records. Preserve date, tag as written, product/dose as written, Yes/No/blank, remarks, source sheet, and row. Old medication instructions and withdrawal intervals must not become active protocols or reminders.

## Review order

1. Create one review item for each nonblank statement in the 2026 roster, including calf, sold, and deceased notes.
2. Sort items into adult animal, calf, identity/tag history, birth, weight, health/treatment, sale/processing, death, or unclassified note. Keep the source wording even when category is uncertain.
3. Match an adult to an internal ID only when the current or historical tag trail is supported by a source and has no unresolved conflict. Tags are aliases, not primary keys.
4. Link a calf to a dam only when the source says the relationship is known. Mark “possibly,” “not sure,” missing dam, approximate date, and visual description as unresolved metadata.
5. Ask the client to resolve identity, current living status, and any conflicting dates before importing accepted records.
6. Mark each reviewed source statement as `verified`, `needs client review`, `historical`, or `not imported`; retain reviewer and review date.
7. Have Carlos and the client review the consolidated workbook's existing Review sheet first. Resolve or defer each of its 59 items explicitly; the generated workbook notes say not all links and formula expansion have been validated.
8. Reconcile one small sample end to end (current adult, changed/reused tag, calf with known dam, calf with uncertain dam, historical treatment) before preparing a full import.

## Initial reconciliation flags

These examples are reasons to review, not conclusions about the herd:

- The 2026 roster describes #20 as formerly #8 and #33 as formerly #47. Preserve both tag pairs as proposed aliases until confirmed.
- The 2026 roster says #15 was Yellow and is now handwritten #09; the raw notes describe #15 as yellow handwritten #09. Confirm the exact old/new tag wording and whether color/type is part of the identifier.
- The 2026 roster says #22 was Yellow and is now handwritten #12; the raw notes call the old identifier “yellow handwritten #12.” Confirm before linking old records.
- The roster’s #14 “HW Yellow” entry reports a July 2026 calf; the raw notes separately say #14 was formerly handwritten #10. Confirm the mother’s identity and identifier trail.
- The roster has calves described by color/markings or photos, some with a “possibly” or missing dam. Keep them as unassigned calves until identified; do not create a confident dam link from proximity or appearance alone.
- Death and sale entries appear alongside current herd notes. Confirm status and effective date before treating an animal as active or removed.
- The workbook’s date calculations show the existing “45 days, then 9 months” convention. Preserve the source dates and calculation separately; have the client explain the separate 90-day reference before using it as a rule.

## Suggested data shape for the first import

| Record | Minimum fields | Import rule |
|---|---|---|
| Animal | `animal_id`, `record_status`, `kind`, `current_identifier`, `source_refs` | Generate an internal immutable ID. Import as `proposed` until identity/status are confirmed. |
| Identifier | `animal_id`, `value_raw`, `value_normalized`, `identifier_type`, `valid_from`, `valid_to`, `source_ref`, `review_status` | Keep every tag as a dated alias. Never infer that a repeated number means the same animal. |
| Event | `event_id`, `animal_id` (nullable), `event_type`, `event_date_raw`, `date_precision`, `details_raw`, `source_ref`, `review_status` | Store exact, approximate, month-only, and unknown dates distinctly. Do not invent missing dates. |
| Relationship | `from_animal_id`, `to_animal_id`, `relationship_type`, `source_ref`, `confidence`, `review_status` | Use for dam/calf only when supported. Leave the link unresolved when the source says “possibly” or “not sure.” |

Raw notes remain available for audit. Normalized fields are additions; they do not replace the wording supplied by the client.

## Client confirmation list

- Which adult animals are currently living and in the herd? What is each animal’s current tag and known former tags?
- Are the former/current tag pairs for #14, #15, #20, #22, #33, and #96 correct? Are any tag numbers reused?
- Which pictured or described calves belong to which dams? Which calves remain untagged or unidentified?
- Which sale, processing, and death notes need a date or status correction?
- Which dates are exact versus approximate? What does the separate 90-day reference mean compared with the workbook’s 45-day plus nine-month convention?
- Which consolidated-tracker rows/fields does the client and Carlos accept as a working source, and which remain unresolved? Can the client approve a sample import row-by-row?
- Are old vaccination and pregnancy-check sheets complete enough for historical recordkeeping? Confirm that they should remain historical and provide current veterinarian-approved instructions separately if reminders are wanted.
- Confirm the weak-signal workflow: which records need to be viewable or recordable without a reliable connection, and whether a queued draft is acceptable until sync.

## Team work split

- **Mason:** stage the source statements and maintain the client confirmation list.
- **Noah:** keep the interface clear about proposed, uncertain, historical, and verified records; preserve source notes on the animal timeline.
- **Brendan:** translate the reviewed fields into the database/API shape after the hosting decision.
- **Nicholas:** draft acceptance scenarios for an animal with former tags, an unassigned calf, and a confirmed status change.

## Acceptance check for the first batch

The batch is ready to load only when each source row has a review status, every accepted adult has an internal ID, uncertain calves remain unlinked, raw wording is retained, and the client has confirmed the active roster and relevant tag aliases. Keep medical schedules, culling decisions, and feed recommendations out of this import until the responsible client or veterinarian confirms them.

## Sources reviewed

- `Copy of Birthing Dates Wkg 8NOV26.xlsx`, especially `2026 Herd Roster`, `Birthing Dates`, and legacy roster/status sheets.
- `ChatGPT_Consolidated_Cattle_Tracker_4DEC26.xlsx` and its companion notes, which state the consolidation is unreconciled and enumerate the review flags.
- `CATTLE VACCINATIONS 13DEC2022.xlsx` and `CATTLE VACCINATIONS 6&20MAR2023.xlsx`, historical treatment/pregnancy-check sources.
- `questions for magwood ranch Feedback 2DEC26.pdf`, client answers on data handoff, connectivity, ease of updating, local operations, processor costs, and dashboard reference.
- `Capstone raw data from client.docx`.
- `Capstone.docx` meeting notes.
- `Teams Meet to Discuss Herd Management App Development.docx` meeting transcript.
- `Planning Meeting (Magwood and Capstone Group) 4DEC26.docx` client meeting transcript; its workflow decisions and unresolved questions are summarized in [CLIENT_MEETING_2026-12-04.md](CLIENT_MEETING_2026-12-04.md).
