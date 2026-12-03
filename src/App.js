import { useState } from "react";

import Header from "./components/Header";
import Footer from "./components/Footer";


import HomePage from "./pages/HomePage";
import StyleGuidePage from "./pages/StyleGuidePage";
import TutorDashboardPage from "./pages/TutorDashboardPage";
import AdminPage from "./pages/AdminPage";

// Starting mock data (no backend in CA1)
import {
  initialTutorProfiles,
  initialModules,
  initialAssessments,
  initialSlots,
  initialSessions,
} from "./data/mockData";

// Mock login: pretends tutor "t1" is logged in
const CURRENT_TUTOR_ID = "t1";

function App() {
  const [page, setPage] = useState("home");

  // Shared data
  const [tutorProfiles] = useState(initialTutorProfiles);
  const [modules, setModules] = useState(initialModules);
  const [assessments, setAssessments] = useState(initialAssessments);
  const [slots, setSlots] = useState(initialSlots);
  const [sessions, setSessions] = useState(initialSessions);

  const myTutorProfile = tutorProfiles.filter((p) => p.id === CURRENT_TUTOR_ID)[0];

  const pages = [
    { id: "home", label: "Home" },
    { id: "dashboard", label: "Tutor Dashboard" },
    { id: "admin", label: "Staff Panel" },
    { id: "styles", label: "Style Guide" },
  ];

  function navigate(newPage) {
    setPage(newPage);
    window.scrollTo(0, 0);
  }


  // ===== Member 4 – Tutor dashboard handlers =====

  // Update one session, keep the others the same
  function changeSession(sessionId, changes) {
    setSessions(sessions.map((s) => (s.id === sessionId ? { ...s, ...changes } : s)));
  }

  // Accept a session 
  function handleAcceptSession(sessionId) {
    changeSession(sessionId, { status: "Accepted" });
  }

  // Mark a session completed 
  function handleCompleteSession(sessionId) {
    changeSession(sessionId, { status: "Completed" });
  }

  // Mark a session no-show
  function handleNoShow(sessionId) {
    changeSession(sessionId, { status: "No-show" });
  }

  // Add a free time slot 
  function handleAddSlot(newSlot) {
    const slot = { id: `s${Date.now()}`, tutorId: CURRENT_TUTOR_ID, isBooked: false, ...newSlot };
    setSlots([...slots, slot]);
  }

  // Remove a free time slot and cancel its booking 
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

  // Delete a module (CA2: DELETE /api/modules/:code)
  function handleDeleteModule(code) {
    setModules(modules.filter((m) => m.code !== code));
  }

  // Add a CA date (CA2: POST /api/assessments)
  function handleAddAssessment(newAssessment) {
    setAssessments([...assessments, { id: `a${Date.now()}`, ...newAssessment }]);
  }

  // Delete a CA date (CA2: DELETE /api/assessments/:id)
  function handleDeleteAssessment(assessmentId) {
    setAssessments(assessments.filter((a) => a.id !== assessmentId));
  }

  // Page switching
  let content;
  if (page === "styles") {
    content = <StyleGuidePage />;
  } else if (page === "dashboard") {
    content = (
      <TutorDashboardPage
        myProfile={myTutorProfile}
        slots={slots}
        sessions={sessions}
        onAccept={handleAcceptSession}
        onComplete={handleCompleteSession}
        onNoShow={handleNoShow}
        onAddSlot={handleAddSlot}
        onDeleteSlot={handleDeleteSlot}
      />
    );
  } else if (page === "admin") {
    content = (
      <AdminPage
        modules={modules}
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
      <Header pages={pages} page={page} onNavigate={navigate} />
      <main className="container">{content}</main>
      <Footer />
    </div>
  );
}

export default App;
