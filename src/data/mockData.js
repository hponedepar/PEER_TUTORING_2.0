// Mock data for CA1. Each array is shaped like a database table we will build in CA2.
// Teammates: add your own arrays / records in your own section so we don't get merge conflicts.

// "Today" is fixed so the demo always shows the same upcoming and past items.
export const TODAY = "2026-11-30";

// ---------------------------------------------------------------------------
// Shared tables (used by every member)
// ---------------------------------------------------------------------------

// User table. role: "student" | "tutor" | "admin"
export const initialUsers = [
  { id: "u1", name: "Aisha Tan", email: "25012345@myrp.edu.sg", role: "student" },
  { id: "u2", name: "Ryan Lim", email: "25023456@myrp.edu.sg", role: "student" },
  { id: "u3", name: "Marcus Ong", email: "24011111@myrp.edu.sg", role: "tutor" },
  { id: "u4", name: "Priya Nair", email: "24022222@myrp.edu.sg", role: "tutor" },
  { id: "u5", name: "Hannah Lee", email: "24033333@myrp.edu.sg", role: "tutor" },
  { id: "u6", name: "Mr Lim Wei Ming", email: "lim_wei_ming@rp.edu.sg", role: "admin" },
];

// TutorProfile table. status: "Pending" | "Approved" | "Suspended" | "Rejected"
export const initialTutorProfiles = [
  { id: "t1", userId: "u3", status: "Approved", statusNote: "", modulesTaught: [{ moduleCode: "C304", grade: "A" }, { moduleCode: "C219", grade: "B+" }] },
  { id: "t2", userId: "u4", status: "Approved", statusNote: "", modulesTaught: [{ moduleCode: "C235", grade: "A" }] },
  { id: "t3", userId: "u5", status: "Pending", statusNote: "", modulesTaught: [{ moduleCode: "C304", grade: "B" }] },
];

// ---------------------------------------------------------------------------
// Member 4 – Tutor dashboard & staff panel
// ---------------------------------------------------------------------------

// Module table. The module code is the primary key.
export const initialModules = [
  { code: "C219", name: "Web Development Fundamentals" },
  { code: "C235", name: "Database Fundamentals" },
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

// Slot table. A tutor's available time. isBooked stops two students booking the same slot.
export const initialSlots = [
  { id: "s1", tutorId: "t1", date: "2026-11-24", startTime: "14:00", endTime: "15:30", isBooked: true },
  { id: "s2", tutorId: "t1", date: "2026-11-30", startTime: "10:00", endTime: "11:00", isBooked: true },
  { id: "s3", tutorId: "t1", date: "2026-12-02", startTime: "15:00", endTime: "16:00", isBooked: true },
  { id: "s4", tutorId: "t1", date: "2026-12-03", startTime: "13:00", endTime: "14:30", isBooked: true },
  { id: "s5", tutorId: "t1", date: "2026-12-04", startTime: "16:00", endTime: "17:00", isBooked: false },
  { id: "s6", tutorId: "t2", date: "2026-12-05", startTime: "09:00", endTime: "10:30", isBooked: true },
  { id: "s7", tutorId: "t1", date: "2026-11-18", startTime: "11:00", endTime: "12:00", isBooked: true },

  // ==================== MEMBER 2 (Alvin) START: extra open slots s8-s13 ====================
  // Added so students can test booking on the Booking page.
  { id: "s8", tutorId: "t1", date: "2026-12-01", startTime: "14:00", endTime: "15:00", isBooked: false },
  { id: "s9", tutorId: "t1", date: "2026-12-05", startTime: "13:00", endTime: "14:00", isBooked: false },
  { id: "s10", tutorId: "t1", date: "2026-12-10", startTime: "15:00", endTime: "16:00", isBooked: false },
  { id: "s11", tutorId: "t2", date: "2026-12-01", startTime: "09:00", endTime: "10:00", isBooked: false },
  { id: "s12", tutorId: "t2", date: "2026-12-02", startTime: "15:00", endTime: "16:00", isBooked: false },
  { id: "s13", tutorId: "t2", date: "2026-12-08", startTime: "10:00", endTime: "11:00", isBooked: false },
  // ==================== MEMBER 2 (Alvin) END: extra open slots s8-s13 ====================
];

// ---------------------------------------------------------------------------
// Session table (Member 3 owns this – Member 4 added a few records to test the dashboard)
// status: "Requested" | "Accepted" | "Completed" | "Cancelled" | "No-show"
// ---------------------------------------------------------------------------
export const initialSessions = [
  { id: "ses1", studentId: "u1", tutorId: "t1", slotId: "s3", moduleCode: "C304", topic: "React props and state", notes: "I keep mixing up props and state.", status: "Requested", cancelReason: "", lastReminderAt: "" },
  { id: "ses2", studentId: "u2", tutorId: "t1", slotId: "s4", moduleCode: "C219", topic: "CSS grid layout", notes: "", status: "Requested", cancelReason: "", lastReminderAt: "" },
  { id: "ses3", studentId: "u1", tutorId: "t1", slotId: "s2", moduleCode: "C304", topic: "Form validation", notes: "Before my CA1 submission.", status: "Accepted", cancelReason: "", lastReminderAt: "" },
  { id: "ses4", studentId: "u2", tutorId: "t1", slotId: "s1", moduleCode: "C304", topic: "useState basics", notes: "", status: "Completed", cancelReason: "", lastReminderAt: "" },
  { id: "ses5", studentId: "u1", tutorId: "t1", slotId: "s7", moduleCode: "C304", topic: "Lists and keys", notes: "", status: "No-show", cancelReason: "", lastReminderAt: "" },
  { id: "ses6", studentId: "u2", tutorId: "t2", slotId: "s6", moduleCode: "C235", topic: "SQL joins", notes: "", status: "Accepted", cancelReason: "", lastReminderAt: "" },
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
