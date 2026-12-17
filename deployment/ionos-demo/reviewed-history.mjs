// Keep the recorded calendar day without applying the viewer's time zone.
export function historyDate(value) {
  return String(value).replace(/^(\d{4}-\d{2}-\d{2})T00:00:00$/, "$1");
}

// Search values only. A column label or an empty cell should never produce a match.
export function historyPage(rows, query = "", requestedPage = 1) {
  const pageSize = 10;
  const term = query.trim().toLowerCase();
  const matches = term ? rows.filter(row => Object.values(row).some(value =>
    value != null && String(value).toLowerCase().includes(term)
  )) : rows;
  const pages = Math.ceil(matches.length / pageSize);
  const page = Math.max(1, Math.min(requestedPage, pages));
  const start = (page - 1) * pageSize;
  return {
    rows: matches.slice(start, start + pageSize),
    count: matches.length, page, pages, first: matches.length ? start + 1 : 0
  };
}

// A missing sheet or source must never look like an empty history.
function validSheet(rows, fields) {
  return Array.isArray(rows) && rows.every(row =>
    row && typeof row.Source === "string" && row.Source.trim() &&
    fields.every(field => Object.hasOwn(row, field) &&
      (row[field] === null || ["string", "number", "boolean"].includes(typeof row[field])))
  );
}

export async function loadReviewedHistory(request = fetch, timeoutMs = 15000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await request("./reviewed-records.json", {
      signal: controller.signal, cache: "no-cache"
    });
    if (!response.ok) return { status: "unavailable" };
    const data = await response.json();
    if (!validSheet(data?.vaccinations, ["Treatment date", "Tag at treatment", "Product / dose in source", "Given?"]) ||
        !validSheet(data?.tag_history, ["Old tag", "New tag historical", "Date", "Notes"])) {
      return { status: "invalid" };
    }
    return { status: "ready", records: data };
  } catch (error) {
    return { status: error instanceof SyntaxError ? "invalid" : "unavailable" };
  } finally {
    clearTimeout(timer);
  }
}
