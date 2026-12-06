import { useState } from "react";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Toast from "./components/Toast";

import HomePage from "./pages/HomePage";
import StyleGuidePage from "./pages/StyleGuidePage";
import TutorDashboardPage from "./pages/TutorDashboardPage";
import AdminPage from "./pages/AdminPage";
import MySessionsPage from "./pages/MySessionsPage";
import CalendarPage from "./pages/CalendarPage";

import {
  TODAY,
  initialUsers,
  initialTutorProfiles,
  initialModules,
  initialAssessments,
  initialSlots,
  initialSessions,
  initialReviews,
} from "./data/mockData";

// Starter shell. Add your page to `pages` below and it appears in the nav.
// Keep shared data in App state and pass it down to pages through props.

// Mock login for CA1 (Member 2's role switcher / CA2 authentication will replace this).
const CURRENT_TUTOR_ID = "t1"; // Marcus Ong
const CURRENT_ADMIN_ID = "u6"; // Mr Lim Wei Ming
const CURRENT_STUDENT_ID = "u1"; // Aisha Tan (Member 3: My Sessions)

function App() {
  const [page, setPage] = useState("home");
  const [toast, setToast] = useState(null);

  // ----- Shared data (lifted up to App so every page sees the same data) -----
  const [users] = useState(initialUsers);
  const [tutorProfiles] = useState(initialTutorProfiles);
  const [modules, setModules] = useState(initialModules);
  const [assessments, setAssessments] = useState(initialAssessments);
  const [slots, setSlots] = useState(initialSlots);
  const [sessions, setSessions] = useState(initialSessions);
  const [reviews, setReviews] = useState(initialReviews);

  const myTutorProfile = tutorProfiles.find((p) => p.id === CURRENT_TUTOR_ID);
  const tutorUser = users.find((u) => u.id === myTutorProfile.userId);
  const adminUser = users.find((u) => u.id === CURRENT_ADMIN_ID);
  const studentUser = users.find((u) => u.id === CURRENT_STUDENT_ID);

  // Numbers shown as red badges in the nav bar.
  const requestCount = sessions.filter((s) => s.tutorId === CURRENT_TUTOR_ID && s.status === "Requested").length;
  const pendingTutorCount = tutorProfiles.filter((p) => p.status === "Pending").length;

  const pages = [
    { id: "home", label: "Home" },
    { id: "mySessions", label: "My Sessions" },
    { id: "calendar", label: "Calendar" },
    { id: "dashboard", label: "Tutor Dashboard", badge: requestCount },
    { id: "admin", label: "Staff Panel", badge: pendingTutorCount },
    { id: "styles", label: "Style Guide" },
    // { id: "browse", label: "Find a Tutor" },
  ];

  function navigate(newPage) {
    setPage(newPage);
    window.scrollTo(0, 0);
  }

  // type: "success" | "info" | "error"
  function showToast(message, type = "success") {
    setToast({ message, type, id: Date.now() });
  }

  // =========================================================================
  // Member 4 – Tutor dashboard handlers
  // Each handler will call one CA2 API endpoint (shown in the comment).
  // =========================================================================

  // Change one session and keep all the others the same.
  function changeSession(sessionId, changes) {
    setSessions(sessions.map((s) => (s.id === sessionId ? { ...s, ...changes } : s)));
  }

  // PATCH /api/sessions/:id/status  { status: "Accepted" }
  function handleAcceptSession(sessionId) {
    changeSession(sessionId, { status: "Accepted" });
    showToast("Session accepted. The student has been notified.");
  }

  // PATCH /api/sessions/:id/status  { status: "Cancelled", cancelReason }
  function handleDeclineSession(sessionId, reason) {
    const session = sessions.find((s) => s.id === sessionId);
    const cancelReason = reason ? `Declined by tutor: ${reason}` : "Declined by tutor";
    changeSession(sessionId, { status: "Cancelled", cancelReason: cancelReason });
    // Free the slot again so another student can book it.
    setSlots(slots.map((slot) => (slot.id === session.slotId ? { ...slot, isBooked: false } : slot)));
    showToast("Request declined. The slot is open again.", "info");
  }

  // PATCH /api/sessions/:id/status  { status: "Completed" }
  function handleCompleteSession(sessionId) {
    changeSession(sessionId, { status: "Completed" });
    showToast("Session marked as completed. The student can now rate it.");
  }

  // PATCH /api/sessions/:id/status  { status: "No-show" }
  function handleNoShow(sessionId) {
    changeSession(sessionId, { status: "No-show" });
    showToast("Recorded as a no-show. Staff can see it in the no-show rate.", "info");
  }

  // POST /api/sessions/:id/reminders
  function handleSendReminder(sessionId) {
    changeSession(sessionId, { lastReminderAt: TODAY });
    showToast("Reminder sent to the student (simulated in CA1).");
  }

  // POST /api/slots  { date, startTime, endTime }
  function handleAddSlot(newSlot) {
    const slot = { id: `s${Date.now()}`, tutorId: CURRENT_TUTOR_ID, isBooked: false, ...newSlot };
    setSlots([...slots, slot]);
    showToast("Slot added. Students can book it now.");
  }

  // DELETE /api/slots/:id
  function handleDeleteSlot(slotId) {
    setSlots(slots.filter((s) => s.id !== slotId));
    showToast("Slot removed.", "info");
  }

  // =========================================================================
  // Member 4 – Staff panel handlers
  // =========================================================================

  // POST /api/modules  { code, name }
  function handleAddModule(newModule) {
    setModules([...modules, newModule]);
    showToast(`${newModule.code} added to the module list.`);
  }

  // DELETE /api/modules/:code
  function handleDeleteModule(code) {
    setModules(modules.filter((m) => m.code !== code));
    showToast(`${code} removed.`, "info");
  }

  // POST /api/assessments  { moduleCode, title, date }
  function handleAddAssessment(newAssessment) {
    setAssessments([...assessments, { id: `a${Date.now()}`, ...newAssessment }]);
    showToast(`${newAssessment.moduleCode} ${newAssessment.title} added to the calendar.`);
  }

  // DELETE /api/assessments/:id
  function handleDeleteAssessment(assessmentId) {
    setAssessments(assessments.filter((a) => a.id !== assessmentId));
    showToast("CA date removed.", "info");
  }

  // =========================================================================
  // Member 3 – My Sessions handlers (student side)
  // =========================================================================

  // PATCH /api/sessions/:id/status  { status: "Cancelled", cancelReason }
  function handleCancelSession(sessionId, reason) {
    const session = sessions.find((s) => s.id === sessionId);
    changeSession(sessionId, { status: "Cancelled", cancelReason: `Cancelled by you: ${reason}` });
    // Free the slot again so another student can book it.
    setSlots(slots.map((slot) => (slot.id === session.slotId ? { ...slot, isBooked: false } : slot)));
    showToast("Session cancelled. Your tutor has been told and the slot is open again.", "info");
  }

  // POST /api/reviews  { sessionId, rating, comment }
  function handleAddReview(sessionId, rating, comment) {
    const session = sessions.find((s) => s.id === sessionId);
    const newReview = {
      id: `r${Date.now()}`,
      sessionId: sessionId,
      tutorId: session.tutorId,
      studentId: CURRENT_STUDENT_ID,
      rating: rating,
      comment: comment,
      createdAt: TODAY,
    };
    setReviews([...reviews, newReview]);
    showToast("Thanks! Your review helps other juniors pick a tutor.");
  }

  // ----- Page switching (React Router will replace this in CA2) -----
  let content;
  if (page === "styles") {
    content = <StyleGuidePage onToast={showToast} />;
  } else if (page === "dashboard") {
    content = (
      <TutorDashboardPage
        tutorUser={tutorUser}
        myProfile={myTutorProfile}
        users={users}
        modules={modules}
        slots={slots}
        sessions={sessions}
        onAccept={handleAcceptSession}
        onDecline={handleDeclineSession}
        onComplete={handleCompleteSession}
        onNoShow={handleNoShow}
        onSendReminder={handleSendReminder}
        onAddSlot={handleAddSlot}
        onDeleteSlot={handleDeleteSlot}
      />
    );
  } else if (page === "admin") {
    content = (
      <AdminPage
        adminUser={adminUser}
        modules={modules}
        tutorProfiles={tutorProfiles}
        slots={slots}
        sessions={sessions}
        assessments={assessments}
        onAddModule={handleAddModule}
        onDeleteModule={handleDeleteModule}
        onAddAssessment={handleAddAssessment}
        onDeleteAssessment={handleDeleteAssessment}
      />
    );
  } else if (page === "mySessions") {
    content = (
      <MySessionsPage
        studentUser={studentUser}
        users={users}
        tutorProfiles={tutorProfiles}
        modules={modules}
        slots={slots}
        sessions={sessions}
        reviews={reviews}
        onCancel={handleCancelSession}
        onAddReview={handleAddReview}
      />
    );
  } else if (page === "calendar") {
    content = (
      <CalendarPage
        studentUser={studentUser}
        users={users}
        tutorProfiles={tutorProfiles}
        modules={modules}
        slots={slots}
        sessions={sessions}
        assessments={assessments}
      />
    );
  } else {
    content = (
      <HomePage
        tutorProfiles={tutorProfiles}
        modules={modules}
        slots={slots}
        sessions={sessions}
        assessments={assessments}
        onNavigate={navigate}
      />
    );
  }

  return (
    <div className="app">
      <Header pages={pages} page={page} onNavigate={navigate} />
      <main className="container">{content}</main>
      <Footer />
      {toast && <Toast key={toast.id} message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}

export default App;
