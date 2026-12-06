import { useState } from "react";
import CalendarGrid from "../components/CalendarGrid";
import DayAgenda from "../components/DayAgenda";
import { TODAY } from "../data/mockData";
import { getUser, getModule } from "../data/helpers";

// Colour key shown above the calendar
const LEGEND = [
  { type: "requested", label: "Requested" },
  { type: "accepted", label: "Accepted" },
  { type: "completed", label: "Completed" },
  { type: "cancelled", label: "Cancelled / no-show" },
  { type: "open", label: "Open slot" },
  { type: "ca", label: "CA date" },
];

// Member 3 – one calendar with the student's sessions, open tutor slots and CA dates.
function CalendarPage({ studentUser, users, tutorProfiles, modules, slots, sessions, assessments }) {
  // Start on the month of "today" ("2026-11-30" -> year 2026, month 10 = November)
  const [year, setYear] = useState(Number(TODAY.slice(0, 4)));
  const [month, setMonth] = useState(Number(TODAY.slice(5, 7)) - 1);
  const [selectedDate, setSelectedDate] = useState(TODAY);
  // Which kinds of events to show (the three toggle buttons)
  const [show, setShow] = useState({ sessions: true, slots: true, cas: true });

  // ----- Month buttons: December -> January also changes the year -----
  function goToPrevMonth() {
    if (month === 0) {
      setMonth(11);
      setYear(year - 1);
    } else {
      setMonth(month - 1);
    }
  }

  function goToNextMonth() {
    if (month === 11) {
      setMonth(0);
      setYear(year + 1);
    } else {
      setMonth(month + 1);
    }
  }

  // Copy the object and flip one key, e.g. toggleShow("cas")
  function toggleShow(key) {
    setShow({ ...show, [key]: !show[key] });
  }

  function findTutorName(tutorId) {
    const profile = tutorProfiles.find((p) => p.id === tutorId);
    const user = profile ? getUser(users, profile.userId) : undefined;
    return user ? user.name : "Unknown tutor";
  }

  // ----- Turn sessions, slots and CA dates into ONE list of events (all derived, no extra state) -----

  // 1. The student's own sessions
  const sessionEvents = [];
  sessions
    .filter((s) => s.studentId === studentUser.id)
    .forEach((s) => {
      const slot = slots.find((sl) => sl.id === s.slotId);
      if (!slot) return; // slot was deleted, so we don't know the date
      sessionEvents.push({
        id: s.id,
        date: slot.date,
        startTime: slot.startTime,
        endTime: slot.endTime,
        title: s.topic,
        detail: `${s.moduleCode} with ${findTutorName(s.tutorId)}`,
        type: s.status.toLowerCase(), // "No-show" -> "no-show"
        label: s.status,
      });
    });

  // 2. Open slots from approved tutors, today or later (what the student could still book)
  const slotEvents = slots
    .filter((sl) => !sl.isBooked && sl.date >= TODAY)
    .filter((sl) => {
      const profile = tutorProfiles.find((p) => p.id === sl.tutorId);
      return profile && profile.status === "Approved";
    })
    .map((sl) => ({
      id: sl.id,
      date: sl.date,
      startTime: sl.startTime,
      endTime: sl.endTime,
      title: `Open: ${findTutorName(sl.tutorId)}`,
      detail: "Free slot you can book",
      type: "open",
      label: "Open",
    }));

  // 3. CA dates entered by RP staff
  const caEvents = assessments.map((a) => {
    const module = getModule(modules, a.moduleCode);
    return {
      id: a.id,
      date: a.date,
      startTime: "",
      endTime: "",
      title: `${a.moduleCode} ${a.title}`,
      detail: module ? module.name : "",
      type: "ca",
      label: "CA",
    };
  });

  // Join the lists the student switched on
  let events = [];
  if (show.sessions) events = [...events, ...sessionEvents];
  if (show.slots) events = [...events, ...slotEvents];
  if (show.cas) events = [...events, ...caEvents];

  const selectedEvents = events.filter((e) => e.date === selectedDate);

  const toggles = [
    { key: "sessions", label: `My sessions (${sessionEvents.length})` },
    { key: "slots", label: `Open slots (${slotEvents.length})` },
    { key: "cas", label: `CA dates (${caEvents.length})` },
  ];

  return (
    <div>
      <div className="page-head calendar-page-head">
        <div>
          <h1>
            My <em>calendar</em>
          </h1>
          <p className="muted">See your sessions next to your CA dates, and book help before it's too late.</p>
        </div>
        <div className="segmented">
          {toggles.map((t) => (
            <button
              key={t.key}
              className={show[t.key] ? "segment active" : "segment"}
              onClick={() => toggleShow(t.key)}
              aria-pressed={show[t.key]}
            >
              {show[t.key] ? "✓ " : ""}
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="legend">
        {LEGEND.map((item) => (
          <span key={item.type} className={`legend-item chip-${item.type}`}>
            {item.label}
          </span>
        ))}
      </div>

      <div className="calendar-layout">
        <CalendarGrid
          year={year}
          month={month}
          events={events}
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
          onPrevMonth={goToPrevMonth}
          onNextMonth={goToNextMonth}
        />
        <DayAgenda date={selectedDate} events={selectedEvents} />
      </div>
    </div>
  );
}

export default CalendarPage;
