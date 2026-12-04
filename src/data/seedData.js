// Part 1 (registration, login, Find a Tutor, profiles, tutor approval): constants and helpers.
// The users and modules themselves now live in mockData.js (initialUsers, initialModules)
// with the rest of the team's tables. There is no backend, so everything resets on refresh.

// Best grade first. Tutors need at least MIN_TUTOR_GRADE in a module to teach it.
export const GRADES = ["A", "B+", "B", "C+", "C", "D+", "D"];
export const MIN_TUTOR_GRADE = "B+";

export const DIPLOMAS = [
  "Diploma in Information Technology",
  "Diploma in Business Applications",
  "Diploma in Financial Technology",
  "Diploma in Digital Design and Development",
];

// Avatar colours, picked in turn for new users.
export const AVATAR_COLOURS = ["#2563eb", "#db2777", "#059669", "#7c3aed", "#ea580c", "#0891b2"];

// Helpers shared by the Part 1 pages.
// modules = the current module list from App state (staff can add/remove modules).
export function moduleLabel(code, modules) {
  const mod = modules.find((m) => m.code === code);
  return mod ? `${mod.code} ${mod.name}` : code;
}

export function averageRating(user) {
  if (!user.reviews || user.reviews.length === 0) return 0;
  const total = user.reviews.reduce((sum, r) => sum + r.rating, 0);
  return total / user.reviews.length;
}

// true if grade is the same as or better than MIN_TUTOR_GRADE
export function meetsMinGrade(grade) {
  return GRADES.indexOf(grade) !== -1 && GRADES.indexOf(grade) <= GRADES.indexOf(MIN_TUTOR_GRADE);
}
