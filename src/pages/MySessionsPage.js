import { useState } from "react";
import Tabs from "../components/Tabs";
import EmptyState from "../components/EmptyState";
import SessionCard from "../components/SessionCard";
import ReviewForm from "../components/ReviewForm";
import { TODAY } from "../data/mockData";
import { getUser, getModule } from "../data/helpers";

// Empty-state text for each tab
const EMPTY_TEXT = {
  upcoming: { icon: "📅", title: "No upcoming sessions", message: "Book a tutor before your next CA and it will show up here." },
  completed: { icon: "🎓", title: "No completed sessions yet", message: "After a session is done, you can rate your tutor here." },
  cancelled: { icon: "🗂️", title: "Nothing cancelled", message: "Cancelled and missed sessions will appear here." },
};

// Member 3 – the STUDENT's own sessions, split into tabs.
function MySessionsPage({
  studentUser,
  users,
  tutorProfiles,
  modules,
  slots,
  sessions,
  reviews,
  onCancel,
  onAddReview,
}) {
  // Which tab is open: "upcoming" | "completed" | "cancelled"
  const [activeTab, setActiveTab] = useState("upcoming");
  // Id of the session the student is cancelling (shows the reason box), or null
  const [cancellingId, setCancellingId] = useState(null);
  const [cancelReason, setCancelReason] = useState("");
  const [cancelError, setCancelError] = useState("");
  // Id of the completed session the student is rating (shows the review form), or null
  const [ratingId, setRatingId] = useState(null);

  // ----- Lookups: turn an id into the full record -----
  function findSlot(slotId) {
    return slots.find((s) => s.id === slotId);
  }

  // session.tutorId points to a TutorProfile (t1), and the profile points to a User (u3)
  function findTutorUser(tutorId) {
    const profile = tutorProfiles.find((p) => p.id === tutorId);
    return profile ? getUser(users, profile.userId) : undefined;
  }

  // "2026-12-02 15:00" so sessions can be sorted by date, then time
  function sortKey(session) {
    const slot = findSlot(session.slotId);
    return slot ? `${slot.date} ${slot.startTime}` : "";
  }

  // ----- Derived data (calculated from props, so no extra state needed) -----
  const mySessions = sessions.filter((s) => s.studentId === studentUser.id);

  // filter() already makes a new array, so sorting it does not change the props
  const upcoming = mySessions
    .filter((s) => s.status === "Requested" || s.status === "Accepted")
    .sort((a, b) => sortKey(a).localeCompare(sortKey(b)));
  const completed = mySessions.filter((s) => s.status === "Completed");
  const cancelled = mySessions.filter((s) => s.status === "Cancelled" || s.status === "No-show");
  const lists = { upcoming: upcoming, completed: completed, cancelled: cancelled };

  const tabs = [
    { id: "upcoming", label: "Upcoming", count: upcoming.length },
    { id: "completed", label: "Completed", count: completed.length },
    { id: "cancelled", label: "Cancelled", count: cancelled.length },
  ];

  // ----- Cancel a session (step 1: open the box, step 2: confirm) -----
  function startCancel(sessionId) {
    setCancellingId(sessionId);
    setCancelReason("");
    setCancelError("");
  }

  function confirmCancel(sessionId) {
    // Validation: the tutor should know why, so a short reason is required
    if (cancelReason.trim().length < 5) {
      setCancelError("Please give a short reason (at least 5 characters).");
      return;
    }
    onCancel(sessionId, cancelReason.trim());
    setCancellingId(null);
  }

  // ----- Rate a completed session -----
  function submitReview(sessionId, rating, comment) {
    onAddReview(sessionId, rating, comment);
    setRatingId(null);
  }

  // The buttons under each card depend on the session's status.
  function renderActions(session) {
    if (session.status === "Requested" || session.status === "Accepted") {
      const slot = findSlot(session.slotId);
      // Too late to cancel on the day itself (or after): the tutor may already be on the way.
      if (slot && slot.date <= TODAY) {
        return <span className="hint">This session is today or already past, so it can no longer be cancelled here.</span>;
      }

      // Step 2 of cancelling: ask for a reason
      if (cancellingId === session.id) {
        return (
          <div className="reason-box">
            <div className="decline-box">
              <input
                type="text"
                placeholder="Reason, e.g. I have a clash with my lab test"
                value={cancelReason}
                onChange={(e) => {
                  setCancelReason(e.target.value);
                  setCancelError("");
                }}
                maxLength={100}
                className={cancelError ? "invalid" : ""}
              />
              <button className="btn btn-ghost btn-sm" onClick={() => setCancellingId(null)}>
                Back
              </button>
              <button className="btn btn-danger btn-sm" onClick={() => confirmCancel(session.id)}>
                Confirm cancel
              </button>
            </div>
            {cancelError && <span className="error-text">{cancelError}</span>}
          </div>
        );
      }

      return (
        <button className="btn btn-danger-ghost btn-sm" onClick={() => startCancel(session.id)}>
          Cancel session
        </button>
      );
    }

    if (session.status === "Completed") {
      // One review per session: if it is already rated, show the review instead of the button
      const myReview = reviews.find((r) => r.sessionId === session.id);
      if (myReview) {
        return (
          <div className="your-review">
            <span className="stars">
              <span className="stars-icons">
                {"★".repeat(myReview.rating)}
                {"☆".repeat(5 - myReview.rating)}
              </span>
              <span className="stars-number">Your review</span>
            </span>
            <p>"{myReview.comment}"</p>
          </div>
        );
      }

      if (ratingId === session.id) {
        const tutor = findTutorUser(session.tutorId);
        return (
          <ReviewForm
            tutorName={tutor ? tutor.name.split(" ")[0] : "your tutor"}
            onSubmit={(rating, comment) => submitReview(session.id, rating, comment)}
            onCancel={() => setRatingId(null)}
          />
        );
      }

      return (
        <button className="btn btn-primary btn-sm" onClick={() => setRatingId(session.id)}>
          ⭐ Rate this session
        </button>
      );
    }

    // Cancelled and No-show sessions have no buttons
    return null;
  }

  const currentList = lists[activeTab];

  return (
    <div>
      <div className="page-head">
        <h1>
          My <em>sessions</em>
        </h1>
        <p className="muted">Hi {studentUser.name.split(" ")[0]}! Here are all the sessions you have booked.</p>
      </div>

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
            <SessionCard
              key={session.id}
              session={session}
              tutor={findTutorUser(session.tutorId)}
              module={getModule(modules, session.moduleCode)}
              slot={findSlot(session.slotId)}
            >
              {renderActions(session)}
            </SessionCard>
          ))}
        </div>
      )}
    </div>
  );
}

export default MySessionsPage;
