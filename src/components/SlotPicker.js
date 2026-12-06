// MEMBER 2 (Alvin): slot buttons used by the Booking page (whole file)
// Part of my allocation: Booking, reminders & chat.

import { formatDate } from "../data/helpers";

// Grid of a tutor's time slots. Taken slots are greyed out and can't be clicked.
// Props:
//   slots          - array of slot objects (already filtered to one tutor)
//   selectedSlotId - id of the slot the student picked ("" if none)
//   caDate         - "YYYY-MM-DD" of the module's next CA, or "" (used to flag "Before CA" slots)
//   onSelect       - function(slotId) called when a free slot is clicked
//   invalid        - an error message (or nothing) - if there is one, show the red outline
function SlotPicker({ slots, selectedSlotId, caDate, onSelect, invalid }) {
  return (
    <div className={invalid ? "slot-grid invalid" : "slot-grid"}>
      {slots.map((slot) => {
        let className = "slot";
        if (slot.isBooked) className += " booked";
        if (slot.id === selectedSlotId) className += " selected";

        const beforeCa = caDate !== "" && slot.date < caDate;

        return (
          <button
            key={slot.id}
            type="button"
            className={className}
            disabled={slot.isBooked}
            onClick={() => onSelect(slot.id)}
          >
            <span className="slot-date">{formatDate(slot.date)}</span>
            <span className="slot-time">{slot.startTime}</span>
            <span className="small muted">until {slot.endTime}</span>
            {slot.isBooked && <span className="slot-flag">Taken</span>}
            {!slot.isBooked && beforeCa && <span className="slot-flag">Before CA</span>}
          </button>
        );
      })}
    </div>
  );
}

export default SlotPicker;
