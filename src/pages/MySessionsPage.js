import { useState } from "react";
import Tabs from "../components/Tabs";
import EmptyState from "../components/EmptyState";
import SessionCard from "../components/SessionCard";
import { getUser, getModule } from "../data/helpers";

// Empty-state text for each tab
const EMPTY_TEXT = {
  upcoming: { icon: "📅", title: "No upcoming sessions", message: "Book a tutor before your next CA and it will show up here." },
  completed: { icon: "🎓", title: "No completed sessions yet", message: "After a session is done, you can rate your tutor here." },
  cancelled: { icon: "🗂️", title: "Nothing cancelled", message: "Cancelled and missed sessions will appear here." },
};

// Member 3 – the STUDENT's own sessions, split into tabs.
function MySessionsPage({ studentUser, users, tutorProfiles, modules, slots, sessions }) {
  // Which tab is open: "upcoming" | "completed" | "cancelled"
  const [activeTab, setActiveTab] = useState("upcoming");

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
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default MySessionsPage;
