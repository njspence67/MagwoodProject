import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { loadReviewedHistory } from "../prototype/reviewed-history.mjs";

const file = new URL("../prototype/reviewed-records.json", import.meta.url);
const reviewed = JSON.parse(await readFile(file, "utf8"));
const responseFor = data => async () => ({ ok: true, json: async () => data });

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
