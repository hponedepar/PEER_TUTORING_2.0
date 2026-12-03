// Starting data for the app (Part 1: registration & tutor approval).
// There is no backend, so everything lives in App state and resets on refresh.

// Modules a tutor can teach. The Staff Panel's Modules tab can manage this list later.
export const MODULES = [
  { code: "C207", name: "Database Systems" },
  { code: "C208", name: "Object Oriented Programming" },
  { code: "C209", name: "Advanced Object Oriented Programming" },
  { code: "C235", name: "IT Security Fundamentals" },
  { code: "C236", name: "Web Development" },
  { code: "C304", name: "Cloud Development" },
  { code: "C346", name: "Mobile App Development" },
];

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

// role: "student" | "tutor" · status (tutors only): "Pending" | "Approved" | "Rejected"
export const INITIAL_USERS = [
  {
    id: 1,
    name: "Alex Tan",
    email: "22012345@myrp.edu.sg",
    studentId: "22012345",
    diploma: "Diploma in Information Technology",
    year: 3,
    role: "tutor",
    status: "Approved",
    modules: [
      { code: "C304", grade: "A" },
      { code: "C236", grade: "A" },
    ],
    bio: "Final-year IT student. I like breaking cloud topics into small steps with lots of diagrams.",
    color: "#2563eb",
    joined: "2026-08-04",
    reviews: [
      { by: "Jamie Lim", rating: 5, text: "Explained AWS IAM so clearly. Passed my CA!", date: "2026-10-12" },
      { by: "Sara Ng", rating: 4, text: "Patient and well prepared.", date: "2026-10-20" },
    ],
  },
  {
    id: 2,
    name: "Priya Kumar",
    email: "22023456@myrp.edu.sg",
    studentId: "22023456",
    diploma: "Diploma in Financial Technology",
    year: 3,
    role: "tutor",
    status: "Approved",
    modules: [
      { code: "C207", grade: "A" },
      { code: "C208", grade: "B+" },
    ],
    bio: "SQL nerd. Bring your ER diagrams and we'll fix them together.",
    color: "#db2777",
    joined: "2026-08-11",
    reviews: [{ by: "Daniel Koh", rating: 5, text: "Joins finally make sense.", date: "2026-09-30" }],
  },
  {
    id: 3,
    name: "Wei Ming",
    email: "23034567@myrp.edu.sg",
    studentId: "23034567",
    diploma: "Diploma in Information Technology",
    year: 2,
    role: "tutor",
    status: "Approved",
    modules: [
      { code: "C346", grade: "A" },
      { code: "C209", grade: "B+" },
      { code: "C208", grade: "A" },
    ],
    bio: "Android and Java. Happy to go through past CA questions.",
    color: "#059669",
    joined: "2026-09-01",
    reviews: [],
  },
  {
    id: 4,
    name: "Nur Aisyah",
    email: "23045678@myrp.edu.sg",
    studentId: "23045678",
    diploma: "Diploma in Information Technology",
    year: 2,
    role: "tutor",
    status: "Pending",
    modules: [{ code: "C235", grade: "A" }],
    bio: "Security fundamentals made simple.",
    color: "#7c3aed",
    joined: "2026-11-25",
    reviews: [],
  },
  {
    id: 5,
    name: "Jamie Lim",
    email: "25056789@myrp.edu.sg",
    studentId: "25056789",
    diploma: "Diploma in Information Technology",
    year: 1,
    role: "student",
    status: "Approved",
    modules: [],
    bio: "",
    color: "#ea580c",
    joined: "2026-10-01",
    reviews: [],
  },
];

// Helpers shared by the Part 1 pages.
export function moduleLabel(code) {
  const mod = MODULES.find((m) => m.code === code);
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
