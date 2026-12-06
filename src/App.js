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
// Member 2 (Alvin): Booking and Messages
import BookPage from "./pages/BookPage";
import MessagesPage from "./pages/MessagesPage";
// Member 3: My Sessions and Calendar
import MySessionsPage from "./pages/MySessionsPage";
import CalendarPage from "./pages/CalendarPage";

// Mock data (no backend in CA1). Each array is shaped like a future database table.
import {
  TODAY,
  initialUsers,
  initialModules,
  initialAssessments,
  initialSlots,
  initialSessions,
  initialMessages, // Member 2 (Alvin): starter chat messages
  initialReviews, // Member 3: session reviews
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
  // The page the profile was opened from ("browse" or "admin"), so its Back button returns there.
  const [profileBackPage, setProfileBackPage] = useState("browse");

  // ==================== MEMBER 2 (Alvin) START: state ====================
  const [messages, setMessages] = useState(initialMessages);
  // Which tutor the Book page opens with, and which chat the Messages page opens.
  const [selectedTutorId, setSelectedTutorId] = useState("");
  const [selectedChatId, setSelectedChatId] = useState("");
  // ==================== MEMBER 2 (Alvin) END: state ====================

  // Member 3: reviews students leave after a completed session
  const [reviews, setReviews] = useState(initialReviews);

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

  // Numbers shown as red badges in the nav bar.
  const requestCount = sessions.filter((s) => s.tutorId === currentUserId && s.status === "Requested").length;
  const pendingTutorCount = tutorProfiles.filter((p) => p.status === "Pending").length;
  // Member 2 (Alvin): unread messages sent to the logged-in user (for the nav badge)
  const unreadCount = messages.filter((m) => m.toId === currentUserId && !m.read).length;

  // The nav links change with who is logged in (conditional rendering with if statements):
  // logged out → Register + Log in · logged in → My Profile · tutor → Tutor Dashboard · staff → Staff Panel
  // `pages` is a normal local array (not state), so adding to it with push() is fine.
  const pages = [
    { id: "home", label: "Home" },
    { id: "browse", label: "Find a Tutor" },
  ];
  if (currentUser && currentUser.role === "student") {
    pages.push({ id: "book", label: "Booking" }); // Member 2 (Alvin): only students can book
    pages.push({ id: "mySessions", label: "My Sessions" }); // Member 3: a student's own sessions
  }
  if (currentUser) {
    // Member 3: Calendar shows the user's sessions, open slots and ALL CA dates.
    // It reads the same `assessments` state as the Staff Panel, so a CA date
    // added or edited there appears in the calendar straight away.
    pages.push({ id: "calendar", label: "Calendar" });
  }
  if (currentUser) {
    pages.push({ id: "messages", label: "Messages", badge: unreadCount }); // Member 2 (Alvin)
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
    setSelectedChatId(""); // Member 2: the open chat belonged to the old user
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
    setProfileBackPage(page); // remember where we came from (Find a Tutor or Staff Panel)
    setToast(null);
    setPage("profile");
  }

  // =========================================================================
  // Member 4 – Tutor dashboard handlers
  // Each handler will call one CA2 API endpoint (shown in the comment).
  // =========================================================================

  // Update one session, keep the others the same
  function changeSession(sessionId, changes) {
    setSessions(sessions.map((s) => (s.id === sessionId ? { ...s, ...changes } : s)));
  }

  // Accept a session (CA2: PATCH /api/sessions/:id/status)
  function handleAcceptSession(sessionId) {
    changeSession(sessionId, { status: "Accepted" });
    showToast("Session accepted. The student has been notified.");
  }

  // Mark a session completed (CA2: PATCH /api/sessions/:id/status)
  function handleCompleteSession(sessionId) {
    changeSession(sessionId, { status: "Completed" });
    showToast("Session marked as completed. The student can now rate it.");
  }

  // Mark a session no-show (CA2: PATCH /api/sessions/:id/status)
  function handleNoShow(sessionId) {
    changeSession(sessionId, { status: "No-show" });
    showToast("Recorded as a no-show.", "info");
  }

  // Add a free time slot (CA2: POST /api/slots)
  function handleAddSlot(newSlot) {
    const slot = { id: `s${Date.now()}`, tutorId: currentUserId, isBooked: false, ...newSlot };
    setSlots([...slots, slot]);
    showToast("Free time added. Students can book it now.");
  }

  // Edit a free time slot; a booking stays linked by slot id (CA2: PUT /api/slots/:id)
  function handleEditSlot(editedSlot) {
    setSlots(slots.map((s) => (s.id === editedSlot.id ? { ...s, ...editedSlot } : s)));
    showToast("Free time updated.");
  }

  // Remove a free time slot and cancel its booking (CA2: DELETE /api/slots/:id)
  function handleDeleteSlot(slotId) {
    const booking = sessions.filter(
      (s) => s.slotId === slotId && (s.status === "Requested" || s.status === "Accepted")
    )[0];
    if (booking) {
      changeSession(booking.id, { status: "Cancelled", cancelReason: "Cancelled by tutor" });
    }
    setSlots(slots.filter((s) => s.id !== slotId));
    showToast("Free time removed.", "info");
  }

  // =========================================================================
  // Member 4 – Staff panel handlers
  // =========================================================================

  // Add a module (CA2: POST /api/modules)
  function handleAddModule(newModule) {
    setModules([...modules, newModule]);
    showToast(`${newModule.code} added to the module list.`);
  }

  // Edit a module's name (CA2: PUT /api/modules/:code)
  function handleEditModule(editedModule) {
    setModules(modules.map((m) => (m.code === editedModule.code ? { ...m, ...editedModule } : m)));
    showToast(`${editedModule.code} updated.`);
  }

  // Delete a module (CA2: DELETE /api/modules/:code)
  function handleDeleteModule(code) {
    setModules(modules.filter((m) => m.code !== code));
    showToast(`${code} removed.`, "info");
  }

  // Add a CA date (CA2: POST /api/assessments)
  function handleAddAssessment(newAssessment) {
    setAssessments([...assessments, { id: `a${Date.now()}`, ...newAssessment }]);
    showToast(`${newAssessment.moduleCode} ${newAssessment.title} added.`);
  }

  // Edit a CA date (CA2: PUT /api/assessments/:id)
  function handleEditAssessment(editedAssessment) {
    setAssessments(assessments.map((a) => (a.id === editedAssessment.id ? { ...a, ...editedAssessment } : a)));
    showToast("CA date updated.");
  }

  // Delete a CA date (CA2: DELETE /api/assessments/:id)
  function handleDeleteAssessment(assessmentId) {
    setAssessments(assessments.filter((a) => a.id !== assessmentId));
    showToast("CA date removed.", "info");
  }

  // ==================== MEMBER 2 (Alvin) START: booking + messages handlers ====================

  // Find a user by id with a simple loop. Returns null if not found.
  function findUser(id) {
    for (let i = 0; i < users.length; i++) {
      if (users[i].id === id) return users[i];
    }
    return null;
  }

  // When a chat is clicked: open it AND mark its messages as read, in one go.
  function handleSelectChat(userId) {
    setSelectedChatId(userId);
    markConversationRead(userId);
  }

  // "Message tutor" button on the Book page: open that chat, mark it read, then go to Messages.
  function openChat(userId) {
    setSelectedChatId(userId);
    markConversationRead(userId);
    navigate("messages");
  }

  // POST /api/sessions  { slotId, moduleCode, topic, notes, reminders }
  // Create a new session with status "Requested" and mark its slot as booked.
  function bookSession(booking) { 
    let slot = null;
    for (let i = 0; i < slots.length; i++) {
      if (slots[i].id === booking.slotId) slot = slots[i];
    }

    // Safety check: someone else may have booked it first.
    if (slot === null || slot.isBooked) {
      showToast("Sorry, that slot was just taken. Please pick another one.", "error");
      return false;
    }

    // Same fields as the other sessions, so it shows up on the Tutor Dashboard straight away.
    const newSession = {
      id: "ses" + Date.now(),
      studentId: currentUserId,
      tutorId: booking.tutorId,
      slotId: slot.id,
      moduleCode: booking.moduleCode,
      topic: booking.topic,
      notes: booking.notes,
      status: "Requested",
      cancelReason: "",
      lastReminderAt: "",
      reminders: booking.reminders,
    };
    setSessions((prevSessions) => [...prevSessions, newSession]);

    // Mark the slot as booked (make a new array instead of changing the old one).
    const updatedSlots = [];
    for (let i = 0; i < slots.length; i++) {
      if (slots[i].id === slot.id) {
        updatedSlots.push({ ...slots[i], isBooked: true });
      } else {
        updatedSlots.push(slots[i]);
      }
    }
    setSlots(updatedSlots);

    // Find the tutor's name: tutorId is a profile id, and the profile points to a user.
    let tutorName = "your tutor";
    for (let i = 0; i < tutorProfiles.length; i++) {
      if (tutorProfiles[i].id === booking.tutorId) tutorName = findUser(tutorProfiles[i].userId).name;
    }
    showToast("Request sent to " + tutorName + "! You'll be notified when they accept.");
    return true;
  }

  // POST /api/messages  { toId, text }
  function sendMessage(toId, text) {
    const newMessage = {
      id: "m" + Date.now(),
      fromId: currentUserId,
      toId: toId,
      text: text,
      timeLabel: "Just now",
      read: false,
    };
    setMessages((prevMessages) => [...prevMessages, newMessage]);
  }

  // PATCH /api/messages/read  { fromId }
  // Mark every message from `otherId` to the current user as read.
  function markConversationRead(otherId) {
    const updated = [];
    for (let i = 0; i < messages.length; i++) {
      const m = messages[i];
      if (m.fromId === otherId && m.toId === currentUserId && !m.read) {
        updated.push({ ...m, read: true });
      } else {
        updated.push(m);
      }
    }
    setMessages(updated);
  }
  // ==================== MEMBER 2 (Alvin) END: booking + messages handlers ====================

  // =========================================================================
  // Member 3 – My Sessions handlers (student side)
  // =========================================================================

  // Cancel a session (CA2: PATCH /api/sessions/:id/status { status: "Cancelled", cancelReason })
  function handleCancelSession(sessionId, reason) {
    const session = sessions.filter((s) => s.id === sessionId)[0];
    changeSession(sessionId, { status: "Cancelled", cancelReason: `Cancelled by you: ${reason}` });
    // Free the slot again so another student can book it.
    setSlots(slots.map((slot) => (slot.id === session.slotId ? { ...slot, isBooked: false } : slot)));
    showToast("Session cancelled. Your tutor has been told and the slot is open again.", "info");
  }

  // Add a review (CA2: POST /api/reviews { sessionId, rating, comment })
  function handleAddReview(sessionId, rating, comment) {
    const session = sessions.filter((s) => s.id === sessionId)[0];
    const newReview = {
      id: `r${Date.now()}`,
      sessionId: sessionId,
      tutorId: session.tutorId,
      studentId: currentUserId,
      rating: rating,
      comment: comment,
      createdAt: TODAY,
    };
    setReviews([...reviews, newReview]);

    // Also add it to the tutor's profile, so their stars on Find a Tutor / Profile update
    const tutor = users.filter((u) => u.id === session.tutorId)[0];
    if (tutor) {
      const profileReview = { by: currentUser.name, rating: rating, text: comment, date: TODAY };
      updateUser(tutor.id, { reviews: [...tutor.reviews, profileReview] });
    }
    showToast("Thanks! Your review helps other juniors pick a tutor.");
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
        backPage={profileBackPage}
        onUpdateUser={updateUser}
        onNavigate={navigate}
        onToast={showToast}
      />
    );
  } else if ((page === "book" || page === "messages" || page === "mySessions" || page === "calendar") && !currentUser) {
    // Member 2's and Member 3's pages need someone logged in
    content = (
      <EmptyState
        icon="🔒"
        title="Log in first"
        message="Log in to book sessions, send messages and see your sessions."
        actionLabel="Log in"
        onAction={() => navigate("login")}
      />
    );
  } else if (page === "book") {
    // Member 2 (Alvin): Booking page
    content = (
      <BookPage
        currentUser={currentUser}
        users={users}
        tutorProfiles={tutorProfiles}
        modules={modules}
        assessments={assessments}
        slots={slots}
        sessions={sessions}
        selectedTutorId={selectedTutorId}
        onSelectTutor={setSelectedTutorId}
        onBook={bookSession}
        onMessage={openChat}
        onNavigate={navigate}
      />
    );
  } else if (page === "messages") {
    // Member 2 (Alvin): Messages page
    content = (
      <MessagesPage
        currentUser={currentUser}
        users={users}
        messages={messages}
        selectedChatId={selectedChatId}
        onSelectChat={handleSelectChat}
        onSend={sendMessage}
        onNavigate={navigate}
      />
    );
  } else if (page === "mySessions") {
    // Member 3: the logged-in student's sessions, cancel and review
    content = (
      <MySessionsPage
        studentUser={currentUser}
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
    // Member 3: month calendar (uses the shared `assessments` from the Staff Panel)
    content = (
      <CalendarPage
        studentUser={currentUser}
        users={users}
        tutorProfiles={tutorProfiles}
        modules={modules}
        slots={slots}
        sessions={sessions}
        assessments={assessments}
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
        users={users}
        modules={modules}
        slots={slots}
        sessions={sessions}
        onAccept={handleAcceptSession}
        onComplete={handleCompleteSession}
        onNoShow={handleNoShow}
        onAddSlot={handleAddSlot}
        onEditSlot={handleEditSlot}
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
        assessments={assessments}
        onAddModule={handleAddModule}
        onEditModule={handleEditModule}
        onDeleteModule={handleDeleteModule}
        onAddAssessment={handleAddAssessment}
        onEditAssessment={handleEditAssessment}
        onDeleteAssessment={handleDeleteAssessment}
        onSetTutorStatus={setTutorStatus}
        onViewProfile={openProfile}
      />
    );
  } else {
    // Member 3: the Home page numbers and "Upcoming CAs" come from the shared data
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
