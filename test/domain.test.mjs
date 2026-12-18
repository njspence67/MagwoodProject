import test from "node:test";
import assert from "node:assert/strict";
import {
  createDemoEvent,
  describeForageMeasurement,
  eventsForAnimal,
  overviewRecords,
  searchAnimals,
  toLocalDateInput,
} from "../prototype/domain.mjs";

const animals = [
  {
    id: "cow-20",
    tag: "#20 White",
    former: "#8 White",
    kind: "Cow",
    status: "Review current status",
    note: "Former tag needs verification.",
  },
  {
    id: "calf-1",
    tag: "Unassigned calf",
    former: "No tag recorded",
    kind: "Calf",
    status: "Needs identification",
    note: "Brown calf with white face.",
  },
];

test("search matches a current tag without case sensitivity", () => {
  assert.deepEqual(searchAnimals(animals, "#20 WHITE").map((animal) => animal.id), ["cow-20"]);
});

test("search matches former tags", () => {
  assert.deepEqual(searchAnimals(animals, "#8 white").map((animal) => animal.id), ["cow-20"]);
});

test("search matches temporary animal descriptions", () => {
  assert.deepEqual(searchAnimals(animals, "white face").map((animal) => animal.id), ["calf-1"]);
});

test("empty search returns a copy of all records", () => {
  const results = searchAnimals(animals, "  ");
  assert.deepEqual(results, animals);
  assert.notEqual(results, animals);
});

test("a former-tag search leads to records for the same ID even if the tag is reused", () => {
  const [animal] = searchAnimals(animals, "#8 White");
  const entry = { type: "Note", date: "2026-12-14", animalTag: animal.tag, notes: "Field check" };
  const note = createDemoEvent({ ...entry, animalId: animal.id, approximate: true });
  const weight = createDemoEvent({ ...entry, type: "Weight", animalId: animal.id,
    animalTag: animal.former, notes: "Weight recorded: 520 lb" });
  const records = [note, createDemoEvent({ ...entry, animalId: "cow-200" }),
    createDemoEvent({ ...entry, animalId: "Herd group" }), { text: animal.tag }, weight];
  const stored = JSON.parse(JSON.stringify(records));
  assert.deepEqual(eventsForAnimal(stored, animal.id), [note, weight]);
  assert.deepEqual(stored, records);
  assert.deepEqual(eventsForAnimal(stored, animals[1].id), []);
  assert.deepEqual(eventsForAnimal(stored, undefined), []);
  assert.deepEqual(eventsForAnimal(stored, "Herd group"), []);
});

test("blank field notes cannot add an empty activity entry", () => {
  assert.throws(() => createDemoEvent({ type: "Note", date: "2026-12-14", notes: "   " }), /Enter a note/);
});

test("overview counts source rows separately from sample profiles and local entries", () => {
  const seed = { type: "Herd update", text: "Sample" };
  const group = createDemoEvent({ type: "Note", date: "2026-12-17", notes: "Group note" });
  const older = { ...group, animalId: animals[0].id, time: "Just now" };
  const history = { status: "ready", records: {
    vaccinations: [{ Source: "A" }, { Source: "A" }], tag_history: [{ Source: "B" }]
  } };
  const summary = overviewRecords(animals, [group, older, seed], history);
  assert.equal(summary.profiles, animals.length);
  assert.deepEqual(summary.entries, [group, older]);
  assert.equal(summary.vaccinationRows, 2);
  assert.equal(summary.tagRows, 1);
  assert.deepEqual(overviewRecords(animals, [seed], history).entries, []);
});

test("unavailable history is distinct from two validated empty sheets", () => {
  for (const status of ["idle", "loading", "invalid", "unavailable"]) {
    const summary = overviewRecords([], [], { status });
    assert.equal(summary.vaccinationRows, null);
    assert.equal(summary.tagRows, null);
  }
  const empty = overviewRecords([], [], { status: "ready", records: { vaccinations: [], tag_history: [] } });
  assert.equal(empty.vaccinationRows, 0);
  assert.equal(empty.tagRows, 0);
  assert.equal(empty.lastGrazing, undefined);
  assert.equal(empty.lastEstimate, undefined);
});

test("overview respects entry order, keeps birth estimates separate and preserves approximate dates", () => {
  const measurement = createDemoEvent({ type: "Forage measurement", date: "2026-12-01" });
  const move = createDemoEvent({ type: "Paddock move", date: "2026-12-15" });
  const estimate = createDemoEvent({ type: "Expected birth", date: "2026-12-14", approximate: true });
  const birth = createDemoEvent({ type: "Birth", date: "2026-12-17" });
  const entries = [birth, measurement, estimate, move];
  const summary = overviewRecords([], entries, { status: "loading" });
  assert.deepEqual(summary.entries, [birth, measurement, estimate, move]);
  assert.equal(summary.lastGrazing, measurement);
  assert.equal(summary.lastEstimate, estimate);
  assert.match(summary.lastEstimate.meta, /approximate/);
  assert.equal(overviewRecords([], [move], { status: "loading" }).lastGrazing, move);
});

test("event creation keeps approximate dates and trims notes", () => {
  const record = createDemoEvent({
    type: "Birth",
    animalId: "cow-20",
    animalTag: "#20 White",
    date: "2026-11-16",
    notes: "  New calf observed  ",
    approximate: true,
  });

  assert.equal(record.animalId, "cow-20");
  assert.equal(record.text, "#20 White — New calf observed");
  assert.equal(record.meta, "2026-11-16 • approximate • local demo session");
});

test("event creation rejects missing and impossible dates", () => {
  assert.throws(() => createDemoEvent({ type: "Birth", date: "" }), /valid event date/);
  assert.throws(() => createDemoEvent({ type: "Birth", date: "2026-02-30" }), /valid event date/);
});

test("expected birth events retain the manually entered estimate date", () => {
  const record = createDemoEvent({
    type: "Expected birth",
    animalId: "cow-20",
    animalTag: "#20 White",
    date: "2027-03-14",
    notes: "Date supplied by ranch",
    approximate: true,
  });

  assert.equal(record.type, "Expected birth");
  assert.equal(record.text, "#20 White — Date supplied by ranch");
  assert.equal(record.meta, "2027-03-14 • approximate • local demo session");
});

test("forage measurement description preserves subject, value, unit, and location", () => {
  assert.equal(describeForageMeasurement({
    subject: "Grass length",
    value: "7.5",
    unit: "in",
    location: "Paddock 3",
  }), "Grass length: 7.5 in at Paddock 3");
});

test("forage measurements reject invalid values, units, subjects, and missing locations", () => {
  const valid = { subject: "Feed length", value: "0", unit: "cm", location: "North bunk" };
  assert.throws(() => describeForageMeasurement({ ...valid, value: "-1" }), /non-negative measurement/);
  assert.throws(() => describeForageMeasurement({ ...valid, value: " " }), /non-negative measurement/);
  assert.throws(() => describeForageMeasurement({ ...valid, unit: "kg" }), /inches or centimeters/);
  assert.throws(() => describeForageMeasurement({ ...valid, subject: "Feed amount" }), /valid measurement type/);
  assert.throws(() => describeForageMeasurement({ ...valid, location: " " }), /location is required/);
});

test("local date formatting uses the supplied local date", () => {
  const date = new Date(2026, 10, 16, 12, 0, 0);
  assert.equal(toLocalDateInput(date), "2026-11-16");
});
