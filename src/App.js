import { useState } from "react";

import Header from "./components/Header";
import Footer from "./components/Footer";

import HomePage from "./pages/HomePage";
import TutorDashboardPage from "./pages/TutorDashboardPage";
import AdminPage from "./pages/AdminPage";

// Starting sample data (no backend in CA1)
import {
  initialUsers,
  initialTutorProfiles,
  initialModules,
  initialAssessments,
  initialSlots,
  initialSessions,
} from "./data/sampleData";

// Mock login: pretends tutor "t1" is logged in
const CURRENT_TUTOR_ID = "t1";

function App() {
  const [page, setPage] = useState("home");

  // Shared data
  const [users] = useState(initialUsers);
  const [tutorProfiles] = useState(initialTutorProfiles);
  const [modules, setModules] = useState(initialModules);
  const [assessments, setAssessments] = useState(initialAssessments);
  const [slots, setSlots] = useState(initialSlots);
  const [sessions, setSessions] = useState(initialSessions);

  const pages = [
    { id: "home", label: "Home" },
    { id: "dashboard", label: "Tutor Dashboard" },
    { id: "admin", label: "Staff Panel" },
  ];

  function navigate(newPage) {
    setPage(newPage);
  }


  // ===== Member 4 – Tutor dashboard handlers =====

  // Update one session, keep the others the same
  function changeSession(sessionId, changes) {
    setSessions(sessions.map((s) => (s.id === sessionId ? { ...s, ...changes } : s)));
  }

  // Accept a session (CA2: PATCH /api/sessions/:id/status)
  function handleAcceptSession(sessionId) {
    changeSession(sessionId, { status: "Accepted" });
  }

  // Mark a session completed (CA2: PATCH /api/sessions/:id/status)
  function handleCompleteSession(sessionId) {
    changeSession(sessionId, { status: "Completed" });
  }

  // Mark a session no-show (CA2: PATCH /api/sessions/:id/status)
  function handleNoShow(sessionId) {
    changeSession(sessionId, { status: "No-show" });
  }

  // Add a free time slot (CA2: POST /api/slots)
  function handleAddSlot(newSlot) {
    const slot = { id: `s${Date.now()}`, tutorId: CURRENT_TUTOR_ID, isBooked: false, ...newSlot };
    setSlots([...slots, slot]);
  }

  // Edit a free time slot; a booking stays linked by slot id (CA2: PUT /api/slots/:id)
  function handleEditSlot(editedSlot) {
    setSlots(slots.map((s) => (s.id === editedSlot.id ? { ...s, ...editedSlot } : s)));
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
  }

  // ===== Member 4 – Staff panel handlers =====

  // Add a module (CA2: POST /api/modules)
  function handleAddModule(newModule) {
    setModules([...modules, newModule]);
  }

  // Edit a module's name (CA2: PUT /api/modules/:code)
  function handleEditModule(editedModule) {
    setModules(modules.map((m) => (m.code === editedModule.code ? { ...m, ...editedModule } : m)));
  }

  // Delete a module (CA2: DELETE /api/modules/:code)
  function handleDeleteModule(code) {
    setModules(modules.filter((m) => m.code !== code));
  }

  // Add a CA date (CA2: POST /api/assessments)
  function handleAddAssessment(newAssessment) {
    setAssessments([...assessments, { id: `a${Date.now()}`, ...newAssessment }]);
  }

  // Edit a CA date (CA2: PUT /api/assessments/:id)
  function handleEditAssessment(editedAssessment) {
    setAssessments(assessments.map((a) => (a.id === editedAssessment.id ? { ...a, ...editedAssessment } : a)));
  }

  // Delete a CA date (CA2: DELETE /api/assessments/:id)
  function handleDeleteAssessment(assessmentId) {
    setAssessments(assessments.filter((a) => a.id !== assessmentId));
  }

  // Page switching
  let content;
  if (page === "dashboard") {
    content = (
      <TutorDashboardPage
        myTutorId={CURRENT_TUTOR_ID}
        users={users}
        tutorProfiles={tutorProfiles}
        modules={modules}
        slots={slots}
        sessions={sessions}
        onAccept={handleAcceptSession}
        onComplete={handleCompleteSession}
        onNoShow={handleNoShow}
        onAddSlot={handleAddSlot}
        onEditSlot={handleEditSlot}
        onDeleteSlot={handleDeleteSlot}
      />
    );
  } else if (page === "admin") {
    content = (
      <AdminPage
        modules={modules}
        assessments={assessments}
        onAddModule={handleAddModule}
        onEditModule={handleEditModule}
        onDeleteModule={handleDeleteModule}
        onAddAssessment={handleAddAssessment}
        onEditAssessment={handleEditAssessment}
        onDeleteAssessment={handleDeleteAssessment}
      />
    );
  } else {
    content = <HomePage />;
  }

  return (
    <div className="app">
      <Header pages={pages} page={page} onNavigate={navigate} />
      <main className="container">{content}</main>
      <Footer />
    </div>
  );
}

export default App;
