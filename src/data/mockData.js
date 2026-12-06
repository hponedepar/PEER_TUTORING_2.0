// Mock data for CA1. Each array is shaped like a database table we will build in CA2.
// Teammates: add your own arrays / records in your own section so we don't get merge conflicts.

// "Today" is fixed so the demo always shows the same upcoming and past items.
export const TODAY = "2026-11-30";

// ---------------------------------------------------------------------------
// Shared tables (used by every member)
// ---------------------------------------------------------------------------

// User table (Member 1 owns this). One record per person.
// role: "student" | "tutor" | "staff"
// status (tutors only): "Pending" | "Approved" | "Rejected" · rejectReason is filled in when staff reject/revoke.
// Demo logins (no backend yet): every user below uses the password "password123",
// e.g. tutor 24011111 (Marcus, has sessions), tutor 22012345, student 25056789, staff staff@rp.edu.sg.
// Plain-text passwords are for CA1 only; the CA2 backend will store hashed passwords.
export const initialUsers = [
  {
    id: "u1", name: "Aisha Tan", email: "25012345@myrp.edu.sg", studentId: "25012345", password: "password123",
    diploma: "Diploma in Information Technology", year: 1, role: "student", status: "Approved",
    modules: [], bio: "", color: "#ea580c", joined: "2026-10-01", reviews: [],
  },
  {
    id: "u2", name: "Ryan Lim", email: "25023456@myrp.edu.sg", studentId: "25023456", password: "password123",
    diploma: "Diploma in Business Applications", year: 1, role: "student", status: "Approved",
    modules: [], bio: "", color: "#0891b2", joined: "2026-10-03", reviews: [],
  },
  {
    id: "u3", name: "Marcus Ong", email: "24011111@myrp.edu.sg", studentId: "24011111", password: "password123",
    diploma: "Diploma in Information Technology", year: 2, role: "tutor", status: "Approved",
    modules: [{ code: "C304", grade: "A" }, { code: "C219", grade: "B+" }],
    bio: "I explain React step by step with small examples you can try straight away.",
    color: "#2563eb", joined: "2026-08-18",
    reviews: [{ by: "Ryan Lim", rating: 5, text: "useState finally clicked for me.", date: "2026-11-24" }],
  },
  {
    id: "u4", name: "Priya Nair", email: "24022222@myrp.edu.sg", studentId: "24022222", password: "password123",
    diploma: "Diploma in Information Technology", year: 2, role: "tutor", status: "Approved",
    modules: [{ code: "C235", grade: "A" }],
    bio: "Databases and SQL. Bring the query that is confusing you and we'll fix it together.",
    color: "#db2777", joined: "2026-08-25", reviews: [],
  },
  {
    id: "u5", name: "Hannah Lee", email: "24033333@myrp.edu.sg", studentId: "24033333", password: "password123",
    diploma: "Diploma in Information Technology", year: 2, role: "tutor", status: "Pending",
    modules: [{ code: "C304", grade: "B+" }],
    bio: "Happy to help juniors get started with cloud development.",
    color: "#059669", joined: "2026-11-27", reviews: [],
  },
  {
    id: "u6", name: "Mr Lim Wei Ming", email: "lim_wei_ming@rp.edu.sg", studentId: "", password: "password123",
    diploma: "", year: null, role: "staff", status: "Approved",
    modules: [], bio: "School of Infocomm staff.", color: "#7c3aed", joined: "2026-08-01", reviews: [],
  },
  {
    id: "u7", name: "Alex Tan", email: "22012345@myrp.edu.sg", studentId: "22012345", password: "password123",
    diploma: "Diploma in Information Technology", year: 3, role: "tutor", status: "Approved",
    modules: [{ code: "C304", grade: "A" }, { code: "C236", grade: "A" }],
    bio: "Final-year IT student. I like breaking cloud topics into small steps with lots of diagrams.",
    color: "#2563eb", joined: "2026-08-04",
    reviews: [
      { by: "Jamie Lim", rating: 5, text: "Explained AWS IAM so clearly. Passed my CA!", date: "2026-10-12" },
      { by: "Sara Ng", rating: 4, text: "Patient and well prepared.", date: "2026-10-20" },
    ],
  },
  {
    id: "u8", name: "Priya Kumar", email: "22023456@myrp.edu.sg", studentId: "22023456", password: "password123",
    diploma: "Diploma in Financial Technology", year: 3, role: "tutor", status: "Approved",
    modules: [{ code: "C207", grade: "A" }, { code: "C208", grade: "B+" }],
    bio: "SQL nerd. Bring your ER diagrams and we'll fix them together.",
    color: "#db2777", joined: "2026-08-11",
    reviews: [{ by: "Daniel Koh", rating: 5, text: "Joins finally make sense.", date: "2026-09-30" }],
  },
  {
    id: "u9", name: "Wei Ming", email: "23034567@myrp.edu.sg", studentId: "23034567", password: "password123",
    diploma: "Diploma in Information Technology", year: 2, role: "tutor", status: "Approved",
    modules: [{ code: "C346", grade: "A" }, { code: "C209", grade: "B+" }, { code: "C208", grade: "A" }],
    bio: "Android and Java. Happy to go through past CA questions.",
    color: "#059669", joined: "2026-09-01", reviews: [],
  },
  {
    id: "u10", name: "Nur Aisyah", email: "23045678@myrp.edu.sg", studentId: "23045678", password: "password123",
    diploma: "Diploma in Information Technology", year: 2, role: "tutor", status: "Pending",
    modules: [{ code: "C235", grade: "A" }],
    bio: "Database fundamentals made simple.",
    color: "#7c3aed", joined: "2026-11-25", reviews: [],
  },
  {
    id: "u11", name: "Jamie Lim", email: "25056789@myrp.edu.sg", studentId: "25056789", password: "password123",
    diploma: "Diploma in Information Technology", year: 1, role: "student", status: "Approved",
    modules: [], bio: "", color: "#ea580c", joined: "2026-10-01", reviews: [],
  },
  {
    id: "u12", name: "Ms Lee", email: "staff@rp.edu.sg", studentId: "", password: "password123",
    diploma: "", year: null, role: "staff", status: "Approved",
    modules: [], bio: "School of Infocomm staff. I check tutor applications.", color: "#0891b2", joined: "2026-08-01", reviews: [],
  },
];

