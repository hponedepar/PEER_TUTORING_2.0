// Small helper functions shared by the pages.
// Dates are stored as "YYYY-MM-DD" strings, so they can be compared with < and >
// (for example "2026-11-30" < "2026-12-07" is true).

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// "2026-12-07" -> "7 Dec 2026"
export function formatDate(dateText) {
  const parts = dateText.split("-");
  const day = Number(parts[2]);
  const month = MONTHS[Number(parts[1]) - 1];
  return `${day} ${month} ${parts[0]}`;
}

// Turn "YYYY-MM-DD" into a Date object at midnight (local time).
function toDate(dateText) {
  const parts = dateText.split("-");
  return new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
}

// Turn a Date object back into "YYYY-MM-DD".
function toText(date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

// addDays("2026-12-07", -7) -> "2026-11-30"
export function addDays(dateText, days) {
  const date = toDate(dateText);
  date.setDate(date.getDate() + days);
  return toText(date);
}

// Number of days from one date to another: daysBetween("2026-11-30", "2026-12-07") -> 7
export function daysBetween(fromText, toTextValue) {
  const oneDay = 24 * 60 * 60 * 1000;
  return Math.round((toDate(toTextValue) - toDate(fromText)) / oneDay);
}

// "14:30" -> 870 (minutes since midnight), so two times can be compared and subtracted.
export function toMinutes(time) {
  const parts = time.split(":");
  return Number(parts[0]) * 60 + Number(parts[1]);
}

// Find one record by id. Returns undefined if not found.
export function getUser(users, userId) {
  return users.find((u) => u.id === userId);
}

export function getModule(modules, code) {
  return modules.find((m) => m.code === code);
}
