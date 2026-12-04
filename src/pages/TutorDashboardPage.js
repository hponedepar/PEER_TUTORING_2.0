import { useState } from "react";
import Tabs from "../components/Tabs";
import StatCards from "../components/StatCards";
import EmptyState from "../components/EmptyState";
import SlotForm from "../components/SlotForm";
import TutorSessionCard from "../components/TutorSessionCard";
import { TODAY } from "../data/mockData";
import { formatDate, getUser, getModule } from "../data/helpers";

// Empty-state text for each tab
const EMPTY_TEXT = {
  requests: { icon: "📥", title: "No new requests", message: "Add more slots below so juniors can book you." },
  accepted: { icon: "📅", title: "No accepted sessions", message: "Accept a request and it will show up here." },
  history: { icon: "🗂️", title: "No past sessions yet", message: "Completed, cancelled and no-show sessions appear here." },
};

// Peer tutor's workspace: respond to requests, run sessions and manage available slots.
function TutorDashboardPage({
  tutorUser,
  myProfile,
  users,
  modules,
  slots,
  sessions,
  onAccept,
  onDecline,
  onComplete,
  onNoShow,
  onSendReminder,
  onAddSlot,
  onDeleteSlot,
  onNavigate,
}) {
  // Which tab is open: "requests" | "accepted" | "history"
  const [activeTab, setActiveTab] = useState("requests");
  // Id of the request the tutor is declining (shows the reason box), or null
  const [decliningId, setDecliningId] = useState(null);
  const [declineReason, setDeclineReason] = useState("");
  // Id of the session waiting for "Yes, mark no-show", or null
  const [noShowId, setNoShowId] = useState(null);

  // ----- Data for this tutor only -----
  const mySessions = sessions.filter((s) => s.tutorId === myProfile.id);
  const requests = mySessions.filter((s) => s.status === "Requested");
  const accepted = mySessions.filter((s) => s.status === "Accepted");
  const history = mySessions.filter(
    (s) => s.status === "Completed" || s.status === "Cancelled" || s.status === "No-show"
  );
  const lists = { requests: requests, accepted: accepted, history: history };

  const allMySlots = slots.filter((s) => s.tutorId === myProfile.id);
  // Upcoming slots, earliest first (copy with filter, then sort the copy)
  const upcomingSlots = allMySlots
    .filter((s) => s.date >= TODAY)
    .sort((a, b) => (a.date + a.startTime < b.date + b.startTime ? -1 : 1));

  const stats = [
    { label: "Pending requests", value: requests.length },
    { label: "Accepted sessions", value: accepted.length },
    { label: "Completed", value: mySessions.filter((s) => s.status === "Completed").length },
    { label: "Open slots", value: upcomingSlots.filter((s) => !s.isBooked).length },
  ];

  const tabs = [
    { id: "requests", label: "Requests", count: requests.length },
    { id: "accepted", label: "Accepted", count: accepted.length },
    { id: "history", label: "History", count: history.length },
  ];

  function findSlot(slotId) {
    return slots.find((s) => s.id === slotId);
  }

  function startDecline(sessionId) {
    setDecliningId(sessionId);
    setDeclineReason("");
  }

  function confirmDecline(sessionId) {
    onDecline(sessionId, declineReason.trim());
    setDecliningId(null);
    setDeclineReason("");
  }

  function confirmNoShow(sessionId) {
    onNoShow(sessionId);
    setNoShowId(null);
  }

  // The buttons under each card depend on the session's status.
  function renderActions(session) {
    if (session.status === "Requested") {
      // Step 2 of declining: ask for an optional reason
      if (decliningId === session.id) {
        return (
          <div className="decline-box">
            <input
              type="text"
              placeholder="Reason (optional), e.g. clash with my lab test"
              value={declineReason}
              onChange={(e) => setDeclineReason(e.target.value)}
              maxLength={100}
            />
            <button className="btn btn-ghost btn-sm" onClick={() => setDecliningId(null)}>
              Back
            </button>
            <button className="btn btn-danger btn-sm" onClick={() => confirmDecline(session.id)}>
              Confirm decline
            </button>
          </div>
        );
      }
      return (
        <>
          <button className="btn btn-danger-ghost btn-sm" onClick={() => startDecline(session.id)}>
            Decline
          </button>
          <button className="btn btn-success btn-sm" onClick={() => onAccept(session.id)}>
            Accept
          </button>
        </>
      );
    }

    if (session.status === "Accepted") {
      const slot = findSlot(session.slotId);
      // A no-show can only be recorded once the session date has arrived.
      const sessionHasStarted = slot !== undefined && slot.date <= TODAY;

      // Ask before marking a no-show, because it affects the student's record.
      if (noShowId === session.id) {
        return (
          <div className="decline-box">
            <span className="small">Mark this session as a no-show? Only do this if the student did not turn up.</span>
            <button className="btn btn-ghost btn-sm" onClick={() => setNoShowId(null)}>
              Back
            </button>
            <button className="btn btn-danger btn-sm" onClick={() => confirmNoShow(session.id)}>
              Yes, mark no-show
            </button>
          </div>
        );
      }

      return (
        <>
          <button className="btn btn-ghost btn-sm" onClick={() => onSendReminder(session.id)}>
            🔔 Send reminder now
          </button>
          {sessionHasStarted && (
            <button className="btn btn-danger-ghost btn-sm" onClick={() => setNoShowId(session.id)}>
              Student didn't turn up
            </button>
          )}
          <button className="btn btn-primary btn-sm" onClick={() => onComplete(session.id)}>
            Mark as completed
          </button>
        </>
      );
    }

    // Completed, Cancelled and No-show sessions have no actions.
    return null;
  }

  const currentList = lists[activeTab];

  return (
    <div>
      <div className="page-head">
        <h1>
          Tutor <em>dashboard</em>
        </h1>
        <p className="muted">Hi {tutorUser.name.split(" ")[0]}! Reply to requests quickly so juniors can plan before their CAs.</p>
      </div>

      {/* Only shown when the tutor is not approved yet (or was suspended / rejected).
          The status comes from Part 1: staff approve or reject tutors in the Staff Panel. */}
      {myProfile.status !== "Approved" && (
        <div className="notice status-notice">
          {myProfile.status === "Pending" &&
            "⏳ Your application is waiting for RP staff to check your grades. You can already add slots below, but juniors can only find you in Find a Tutor once you're approved."}
          {myProfile.status === "Rejected" && (
            <>
              <strong>❌ Your tutor application was not approved.</strong>
              {myProfile.statusNote && <p style={{ margin: "0.3rem 0" }}>Reason: {myProfile.statusNote}</p>}
              <button className="btn btn-primary btn-sm" onClick={() => onNavigate("profile")}>
                Apply again from My Profile
              </button>
            </>
          )}
          {myProfile.status === "Suspended" && "⚠️ Your tutor profile is suspended. Juniors can't book you for now."}
        </div>
      )}

      <StatCards stats={stats} />

      <Tabs tabs={tabs} active={activeTab} onChange={setActiveTab} />

      {currentList.length === 0 ? (
        <EmptyState
          icon={EMPTY_TEXT[activeTab].icon}
          title={EMPTY_TEXT[activeTab].title}
          message={EMPTY_TEXT[activeTab].message}
        />
      ) : (
        <div className="session-list">
          {currentList.map((session) => (
            <TutorSessionCard
              key={session.id}
              session={session}
              student={getUser(users, session.studentId)}
              module={getModule(modules, session.moduleCode)}
              slot={findSlot(session.slotId)}
            >
              {renderActions(session)}
            </TutorSessionCard>
          ))}
        </div>
      )}

      <section className="card">
        <h2 className="card-title">My availability</h2>
        <p className="muted small">Add time slots juniors can book. Booked slots can't be removed.</p>

        <SlotForm existingSlots={allMySlots} onAddSlot={onAddSlot} />

        {upcomingSlots.length === 0 ? (
          <EmptyState icon="🕒" title="No upcoming slots" message="Add a slot above so students can book you." />
        ) : (
          <table className="slot-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {upcomingSlots.map((slot) => (
                <tr key={slot.id}>
                  <td>{formatDate(slot.date)}</td>
                  <td>
                    {slot.startTime} - {slot.endTime}
                  </td>
                  <td>
                    {slot.isBooked ? (
                      <span className="badge badge-accepted">Booked</span>
                    ) : (
                      <span className="badge badge-open">Open</span>
                    )}
                  </td>
                  <td className="right">
                    {!slot.isBooked && (
                      <button className="btn btn-link danger" onClick={() => onDeleteSlot(slot.id)}>
                        Remove
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}

export default TutorDashboardPage;