// TutorProfile table: there is no separate array any more. App.js builds the tutor
// profiles from the tutor users above (see `tutorProfiles` in App.js), so an approval
// in the Staff Panel shows up straight away in the Tutor Dashboard and the stats.
// Shape: { id, userId, status, statusNote, modulesTaught: [{ moduleCode, grade }] }
// A tutor profile's id is the same as the tutor's user id (e.g. "u3").

// ---------------------------------------------------------------------------
// Member 4 – Tutor dashboard & staff panel
// ---------------------------------------------------------------------------

// Module table. The module code is the primary key.
// Used by Register (tutor modules), Find a Tutor (filter) and the Staff Panel's Modules tab.
export const initialModules = [
  { code: "C207", name: "Database Systems" },
  { code: "C208", name: "Object Oriented Programming" },
  { code: "C209", name: "Advanced Object Oriented Programming" },
  { code: "C219", name: "Web Development Fundamentals" },
  { code: "C235", name: "Database Fundamentals" },
  { code: "C236", name: "Web Development" },
  { code: "C304", name: "Cloud Development" },
  { code: "C346", name: "Mobile App Development" },
];

// Assessment table (CA dates entered by RP staff).
export const initialAssessments = [
  { id: "a1", moduleCode: "C304", title: "CA1 Submission", date: "2026-12-07" },
  { id: "a2", moduleCode: "C235", title: "Lab Test", date: "2026-12-10" },
  { id: "a3", moduleCode: "C219", title: "CA2 Quiz", date: "2026-12-18" },
  { id: "a4", moduleCode: "C304", title: "Practical Quiz", date: "2026-11-20" },
];

// Slot table. tutorId is the tutor's user id. A tutor's available time. isBooked stops two students booking the same slot.
export const initialSlots = [
  { id: "s1", tutorId: "u3", date: "2026-11-24", startTime: "14:00", endTime: "15:30", isBooked: true },
  { id: "s2", tutorId: "u3", date: "2026-11-30", startTime: "10:00", endTime: "11:00", isBooked: true },
  { id: "s3", tutorId: "u3", date: "2026-12-02", startTime: "15:00", endTime: "16:00", isBooked: true },
  { id: "s4", tutorId: "u3", date: "2026-12-03", startTime: "13:00", endTime: "14:30", isBooked: true },
  { id: "s5", tutorId: "u3", date: "2026-12-04", startTime: "16:00", endTime: "17:00", isBooked: false },
  { id: "s6", tutorId: "u4", date: "2026-12-05", startTime: "09:00", endTime: "10:30", isBooked: true },
  { id: "s7", tutorId: "u3", date: "2026-11-18", startTime: "11:00", endTime: "12:00", isBooked: true },

  // ==================== MEMBER 2 (Alvin) START: extra open slots s8-s13 ====================
  // Added so students can test booking on the Booking page.
  { id: "s8", tutorId: "u3", date: "2026-12-01", startTime: "14:00", endTime: "15:00", isBooked: false },
  { id: "s9", tutorId: "u3", date: "2026-12-05", startTime: "13:00", endTime: "14:00", isBooked: false },
  { id: "s10", tutorId: "u3", date: "2026-12-10", startTime: "15:00", endTime: "16:00", isBooked: false },
  { id: "s11", tutorId: "u4", date: "2026-12-01", startTime: "09:00", endTime: "10:00", isBooked: false },
  { id: "s12", tutorId: "u4", date: "2026-12-02", startTime: "15:00", endTime: "16:00", isBooked: false },
  { id: "s13", tutorId: "u4", date: "2026-12-08", startTime: "10:00", endTime: "11:00", isBooked: false },
  // ==================== MEMBER 2 (Alvin) END: extra open slots s8-s13 ====================

  // Added by Member 3: slots (s14-s16; renumbered so they don't clash with Member 2's s8-s13) for Aisha's past sessions (to test My Sessions + reviews)
  { id: "s14", tutorId: "u4", date: "2026-11-20", startTime: "14:00", endTime: "15:00", isBooked: true },
  { id: "s15", tutorId: "u3", date: "2026-11-26", startTime: "10:00", endTime: "11:00", isBooked: true },
  { id: "s16", tutorId: "u4", date: "2026-11-27", startTime: "16:00", endTime: "17:00", isBooked: false },
];

