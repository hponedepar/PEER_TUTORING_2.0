import { useState } from "react";
import Tabs from "../components/Tabs";
import SlotForm from "../components/SlotForm";
import TutorSessionCard from "../components/TutorSessionCard";

// Peer tutor's workspace: add free times, reply to requests and mark sessions done
function TutorDashboardPage({
  tutorUser,
  users,
  modules,
  slots,
  sessions,
  onAccept,
  onComplete,
  onNoShow,
  onAddSlot,
  onEditSlot,
  onDeleteSlot,
  onNavigate,
}) {
  // Which tab is open
  const [activeTab, setActiveTab] = useState("freeTimesTab");

  // ===== Look-up helpers: find one record by its id (like joining tables) =====

  // User id -> user's name
  function getUserName(userId) {
    const user = users.filter((u) => u.id === userId)[0];
    return user ? user.name : "Unknown";
  }

  // Module code -> module name
  function getModuleName(code) {
    const module = modules.filter((m) => m.code === code)[0];
    return module ? module.name : "";
  }

  // Slot id -> slot (date and time)
  function getSlot(slotId) {
    return slots.filter((s) => s.id === slotId)[0];
  }

  // The logged-in tutor (from Member 1's login): their id and name
  const myTutorId = tutorUser.id;
  const myName = tutorUser.name;

  // ===== My sessions, with the student's name, module name and date/time added =====
  const mySessions = sessions
    .filter((s) => s.tutorId === myTutorId)
    .map((s) => {
      const slot = getSlot(s.slotId);
      return {
        ...s,
        studentName: getUserName(s.studentId),
        tutorName: myName,
        moduleName: getModuleName(s.moduleCode),
        date: slot ? slot.date : "",
        startTime: slot ? slot.startTime : "",
        endTime: slot ? slot.endTime : "",
      };
    });

  const pendingRequests = mySessions.filter((s) => s.status === "Requested");
  const confirmedSessions = mySessions.filter((s) => s.status === "Accepted");

  // ===== My free times, with who booked each one added =====
  const mySlots = slots
    .filter((s) => s.tutorId === myTutorId)
    .map((slot) => {
      // The session that uses this slot (ignore cancelled ones)
      const booking = mySessions.filter((s) => s.slotId === slot.id && s.status !== "Cancelled")[0];
      return {
        ...slot,
        studentName: booking ? booking.studentName : "",
        topic: booking ? booking.topic : "",
        moduleCode: booking ? booking.moduleCode : "",
        sessionStatus: booking ? booking.status : "",
      };
    })
    // Hide times whose session is finished (Done or Student didn't come)
    .filter((slot) => slot.sessionStatus !== "Completed" && slot.sessionStatus !== "No-show");

  // Tab buttons (with how many items are in each)
  const tabs = [
    { id: "freeTimesTab", label: `🕒 My free times (${mySlots.length})` },
    { id: "requestsTab", label: `📥 Student's request (${pendingRequests.length})` },
    { id: "confirmedTab", label: `📅 Confirmed sessions (${confirmedSessions.length})` },
  ];

  // Buttons for each session status
  function renderActions(session) {
    if (session.status === "Requested") {
      return (
        <button className="btn btn-success btn-sm" onClick={() => onAccept(session.id)}>✅ Accept</button>
      );
    }
    return (
      <>
        <button className="btn btn-danger-ghost btn-sm" onClick={() => onNoShow(session.id)}>Student didn't come</button>
        <button className="btn btn-success btn-sm" onClick={() => onComplete(session.id)}>✅ Done</button>
      </>
    );
  }

  // Sessions to show for the open tab
  const currentList = activeTab === "requestsTab" ? pendingRequests : confirmedSessions;

  return (
    <div className="tutor-dash">
      <h1>Tutor Dashboard</h1>
      <p className="dash-welcome">
        👋 Logged in as <strong>{myName}</strong> (peer tutor)
      </p>

      {/* Approval status from Member 1: staff approve or reject tutors in the Staff Panel */}
      {tutorUser.status === "Pending" && (
        <p className="notice status-notice">
          ⏳ Your application is waiting for RP staff to check your grades. You can already add free times below.
        </p>
      )}
      {tutorUser.status === "Rejected" && (
        <div className="notice status-notice">
          <strong>❌ Your tutor application was not approved.</strong>
          {tutorUser.rejectReason && <p>Reason: {tutorUser.rejectReason}</p>}
          <button className="btn btn-primary btn-sm" onClick={() => onNavigate("profile")}>
            Apply again from My Profile
          </button>
        </div>
      )}

      <Tabs tabs={tabs} active={activeTab} onChange={setActiveTab} />

      {activeTab === "freeTimesTab" ? (
        // Tab 1: add a free time + list of my times
        <section className="card">
          <SlotForm slots={mySlots} onAddSlot={onAddSlot} onEditSlot={onEditSlot} onDeleteSlot={onDeleteSlot} />
        </section>
      ) : (
        // Tabs 2-3: one card per session
        <div className="session-list">
          {currentList.length === 0 && <p>Nothing here yet.</p>}
          {currentList.map((session) => (
            <TutorSessionCard key={session.id} session={session}>
              {renderActions(session)}
            </TutorSessionCard>
          ))}
        </div>
      )}
    </div>
  );
}

export default TutorDashboardPage;
