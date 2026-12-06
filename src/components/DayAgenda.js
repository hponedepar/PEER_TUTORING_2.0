import EmptyState from "./EmptyState";
import { formatDate } from "../data/helpers";

// Side panel on the calendar page: everything happening on the day that was clicked (Member 3).
// Props:
//   date   = "YYYY-MM-DD" of the selected day, or "" if no day is picked yet
//   events = that day's events: [{ id, startTime, endTime, title, detail, type, label }]
//            CA dates have no times, so startTime and endTime are "" for them
function DayAgenda({ date, events }) {
  // No day clicked yet
  if (date === "") {
    return (
      <aside className="card agenda">
        <h2 className="card-title">Day details</h2>
        <EmptyState icon="👆" title="Pick a day" message="Click any day on the calendar to see what's on." />
      </aside>
    );
  }

  // Earliest first. CA dates have startTime "", so they go to the top as "All day".
  // slice() makes a copy first, because sort() changes the array it is called on.
  const sortedEvents = events.slice().sort((a, b) => a.startTime.localeCompare(b.startTime));

  return (
    <aside className="card agenda">
      <h2 className="card-title">{formatDate(date)}</h2>

      {sortedEvents.length === 0 ? (
        <EmptyState icon="🌤️" title="Nothing on this day" message="A free day! A good time to revise or book a tutor." />
      ) : (
        <ul className="agenda-list">
          {sortedEvents.map((e) => (
            <li key={e.id} className={`agenda-item chip-border-${e.type}`}>
              <div className="agenda-time">
                {e.startTime === "" ? (
                  <span>All day</span>
                ) : (
                  <>
                    <span>{e.startTime}</span>
                    <span className="muted small">{e.endTime}</span>
                  </>
                )}
              </div>
              <div className="agenda-info">
                <strong>{e.title}</strong>
                <span className="muted small">{e.detail}</span>
              </div>
              <span className={`badge badge-${e.type}`}>{e.label}</span>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}

export default DayAgenda;
