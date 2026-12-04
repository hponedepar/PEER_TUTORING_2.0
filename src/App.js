import { useState } from "react";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Toast from "./components/Toast";

import EmptyState from "./components/EmptyState";

import HomePage from "./pages/HomePage";
import TutorDashboardPage from "./pages/TutorDashboardPage";
import AdminPage from "./pages/AdminPage";
// Part 1 (Member 1): registration, login, Find a Tutor and profiles
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import BrowsePage from "./pages/BrowsePage";
import ProfilePage from "./pages/ProfilePage";

import {
  TODAY,
  initialUsers,
  initialModules,
  initialAssessments,
  initialSlots,
  initialSessions,
} from "./data/mockData";
import { AVATAR_COLOURS } from "./data/seedData";

// Starter shell. Add your page to `pages` below and it appears in the nav.
// Keep shared data in App state and pass it down to pages through props.

function App() {
  const [page, setPage] = useState("home");
  const [toast, setToast] = useState(null);

  // ----- Shared data (lifted up to App so every page sees the same data) -----
  const [users, setUsers] = useState(initialUsers);
  const [modules, setModules] = useState(initialModules);
  const [assessments, setAssessments] = useState(initialAssessments);
  const [slots, setSlots] = useState(initialSlots);
  const [sessions, setSessions] = useState(initialSessions);

  // ----- Part 1: who is logged in, and whose profile is open -----
  const [currentUserId, setCurrentUserId] = useState(null); // null = logged out
  const [viewedUserId, setViewedUserId] = useState(null); // whose profile is open (null = my own)

  const currentUser = users.find((u) => u.id === currentUserId); // undefined when logged out
  const isStaff = currentUser?.role === "staff";
  const isTutor = currentUser?.role === "tutor";

  // Tutor profiles are built from the tutor users, so there is only one place that
  // stores a tutor's status. When staff approve/reject a tutor (Part 1), the Tutor
  // Dashboard notice and the Staff Panel numbers update straight away.
  const tutorProfiles = users
    .filter((u) => u.role === "tutor")
    .map((u) => ({
      id: u.id,
      userId: u.id,
      status: u.status,
      statusNote: u.rejectReason || "",
      modulesTaught: u.modules.map((m) => ({ moduleCode: m.code, grade: m.grade })),
    }));
  const myTutorProfile = isTutor ? tutorProfiles.find((p) => p.userId === currentUserId) : undefined;

  // Numbers shown as red badges in the nav bar.
  const requestCount = sessions.filter((s) => s.tutorId === currentUserId && s.status === "Requested").length;
  const pendingTutorCount = tutorProfiles.filter((p) => p.status === "Pending").length;

  // The nav changes with who is logged in:
  // logged out → Register + Log in · logged in → My Profile · tutor → Tutor Dashboard · staff → Staff Panel
  const pages = [
    { id: "home", label: "Home" },
    { id: "browse", label: "Find a Tutor" },
    currentUser && { id: "profile", label: "My Profile" },
    isTutor && { id: "dashboard", label: "Tutor Dashboard", badge: requestCount },
    isStaff && { id: "admin", label: "Staff Panel", badge: pendingTutorCount },
    !currentUser && { id: "register", label: "Register" },
    !currentUser && { id: "login", label: "Log in" },
  ].filter(Boolean); // drop the `false` / `undefined` entries

  function navigate(newPage) {
    if (newPage === "profile") setViewedUserId(null);
    setPage(newPage);
    window.scrollTo(0, 0);
  }

  // type: "success" | "info" | "error"
  function showToast(message, type = "success") {
    setToast({ message, type, id: Date.now() });
  }

  // =========================================================================
  // Part 1 (Member 1) – registration, login, profiles & tutor approval
  // =========================================================================

  function registerUser(form) {
    const newUser = {
      ...form,
      id: `u${Date.now()}`,
      status: form.role === "tutor" ? "Pending" : "Approved",
      color: AVATAR_COLOURS[users.length % AVATAR_COLOURS.length],
      joined: new Date().toISOString().slice(0, 10),
      reviews: [],
    };
    setUsers([...users, newUser]);
    setCurrentUserId(newUser.id);
    showToast(form.role === "tutor" ? "Application sent! Staff will review it soon." : `Welcome, ${form.name}!`);
    navigate("profile");
  }

  function login(user) {
    setCurrentUserId(user.id);
    showToast(`Welcome back, ${user.name}!`);
    navigate(user.role === "staff" ? "admin" : "profile");
  }

  function logout() {
    setCurrentUserId(null);
    showToast("You have logged out.", "info");
    navigate("home");
  }

  function updateUser(id, changes) {
    setUsers(users.map((u) => (u.id === id ? { ...u, ...changes } : u)));
  }

  // status: "Approved" | "Rejected" | "Pending"
  function setTutorStatus(id, status, reason = "") {
    updateUser(id, { status, rejectReason: status === "Rejected" ? reason : "" });
    const tutor = users.find((u) => u.id === id);
    showToast(`${tutor.name} is now ${status.toLowerCase()}.`, status === "Rejected" ? "info" : "success");
  }

  function openProfile(id) {
    setViewedUserId(id);
    setPage("profile");
    window.scrollTo(0, 0);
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
    const slot = { id: `s${Date.now()}`, tutorId: currentUserId, isBooked: false, ...newSlot };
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

  // ----- Page switching (React Router will replace this in CA2) -----
  let content;
  if (page === "register") {
    content = <RegisterPage users={users} modules={modules} onRegister={registerUser} onNavigate={navigate} />;
  } else if (page === "login") {
    content = <LoginPage users={users} onLogin={login} onNavigate={navigate} />;
  } else if (page === "browse") {
    content = <BrowsePage users={users} modules={modules} onViewProfile={openProfile} />;
  } else if (page === "profile") {
    content = (
      <ProfilePage
        users={users}
        modules={modules}
        userId={viewedUserId ?? currentUserId}
        currentUserId={currentUserId}
        onUpdateUser={updateUser}
        onNavigate={navigate}
        onToast={showToast}
      />
    );
  } else if (page === "dashboard" && !isTutor) {
    // Hiding the nav link is not enough: block the page itself for anyone who is not a tutor.
    content = (
      <EmptyState
        icon="🔒"
        title="Tutors only"
        message="Log in with a tutor account to see your dashboard."
        actionLabel={currentUser ? undefined : "Log in"}
        onAction={() => navigate("login")}
      />
    );
  } else if (page === "dashboard") {
    content = (
      <TutorDashboardPage
        tutorUser={currentUser}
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
        onNavigate={navigate}
      />
    );
  } else if (page === "admin" && !isStaff) {
    // Same check for the Staff Panel: only staff can approve tutors.
    content = (
      <EmptyState
        icon="🔒"
        title="Staff only"
        message="Log in with a staff account to open the Staff Panel."
        actionLabel={currentUser ? undefined : "Log in"}
        onAction={() => navigate("login")}
      />
    );
  } else if (page === "admin") {
    content = (
      <AdminPage
        adminUser={currentUser}
        users={users}
        modules={modules}
        tutorProfiles={tutorProfiles}
        slots={slots}
        sessions={sessions}
        assessments={assessments}
        onAddModule={handleAddModule}
        onDeleteModule={handleDeleteModule}
        onAddAssessment={handleAddAssessment}
        onDeleteAssessment={handleDeleteAssessment}
        onSetTutorStatus={setTutorStatus}
        onViewProfile={openProfile}
      />
    );
  } else {
    content = <HomePage onNavigate={navigate} />;
  }

  return (
    <div className="app">
      <Header pages={pages} page={page} onNavigate={navigate} currentUser={currentUser} onLogout={logout} />
      <main className="container">{content}</main>
      <Footer />
      {toast && <Toast key={toast.id} message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}

export default App;
