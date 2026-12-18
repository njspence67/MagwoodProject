export function toLocalDateInput(date = new Date()) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return date.getFullYear() + "-" + month + "-" + day;
}

export function searchAnimals(animals, query = "") {
  const normalizedQuery = String(query).trim().toLocaleLowerCase();
  if (!normalizedQuery) return animals.slice();

  return animals.filter((animal) => {
    const searchable = [
      animal.tag,
      animal.former,
      animal.kind,
      animal.status,
      animal.note,
    ].filter(Boolean).join(" ").toLocaleLowerCase();

    return searchable.includes(normalizedQuery);
  });
}

// Tags can be reused. Keep the original entry order and ignore unlinked sample notes.
export function eventsForAnimal(events, animalId) {
  if (!animalId || animalId === "Herd group") return [];
  return events.filter((event) => event.animalId === animalId);
}

export function overviewRecords(animals, events, history) {
  // Every form entry, including older v1 entries, has an animal ID or "Herd group".
  // The three built-in examples have neither. Keep entry order even for backdated notes.
  const entries = events.filter(event => typeof event.animalId === "string" && event.animalId.trim());
  const reviewed = history.status === "ready" ? history.records : null;
  return {
    profiles: animals.length,
    entries,
    vaccinationRows: reviewed ? reviewed.vaccinations.length : null,
    tagRows: reviewed ? reviewed.tag_history.length : null,
    lastGrazing: entries.find(event => ["Forage measurement", "Paddock move"].includes(event.type)),
    lastEstimate: entries.find(event => event.type === "Expected birth")
  };
}

export function describeForageMeasurement({ subject, value, unit, location }) {
  const subjects = new Set(["Grass length", "Feed length"]);
  const units = { in: "in", cm: "cm" };
  const cleanSubject = String(subject || "").trim();
  const cleanLocation = String(location || "").trim();
  const cleanUnit = String(unit || "").trim();
  const rawMeasurement = String(value == null ? "" : value).trim();
  const measurement = Number(rawMeasurement);

  if (!subjects.has(cleanSubject)) throw new Error("Choose a valid measurement type.");
  if (!rawMeasurement || !Number.isFinite(measurement) || measurement < 0) throw new Error("Enter a non-negative measurement.");
  if (!Object.prototype.hasOwnProperty.call(units, cleanUnit)) throw new Error("Choose inches or centimeters.");
  if (!cleanLocation) throw new Error("A paddock or feed location is required.");

  return cleanSubject + ": " + measurement + " " + units[cleanUnit] + " at " + cleanLocation;
}

function isValidDateInput(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return date.getFullYear() === year
    && date.getMonth() === month - 1
    && date.getDate() === day;
}

export function createDemoEvent({
  type,
  animalId,
  animalTag,
  date,
  notes = "",
  approximate = false,
}) {
  const cleanType = String(type || "").trim();
  const cleanDate = String(date || "").trim();
  const cleanTag = String(animalTag || "Herd group").trim();
  const cleanNotes = String(notes || "").trim();

  if (!cleanType) throw new Error("Event type is required.");
  if (cleanType === "Note" && !cleanNotes) throw new Error("Enter a note before saving.");
  if (!isValidDateInput(cleanDate)) throw new Error("A valid event date is required.");

  const fallbackNote = cleanType === "Paddock move"
    ? "Move logged; add paddock details when confirmed."
    : "Record added in the demo.";

  return {
    type: cleanType,
    animalId: String(animalId || "Herd group"),
    text: cleanTag + " — " + (cleanNotes || fallbackNote),
    meta: cleanDate + (approximate ? " • approximate" : "") + " • local demo session",
    time: "Demo",
  };
}
