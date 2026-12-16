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
