import { useState } from "react";
import { TODAY } from "../data/mockData";

// Form to add a new free time
function SlotForm({ onAddSlot }) {
  // Form inputs
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [error, setError] = useState("");

  // Validate and add a free time
  function handleSubmit(e) {
    e.preventDefault();

    if (date === "" || startTime === "" || endTime === "") {
      setError("Please fill in the date, start and end time.");
    } else if (date < TODAY) {
      setError("Date cannot be in the past.");
    } else if (endTime <= startTime) {
      setError("End time must be after start time.");
    } else {
      onAddSlot({ date: date, startTime: startTime, endTime: endTime });
      setError("");
      setDate("");
      setStartTime("");
      setEndTime("");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      <input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} />
      <input type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} />
      <button className="btn btn-primary">+ Add free time</button>
      {error && <p className="error-text">{error}</p>}
    </form>
  );
}

export default SlotForm;
