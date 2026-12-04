import { useState } from "react";
import { TODAY } from "../data/mockData";
import { toMinutes } from "../data/helpers";

const EMPTY_FORM = { date: "", startTime: "", endTime: "" };

// Tutor Dashboard > "My availability" form for adding a new time slot.
// Props:
//   existingSlots = this tutor's slots, used to stop overlapping slots
//   onAddSlot     = function from App.js that saves the new slot
function SlotForm({ existingSlots, onAddSlot }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    // Clear this field's error (and the overlap error) as soon as the tutor edits it.
    setErrors({ ...errors, [e.target.name]: "", overlap: "" });
  }

  function validate() {
    const newErrors = {};

    // 1. Required fields and no past dates
    if (!form.date) newErrors.date = "Pick a date.";
    else if (form.date < TODAY) newErrors.date = "Date cannot be in the past.";
    if (!form.startTime) newErrors.startTime = "Pick a start time.";
    if (!form.endTime) newErrors.endTime = "Pick an end time.";

    // 2. Length of the slot: end after start, between 30 minutes and 3 hours
    if (form.startTime && form.endTime) {
      const length = toMinutes(form.endTime) - toMinutes(form.startTime);
      if (length <= 0) newErrors.endTime = "End time must be after start time.";
      else if (length < 30) newErrors.endTime = "Slots must be at least 30 minutes.";
      else if (length > 180) newErrors.endTime = "Slots can be at most 3 hours.";
    }

    // 3. Overlap check, only when everything else is fine.
    // Two slots on the same day overlap when: newStart < oldEnd AND newEnd > oldStart.
    if (Object.keys(newErrors).length === 0) {
      const newStart = toMinutes(form.startTime);
      const newEnd = toMinutes(form.endTime);
      const clash = existingSlots.find(
        (s) => s.date === form.date && newStart < toMinutes(s.endTime) && newEnd > toMinutes(s.startTime)
      );
      if (clash) {
        newErrors.overlap = `This overlaps your slot ${clash.startTime} - ${clash.endTime} on the same day.`;
      }
    }

    return newErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      onAddSlot(form);
      setForm(EMPTY_FORM);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="slot-form-row">
        <div className="field">
          <label htmlFor="slot-date">Date</label>
          <input
            id="slot-date"
            type="date"
            name="date"
            min={TODAY}
            value={form.date}
            onChange={handleChange}
            className={errors.date ? "invalid" : ""}
          />
          {errors.date && <span className="error-text">{errors.date}</span>}
        </div>

        <div className="field">
          <label htmlFor="slot-start">Start</label>
          <input
            id="slot-start"
            type="time"
            name="startTime"
            value={form.startTime}
            onChange={handleChange}
            className={errors.startTime ? "invalid" : ""}
          />
          {errors.startTime && <span className="error-text">{errors.startTime}</span>}
        </div>

        <div className="field">
          <label htmlFor="slot-end">End</label>
          <input
            id="slot-end"
            type="time"
            name="endTime"
            value={form.endTime}
            onChange={handleChange}
            className={errors.endTime ? "invalid" : ""}
          />
          {errors.endTime && <span className="error-text">{errors.endTime}</span>}
        </div>

        <button type="submit" className="btn btn-primary">
          + Add slot
        </button>
      </div>
      {errors.overlap && <p className="error-text">{errors.overlap}</p>}
    </form>
  );
}

export default SlotForm;
