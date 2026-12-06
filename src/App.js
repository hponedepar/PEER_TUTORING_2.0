// =============================================================================
// App.js – the root (top) component of PeerTutor RP
// -----------------------------------------------------------------------------
// App is the "closest common parent" of every page (Lesson 12: lifting state up).
// All the data that more than one page needs (users, modules, slots, sessions...)
// is stored here with useState, then passed DOWN to the pages through props.
// When a page needs to CHANGE that data, App passes it a function as a prop
// (child-to-parent communication, Lesson 12) and the page calls that function.
// =============================================================================

// useState is the State Hook (Lesson 8). It gives a component its own memory.
import { useState } from "react";

// Shared layout components (each lives in its own file – Lesson 13).
import Header from "./components/Header";
import Footer from "./components/Footer";
import Toast from "./components/Toast";
import EmptyState from "./components/EmptyState";

// One component per page/view.
import HomePage from "./pages/HomePage";
import TutorDashboardPage from "./pages/TutorDashboardPage";
import AdminPage from "./pages/AdminPage";
// Part 1 (Member 1): registration, login, Find a Tutor and profiles
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import BrowsePage from "./pages/BrowsePage";
import ProfilePage from "./pages/ProfilePage";

// Mock data (no backend in CA1). Each array is shaped like a future database table.
import {
  TODAY,
  initialUsers,
  initialModules,
  initialAssessments,
  initialSlots,
  initialSessions,
} from "./data/mockData";
import { AVATAR_COLOURS } from "./data/seedData";

