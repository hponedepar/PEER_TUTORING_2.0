// =============================================================================
// seedData.js – fixed lists and small helper functions for Part 1
// (registration, login, Find a Tutor, profiles and tutor approval)
// -----------------------------------------------------------------------------
// The users and modules themselves live in mockData.js (initialUsers, initialModules)
// with the rest of the team's tables. There is no backend, so everything resets on refresh.
// `export` lets other files import these values (Lesson 13: separate files).
// =============================================================================

// All grades, best grade first. Tutors need at least MIN_TUTOR_GRADE in a module to teach it.
export const GRADES = ["A", "B+", "B", "C+", "C", "D+", "D"];
export const MIN_TUTOR_GRADE = "B+";

// Choices for the "Diploma" dropdown on the Register page.
export const DIPLOMAS = [
  "Diploma in Information Technology",
  "Diploma in Business Applications",
  "Diploma in Financial Technology",
  "Diploma in Digital Design and Development",
];

// Avatar colours, picked in turn for new users.
export const AVATAR_COLOURS = ["#2563eb", "#db2777", "#059669", "#7c3aed", "#ea580c", "#0891b2"];

// "C304" -> "C304 Cloud Development". If the module was deleted, just show the code.
// modules = the current module list from App state (staff can add/remove modules).
export function moduleLabel(code, modules) {
  // filter() keeps the module with this code; [0] takes it (undefined if none).
  const mod = modules.filter((m) => m.code === code)[0];
  if (mod) {
    return `${mod.code} ${mod.name}`;
  }
  return code;
}

// Average star rating of a tutor, e.g. reviews rated 5 and 4 -> 4.5. No reviews -> 0.
export function averageRating(user) {
  if (!user.reviews || user.reviews.length === 0) {
    return 0;
  }
  // reduce() adds up all the ratings into one number (Lesson 9).
  const total = user.reviews.reduce((sum, r) => sum + r.rating, 0);
  return total / user.reviews.length;
}

// true if the grade is the same as or better than MIN_TUTOR_GRADE.
// A smaller position in GRADES means a better grade ("A" is at 0, "B+" is at 1).
export function meetsMinGrade(grade) {
  const position = GRADES.indexOf(grade); // -1 means "not a real grade"
  return position !== -1 && position <= GRADES.indexOf(MIN_TUTOR_GRADE);
}
