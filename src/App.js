import { useState } from "react";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Toast from "./components/Toast";

import HomePage from "./pages/HomePage";
import StyleGuidePage from "./pages/StyleGuidePage";
import TutorDashboardPage from "./pages/TutorDashboardPage";
import AdminPage from "./pages/AdminPage";
// Member 2 (Alvin): my two pages
import BookPage from "./pages/BookPage";
import MessagesPage from "./pages/MessagesPage";

import {
  TODAY,
  initialUsers,
  initialTutorProfiles,
  initialModules,
  initialAssessments,
  initialSlots,
  initialSessions,
  initialMessages, // Member 2 (Alvin): starter chat messages
} from "./data/mockData";

// Starter shell. Add your page to `pages` below and it appears in the nav.
// Keep shared data in App state and pass it down to pages through props.

// Mock login for CA1 (Member 2's role switcher / CA2 authentication will replace this).
const CURRENT_TUTOR_ID = "t1"; // Marcus Ong
const CURRENT_ADMIN_ID = "u6"; // Mr Lim Wei Ming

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

  // ==================== MEMBER 2 (Alvin) START: state + helpers ====================
  const [messages, setMessages] = useState(initialMessages);
  // No login in CA1: the "Viewing as" dropdown in the header switches who is logged in.
  const [currentUserId, setCurrentUserId] = useState("u1");
  // Which tutor profile the Book page opens with, and which chat the Messages page opens.
  const [selectedTutorId, setSelectedTutorId] = useState("");
  const [selectedChatId, setSelectedChatId] = useState("");

  // Find a user by id with a simple loop. Returns null if not found.
  function findUser(id) {
    for (let i = 0; i < users.length; i++) {
      if (users[i].id === id) return users[i];
    }
    return null;
  }

  // How many messages sent to the current user are still unread (for the nav badge).
  function countUnread() {
    let count = 0;
    for (let i = 0; i < messages.length; i++) {
      if (messages[i].toId === currentUserId && !messages[i].read) count++;
    }
    return count;
  }

  const currentUser = findUser(currentUserId);
  // ==================== MEMBER 2 (Alvin) END: state + helpers ====================

  const myTutorProfile = tutorProfiles.find((p) => p.id === CURRENT_TUTOR_ID);
  const tutorUser = users.find((u) => u.id === myTutorProfile.userId);
  const adminUser = users.find((u) => u.id === CURRENT_ADMIN_ID);

  // Numbers shown as red badges in the nav bar.
  const requestCount = sessions.filter((s) => s.tutorId === CURRENT_TUTOR_ID && s.status === "Requested").length;
  const pendingTutorCount = tutorProfiles.filter((p) => p.status === "Pending").length;

  // ==================== MEMBER 2 (Alvin) START: nav list ====================
  // I changed the nav list to use push so "Booking" is only added for students,
  // and "Messages" shows my unread badge. The other links belong to their owners.
  const pages = [];
  pages.push({ id: "home", label: "Home" });
  if (currentUser.role === "student") {
    pages.push({ id: "book", label: "Booking" });
  }
  pages.push({ id: "messages", label: "Messages", badge: countUnread() });
  pages.push({ id: "dashboard", label: "Tutor Dashboard", badge: requestCount });
  pages.push({ id: "admin", label: "Staff Panel", badge: pendingTutorCount });
  pages.push({ id: "styles", label: "Style Guide" });
  // ==================== MEMBER 2 (Alvin) END: nav list ====================
  // pages.push({ id: "browse", label: "Find a Tutor" });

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

  // ==================== MEMBER 2 (Alvin) START: booking + messages handlers ====================

  // Switch the pretend logged-in user. Clear the open chat because it belonged to the old user.
  function switchUser(userId) {
    setCurrentUserId(userId);
    setSelectedChatId("");
    // Tutors and staff can't book, so leave the Book page if they were on it.
    if (findUser(userId).role !== "student" && page === "book") {
      navigate("home");
    }
    showToast("Now viewing as " + findUser(userId).name, "info");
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
  } else {
    content = <HomePage onNavigate={navigate} />;
  }

  return (
    <div className="app">
      {/* Member 2 (Alvin): users, currentUserId and onSwitchUser are for my "Viewing as" switch */}
      <Header
        pages={pages}
        page={page}
        onNavigate={navigate}
        users={users}
        currentUserId={currentUserId}
        onSwitchUser={switchUser}
      />
      <main className="container">{content}</main>
      <Footer />
      {toast && <Toast key={toast.id} message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}

export default App;
