import { useState } from "react";
import Tabs from "../components/Tabs";
import SlotForm from "../components/SlotForm";
import TutorSessionCard from "../components/TutorSessionCard";

// Peer tutor's workspace: add free times, reply to requests and mark sessions done
function TutorDashboardPage({
  myTutorId,
  users,
  tutorProfiles,
  modules,
  slots,
  sessions,
  onAccept,
  onComplete,
  onNoShow,
  onAddSlot,
  onEditSlot,
  onDeleteSlot,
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

  // Logged-in tutor's name (tutor profile -> user)
  const myProfile = tutorProfiles.filter((t) => t.id === myTutorId)[0];
  const myName = myProfile ? getUserName(myProfile.userId) : "Unknown";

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
