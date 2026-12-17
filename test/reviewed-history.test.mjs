import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { historyDate, historyPage, loadReviewedHistory } from "../prototype/reviewed-history.mjs";

const file = new URL("../prototype/reviewed-records.json", import.meta.url);
const reviewed = JSON.parse(await readFile(file, "utf8"));
const responseFor = data => async () => ({ ok: true, json: async () => data });

test("only spreadsheet midnight dates are shortened for display", () => {
  assert.equal(historyDate("2024-05-19T00:00:00"), "2024-05-19");
  for (const raw of ["2024-05-19T00:00:00Z", "2024-05-19T14:20:00", "May 2024", "Unknown"]) {
    assert.equal(historyDate(raw), raw);
  }
});

test("paging both sheets preserves all rows and their original order, including duplicates", () => {
  for (const rows of [reviewed.vaccinations, reviewed.tag_history]) {
    const original = JSON.parse(JSON.stringify(rows));
    const first = historyPage(rows);
    const collected = [];
    for (let page = 1; page <= first.pages; page++) {
      const result = historyPage(rows, "", page);
      assert.equal(result.first, collected.length + 1);
      assert.equal(result.count, rows.length);
      assert.ok(result.rows.length <= 10);
      collected.push(...result.rows);
    }
    assert.deepEqual(collected, original);
    assert.deepEqual(rows, original);
  }
});

test("search looks across pages at values, excluding empty cells and field names", () => {
  const rows = Array.from({ length: 21 }, (_, i) => ({
    "Old tag": i === 20 ? "HW #10" : null, "New tag historical": "#14 Y", Source: "Notebook"
  }));
  assert.deepEqual(historyPage(rows, "  hw #10  ").rows, [rows[20]]);
  assert.equal(historyPage(rows, "#14 y").count, 21);
  assert.equal(historyPage(rows, "NOTEbook", 2).first, 11);
  assert.equal(historyPage(rows, "old tag").count, 0);
  assert.equal(historyPage(rows, "null").count, 0);
  assert.equal(historyPage(rows, " ").count, 21);
});

test("filtered pages stay within range and empty results have no first row", () => {
  const rows = [{ Source: "Sheet A" }, { Source: "Sheet B" }];
  assert.equal(historyPage(rows, "B", 20).page, 1);
  assert.equal(historyPage(rows, "", 0).page, 1);
  for (const result of [historyPage([], ""), historyPage(rows, "none")]) {
    assert.equal(result.count, 0);
    assert.equal(result.pages, 0);
    assert.equal(result.first, 0);
    assert.deepEqual(result.rows, []);
  }
});

test("reviewed sheets retain every source, blank value and original row order", async () => {
  const copy = JSON.parse(JSON.stringify(reviewed));
  const result = await loadReviewedHistory(responseFor(copy));
  assert.equal(result.status, "ready");
  assert.deepEqual(result.records, reviewed);
});

test("either reviewed sheet can be empty without a load error", async () => {
  for (const sheet of ["vaccinations", "tag_history"]) {
    const data = { ...reviewed, [sheet]: [] };
    const result = await loadReviewedHistory(responseFor(data));
    assert.equal(result.status, "ready");
    assert.deepEqual(result.records[sheet], []);
  }
});

test("missing sheets, invalid rows and lost provenance cannot become a partial history", async () => {
  const row = reviewed.vaccinations[0];
  for (const data of [
    null, {}, { vaccinations: [] }, { tag_history: [] },
    { ...reviewed, vaccinations: "unknown" },
    { ...reviewed, tag_history: [null] },
    { ...reviewed, vaccinations: [row, { ...row, Source: "  " }] },
    { ...reviewed, vaccinations: [{ ...row, "Treatment date": {} }] },
    { ...reviewed, tag_history: [row] }
  ]) {
    assert.deepEqual(await loadReviewedHistory(responseFor(data)), { status: "invalid" });
  }
});

test("invalid JSON is distinct from an unavailable file", async () => {
  const broken = async () => ({ ok: true, json: async () => JSON.parse("{") });
  assert.deepEqual(await loadReviewedHistory(broken), { status: "invalid" });
  const offline = async () => { throw new TypeError("Offline"); };
  assert.deepEqual(await loadReviewedHistory(offline), { status: "unavailable" });
});

test("a stalled download is aborted", async () => {
  const stalled = (_, { signal }) => new Promise((_, reject) => {
    signal.addEventListener("abort", () => reject(signal.reason), { once: true });
  });
  assert.deepEqual(await loadReviewedHistory(stalled, 5), { status: "unavailable" });
});

test("retry revalidates the relative demo file after an HTTP failure", async () => {
  const calls = [];
  const request = async (url, options) => {
    calls.push([url, options.cache]);
    return calls.length === 1 ? { ok: false } : responseFor(reviewed)();
  };
  assert.deepEqual(await loadReviewedHistory(request), { status: "unavailable" });
  assert.equal((await loadReviewedHistory(request)).status, "ready");
  assert.deepEqual(calls, Array(2).fill(["./reviewed-records.json", "no-cache"]));
});
