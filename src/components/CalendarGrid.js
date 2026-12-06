import { TODAY } from "../data/mockData";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

// Only this many chips fit in one day box; the rest become "+2 more"
const MAX_CHIPS = 2;

// Month grid for the calendar page (Member 3).
// Props:
//   year, month   = which month to draw (month is 0-11, like JavaScript's Date)
//   events        = [{ id, date: "YYYY-MM-DD", startTime, endTime, title, type }]  type is used for the chip colour
//   selectedDate  = "YYYY-MM-DD" of the day that is clicked, or ""
//   onSelectDate  = function called with the date text when a day is clicked
//   onPrevMonth / onNextMonth = functions for the ‹ and › buttons
function CalendarGrid({ year, month, events, selectedDate, onSelectDate, onPrevMonth, onNextMonth }) {
  // 1. Which weekday is the 1st of the month? 0 = Sunday ... 6 = Saturday
  const firstWeekday = new Date(year, month, 1).getDay();

  // 2. How many days in this month? Day 0 of NEXT month = last day of THIS month
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // 3. Build the list of boxes: empty boxes first, so day 1 lands under the right weekday
  const cells = [];
  for (let i = 0; i < firstWeekday; i++) {
    cells.push(null);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    cells.push(day);
  }

  // Turn a day number into "YYYY-MM-DD" (the same format as the mock data)
  function toDateText(day) {
    const mm = String(month + 1).padStart(2, "0");
    const dd = String(day).padStart(2, "0");
    return `${year}-${mm}-${dd}`;
  }

  return (
    <section className="card calendar">
      <div className="calendar-head">
        <h2 className="card-title">
          {MONTH_NAMES[month]} {year}
        </h2>
        <div className="calendar-nav">
          <button className="btn btn-ghost btn-sm" onClick={onPrevMonth} aria-label="Previous month">
            ‹
          </button>
          <button className="btn btn-ghost btn-sm" onClick={onNextMonth} aria-label="Next month">
            ›
          </button>
        </div>
      </div>

      <div className="calendar-grid">
        {WEEKDAYS.map((name) => (
          <div key={name} className="calendar-weekday small">
            {name}
          </div>
        ))}

        {cells.map((day, index) => {
          // Empty box before the 1st
          if (day === null) {
            return <div key={`blank-${index}`} className="calendar-cell blank" />;
          }

          const dateText = toDateText(day);
          const dayEvents = events.filter((e) => e.date === dateText);

          // Build the class list, e.g. "calendar-cell past selected"
          let className = "calendar-cell";
          if (dateText < TODAY) className += " past";
          if (dateText === TODAY) className += " today";
          if (dateText === selectedDate) className += " selected";

          return (
            <button key={dateText} className={className} onClick={() => onSelectDate(dateText)}>
              <span className="calendar-day">{day}</span>
              {dayEvents.slice(0, MAX_CHIPS).map((e) => (
                <span key={e.id} className={`event-chip chip-${e.type}`}>
                  {e.title}
                </span>
              ))}
              {dayEvents.length > MAX_CHIPS && (
                <span className="more-events">+{dayEvents.length - MAX_CHIPS} more</span>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default CalendarGrid;
