import { useState } from "react";
import Tabs from "../components/Tabs";
import SlotForm from "../components/SlotForm";
import TutorSessionCard from "../components/TutorSessionCard";

// Peer tutor's workspace: add free times, reply to requests and mark sessions done
function TutorDashboardPage({ myProfile, slots, sessions, onAccept, onComplete, onNoShow, onAddSlot, onDeleteSlot }) {
  // Which tab is open
  const [activeTab, setActiveTab] = useState("freeTimesTab");

  // My slots and sessions
  const mySlots = slots.filter((s) => s.tutorId === myProfile.id);
  const mySessions = sessions.filter((s) => s.tutorId === myProfile.id);
  const pendingRequests = mySessions.filter((s) => s.status === "Requested");
  const confirmedSessions = mySessions.filter((s) => s.status === "Accepted");

  // Tab buttons
  const tabs = [
    { id: "freeTimesTab", label: "🕒 My free times" },
    { id: "requestsTab", label: "📥 Student's request" },
    { id: "confirmedTab", label: "📅 Confirmed sessions" },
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

      <Tabs tabs={tabs} active={activeTab} onChange={setActiveTab} />

      {activeTab === "freeTimesTab" ? (
        // Tab 1: add a free time + list of my times
        <section className="card">
          <SlotForm onAddSlot={onAddSlot} />
          <ul>
            {mySlots.map((slot) => (
              <li key={slot.id}>
                {slot.date}, {slot.startTime} - {slot.endTime} ({slot.isBooked ? "Booked" : "Free"}){" "}
                <button className="btn btn-danger-ghost btn-sm" onClick={() => onDeleteSlot(slot.id)}>❌ Remove time</button>
              </li>
            ))}
          </ul>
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
