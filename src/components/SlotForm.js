import { useState } from "react";
import { TODAY } from "../data/sampleData";

// My free times: form to add or edit a free time, and the list of my times
function SlotForm({ slots, onAddSlot, onEditSlot, onDeleteSlot }) {
  // Form inputs
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [error, setError] = useState("");
  // Id of the time being edited ("" = adding a new one)
  const [editingId, setEditingId] = useState("");

  // Empty the form and go back to "add" mode
  function resetForm() {
    setDate("");
    setStartTime("");
    setEndTime("");
    setError("");
    setEditingId("");
  }

  // Edit button: copy the slot's values into the form
  function startEdit(slot) {
    setDate(slot.date);
    setStartTime(slot.startTime);
    setEndTime(slot.endTime);
    setError("");
    setEditingId(slot.id);
  }

  // Cancel button: stop editing without saving
  function handleCancel(event) {
    event.preventDefault();
    resetForm();
  }

  // Remove button: stop editing first if this is the time being edited
  function handleDelete(slotId) {
    if (slotId === editingId) {
      resetForm();
    }
    onDeleteSlot(slotId);
  }

  // Validate, then add or save the free time
  function handleSubmit(event) {
    event.preventDefault();

    if (date === "" || startTime === "" || endTime === "") {
      setError("Please fill in the date, start and end time.");
    } else if (date < TODAY) {
      setError("Date cannot be in the past.");
    } else if (endTime <= startTime) {
      setError("End time must be after start time.");
    } else {
      if (editingId !== "") {
        onEditSlot({ id: editingId, date, startTime, endTime });
      } else {
        onAddSlot({ date, startTime, endTime });
      }
      resetForm();
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit} className={editingId !== "" ? "editing" : ""}>
        <input type="date" value={date} onChange={(event) => setDate(event.target.value)} />
        <input type="time" value={startTime} onChange={(event) => setStartTime(event.target.value)} />
        <input type="time" value={endTime} onChange={(event) => setEndTime(event.target.value)} />
        <button className="btn btn-primary">{editingId !== "" ? "💾 Save changes" : "+ Add free time"}</button>
        {editingId !== "" && <button className="btn btn-ghost" onClick={handleCancel}>Cancel</button>}
        {error && <p className="error-text">{error}</p>}
      </form>

      <ul className="item-list">
        {slots.map((slot) => (
          <li key={slot.id} className={slot.id === editingId ? "item-row editing" : "item-row"}>
            <span className="item-text">
              📅 {slot.date} &nbsp;·&nbsp; 🕒 {slot.startTime} - {slot.endTime}{" "}
              <span className={slot.isBooked ? "pill pill-booked" : "pill pill-free"}>
                {slot.isBooked ? "Booked" : "Free"}
              </span>
              {/* Who booked it (the dashboard adds studentName, topic, moduleCode, sessionStatus) */}
              {slot.studentName !== "" && (
                <span className="item-sub">
                  🎓 {slot.studentName} · 📘 {slot.moduleCode} · {slot.topic} · <em>{slot.sessionStatus}</em>
                </span>
              )}
            </span>
            <span className="item-actions">
              <button className="btn btn-ghost btn-sm" onClick={() => startEdit(slot)}>✏️ Edit</button>
              <button className="btn btn-danger-ghost btn-sm" onClick={() => handleDelete(slot.id)}>❌ Remove</button>
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}

export default SlotForm;
