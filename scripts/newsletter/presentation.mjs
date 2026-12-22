// Display bounds exactly as modeled; do not clip them into access instructions.
export function windowDetails(w) {
  const sun = w.sunset == null || !w.sunsetLocal
    ? "Sunset unavailable."
    : `Sunset ${w.sunsetLocal}; low ${w.lowTime > w.sunset ? "after sunset" : w.sunrise != null && w.lowTime < w.sunrise ? "before sunrise" : "between sunrise and sunset"}.`;
  return `Predicted tide interval ${w.windowStartLocal}-${w.windowEndLocal}. Daylight overlap ${w.daylightMin} min. ${sun}`;
}

export function speciesLabel(sp) {
  const common = typeof sp.commonName === "string" ? sp.commonName.trim() : "";
  const scientific = typeof sp.scientificName === "string" ? sp.scientificName.trim() : "";
  return common && scientific ? `${common} (${scientific})` : common || scientific || "Unidentified taxon";
}

export function accessNote(slug) {
  // NPS hours.htm, checked December 22, 2026. Not inferred from tide data.
  return slug === "san-diego-ca"
    ? "Cabrillo: NPS lists tidepool/coastal-area closure at 4:30 PM; the park is closed on Christmas Day. The modeled interval does not establish public access."
    : "";
}