// ---------------------------------------------------------------------------
// Session table (Member 3 owns this – Member 4 added a few records to test the dashboard)
// status: "Requested" | "Accepted" | "Completed" | "Cancelled" | "No-show"
// ---------------------------------------------------------------------------
export const initialSessions = [
  { id: "ses1", studentId: "u1", tutorId: "u3", slotId: "s3", moduleCode: "C304", topic: "React props and state", notes: "I keep mixing up props and state.", status: "Requested", cancelReason: "", lastReminderAt: "" },
  { id: "ses2", studentId: "u2", tutorId: "u3", slotId: "s4", moduleCode: "C219", topic: "CSS grid layout", notes: "", status: "Requested", cancelReason: "", lastReminderAt: "" },
  { id: "ses3", studentId: "u1", tutorId: "u3", slotId: "s2", moduleCode: "C304", topic: "Form validation", notes: "Before my CA1 submission.", status: "Accepted", cancelReason: "", lastReminderAt: "" },
  { id: "ses4", studentId: "u2", tutorId: "u3", slotId: "s1", moduleCode: "C304", topic: "useState basics", notes: "", status: "Completed", cancelReason: "", lastReminderAt: "" },
  { id: "ses5", studentId: "u1", tutorId: "u3", slotId: "s7", moduleCode: "C304", topic: "Lists and keys", notes: "", status: "No-show", cancelReason: "", lastReminderAt: "" },
  { id: "ses6", studentId: "u2", tutorId: "u4", slotId: "s6", moduleCode: "C235", topic: "SQL joins", notes: "", status: "Accepted", cancelReason: "", lastReminderAt: "" },
  // Added by Member 3: Aisha's past sessions so every My Sessions tab has data
  { id: "ses7", studentId: "u1", tutorId: "u4", slotId: "s14", moduleCode: "C235", topic: "Normalisation", notes: "", status: "Completed", cancelReason: "", lastReminderAt: "" },
  { id: "ses8", studentId: "u1", tutorId: "u3", slotId: "s15", moduleCode: "C304", topic: "Conditional rendering", notes: "When to use && vs ternary?", status: "Completed", cancelReason: "", lastReminderAt: "" },
  { id: "ses9", studentId: "u1", tutorId: "u4", slotId: "s16", moduleCode: "C235", topic: "ER diagrams", notes: "", status: "Cancelled", cancelReason: "Declined by tutor: clashes with my lab test", lastReminderAt: "" },
];

// ---------------------------------------------------------------------------
// Member 3 – Sessions, ratings & calendar
// ---------------------------------------------------------------------------

// Review table. One review per completed session (sessionId links them).
// rating: 1-5 stars, comment: 10-300 characters.
export const initialReviews = [
  { id: "r1", sessionId: "ses4", tutorId: "u3", studentId: "u2", rating: 5, comment: "Explained useState really clearly with examples!", createdAt: "2026-11-24" },
  { id: "r2", sessionId: "ses8", tutorId: "u3", studentId: "u1", rating: 4, comment: "Helpful, now I know when to use && or a ternary.", createdAt: "2026-11-26" },
];

// ---------------------------------------------------------------------------
// ==================== MEMBER 2 (Alvin) START: initialMessages ====================
// Message table. fromId / toId are user ids (u1, u3...). read: false means the receiver has not opened the chat yet.
// timeLabel is the time shown under the bubble. Messages are listed oldest first.
// ---------------------------------------------------------------------------
export const initialMessages = [
  { id: "m1", fromId: "u1", toId: "u3", text: "Hi Marcus! I just requested your Wednesday slot for C304.", timeLabel: "29 Nov, 22:41", read: true },
  { id: "m2", fromId: "u3", toId: "u1", text: "Hey Aisha, got it. Bring your CA1 code and we'll go through props and state.", timeLabel: "29 Nov, 23:02", read: false },
  { id: "m3", fromId: "u3", toId: "u1", text: "I'll confirm the room tomorrow.", timeLabel: "29 Nov, 23:03", read: false },
  { id: "m4", fromId: "u2", toId: "u4", text: "Hi Priya, is the SQL joins session still on for Saturday?", timeLabel: "28 Nov, 10:12", read: true },
  { id: "m5", fromId: "u4", toId: "u2", text: "Yup! Bring your lab sheet.", timeLabel: "28 Nov, 11:30", read: true },
];
// ==================== MEMBER 2 (Alvin) END: initialMessages ====================
