// Small helper functions shared by the pages (used by Members 2 and 3).
// Dates are stored as "YYYY-MM-DD" strings, so they can be compared with < and >
// (for example "2026-11-30" < "2026-12-07" is true).

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// "2026-12-07" -> "7 Dec 2026"
export function formatDate(dateText) {
  // "T00:00" makes the date start at midnight in local time
  const date = new Date(dateText + "T00:00");
  return `${date.getDate()} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
}

// Number of days from one date to another: daysBetween("2026-11-30", "2026-12-07") -> 7
export function daysBetween(fromText, toText) {
  const oneDay = 24 * 60 * 60 * 1000; // milliseconds in one day
  const from = new Date(fromText + "T00:00");
  const to = new Date(toText + "T00:00");
  return Math.round((to - from) / oneDay);
}

// Find one record by id. filter() keeps the match and [0] takes it (undefined if none).
export function getUser(users, userId) {
  return users.filter((u) => u.id === userId)[0];
}

export function getModule(modules, code) {
  return modules.filter((m) => m.code === code)[0];
}