function App() {
  // ---------------------------------------------------------------------------
  // 1. STATE
  // ---------------------------------------------------------------------------

  // Which page is showing: "home" | "browse" | "register" | "login" | "profile" | "dashboard" | "admin".
  // We switch pages with state + conditional rendering (React Router is optional for CA1).
  const [page, setPage] = useState("home");

  // The pop-up feedback message. null = no message showing.
  // Shape when showing: { message: "Profile updated.", type: "success" }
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

  // ---------------------------------------------------------------------------
  // 2. DERIVED VALUES (Lesson 13: derived state)
  // These are worked out from the state above every time App re-renders,
  // so they are normal variables, NOT extra useState.
  // ---------------------------------------------------------------------------

  // The logged-in user object. filter() returns an array, and [0] takes the first
  // item. If nobody matches, [0] gives undefined, which means "logged out".
  const currentUser = users.filter((u) => u.id === currentUserId)[0];

  // true/false flags for the current user's role.
  let isStaff = false;
  let isTutor = false;
  if (currentUser) {
    isStaff = currentUser.role === "staff";
    isTutor = currentUser.role === "tutor";
  }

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

  // The logged-in tutor's own profile (only needed when a tutor is logged in).
  let myTutorProfile;
  if (isTutor) {
    myTutorProfile = tutorProfiles.filter((p) => p.userId === currentUserId)[0];
  }

  // Numbers shown as red badges in the nav bar.
  const requestCount = sessions.filter((s) => s.tutorId === currentUserId && s.status === "Requested").length;
  const pendingTutorCount = tutorProfiles.filter((p) => p.status === "Pending").length;

  // The nav links change with who is logged in (conditional rendering with if statements):
  // logged out → Register + Log in · logged in → My Profile · tutor → Tutor Dashboard · staff → Staff Panel
  // `pages` is a normal local array (not state), so adding to it with push() is fine.
  const pages = [
    { id: "home", label: "Home" },
    { id: "browse", label: "Find a Tutor" },
  ];
  if (currentUser) {
    pages.push({ id: "profile", label: "My Profile" });
  }
  if (isTutor) {
    pages.push({ id: "dashboard", label: "Tutor Dashboard", badge: requestCount });
  }
  if (isStaff) {
    pages.push({ id: "admin", label: "Staff Panel", badge: pendingTutorCount });
  }
  if (!currentUser) {
    pages.push({ id: "register", label: "Register" });
    pages.push({ id: "login", label: "Log in" });
  }

  // ---------------------------------------------------------------------------
  // 3. EVENT HANDLERS (passed down to pages as props)
  // ---------------------------------------------------------------------------

  // Go to another page. Opening "My Profile" from the nav always shows your OWN profile.
  // The old feedback message is cleared when the page changes.
  function navigate(newPage) {
    if (newPage === "profile") {
      setViewedUserId(null);
    }
    setToast(null);
    setPage(newPage);
  }

  // Show a feedback message. type: "success" | "info" | "error"
  // (default parameter value, like default props in Lesson 6)
  function showToast(message, type = "success") {
    setToast({ message: message, type: type });
  }

  // Hide the feedback message (called by the × button on the Toast).
  function closeToast() {
    setToast(null);
  }

  // =========================================================================
  // Part 1 (Member 1) – registration, login, profiles & tutor approval
  // =========================================================================

  // Called by RegisterPage with the details from the form.
  function registerUser(form) {
    // Build the new user object: copy the form fields with spread (...form),
    // then add the extra fields the app needs.
    const newUser = {
      ...form,
      id: `u${Date.now()}`, // current time stamp as a unique id (Lesson 12, Activity 8c)
      status: form.role === "tutor" ? "Pending" : "Approved", // tutors wait for staff approval
      color: AVATAR_COLOURS[users.length % AVATAR_COLOURS.length], // pick avatar colours in turn
      joined: TODAY,
      reviews: [],
    };
    // Never push into state. Make a NEW array with spread (Lesson 9).
    // The callback form (prevUsers => ...) always uses the latest state.
    setUsers((prevUsers) => [...prevUsers, newUser]);
    setCurrentUserId(newUser.id); // log the new user in straight away
    navigate("profile");
    // showToast comes after navigate, because navigate clears old messages.
    if (form.role === "tutor") {
      showToast("Application sent! Staff will review it soon.");
    } else {
      showToast(`Welcome, ${form.name}!`);
    }
  }

  // Called by LoginPage after the student ID/email and password are checked.
  function login(user) {
    setCurrentUserId(user.id);
    // Staff land on the Staff Panel; everyone else lands on their profile.
    navigate(user.role === "staff" ? "admin" : "profile");
    showToast(`Welcome back, ${user.name}!`);
  }

  // Called by the Log out button in the Header.
  function logout() {
    setCurrentUserId(null);
    navigate("home");
    showToast("You have logged out.", "info");
  }

  // Change some fields of ONE user and keep everyone else the same.
  // map() returns a new array (Lesson 13: updating an item with map).
  // { ...u, ...changes } copies the user, then overwrites the changed fields.
  function updateUser(id, changes) {
    setUsers((prevUsers) => prevUsers.map((u) => (u.id === id ? { ...u, ...changes } : u)));
  }

  // Staff approve / reject / revoke a tutor. status: "Approved" | "Rejected" | "Pending"
  // reason has a default value of "" because only rejections need a reason.
  function setTutorStatus(id, status, reason = "") {
    updateUser(id, { status: status, rejectReason: status === "Rejected" ? reason : "" });
    const tutor = users.filter((u) => u.id === id)[0];
    showToast(`${tutor.name} is now ${status.toLowerCase()}.`, status === "Rejected" ? "info" : "success");
  }

  // Open someone else's profile (from Find a Tutor or the Staff Panel).
  function openProfile(id) {
    setViewedUserId(id);
    setToast(null);
    setPage("profile");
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
    const session = sessions.filter((s) => s.id === sessionId)[0];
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

  // ---------------------------------------------------------------------------
  // 4. CHOOSE WHICH PAGE TO SHOW
  // JSX cannot hold an if statement, so we use if / else OUTSIDE the JSX and
  // save the chosen page in a variable (Lesson 4: JSX conditionals).
  // ---------------------------------------------------------------------------

  // Whose profile to show: the one that was clicked, or my own if none was clicked.
  let profileUserId = viewedUserId;
  if (profileUserId === null) {
    profileUserId = currentUserId;
  }

  // The "Log in" button on the locked pages only shows when nobody is logged in.
  let lockedActionLabel;
  if (!currentUser) {
    lockedActionLabel = "Log in";
  }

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
        userId={profileUserId}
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
        actionLabel={lockedActionLabel}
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
        actionLabel={lockedActionLabel}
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

  // ---------------------------------------------------------------------------
  // 5. WHAT APP RENDERS
  // Header on top, the chosen page in the middle, Footer at the bottom.
  // The Toast only renders when there is a message (&& operator, Lesson 4).
  // ---------------------------------------------------------------------------
  return (
    <div className="app">
      <Header pages={pages} page={page} onNavigate={navigate} currentUser={currentUser} onLogout={logout} />
      <main className="container">{content}</main>
      <Footer />
      {toast && <Toast message={toast.message} type={toast.type} onClose={closeToast} />}
    </div>
  );
}

// export default lets index.js import this component (Lesson 13).
export default App;
