import { useState } from "react";
import EmptyState from "./EmptyState";
import { TODAY } from "../data/mockData";
import { formatDate, addDays, daysBetween } from "../data/helpers";

// Peer tutoring is planned in the 7 days before each CA, when students are most motivated to come.
const WINDOW_DAYS = 7;

const EMPTY_FORM = { moduleCode: "", title: "", date: "" };

// Staff Panel > CA dates tab.
// Staff enter CA dates (after checking with module chairs) and see how many
// tutoring sessions are booked in the week before each CA.
function CaDateManager({ assessments, modules, slots, sessions, onAddAssessment, onDeleteAssessment }) {
  // One state object for the whole form
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  // One change handler for all inputs: the input's "name" says which field to update.
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function validate() {
    const newErrors = {};
    const title = form.title.trim();

    if (!form.moduleCode) newErrors.moduleCode = "Choose a module.";

    if (title.length < 3) newErrors.title = "At least 3 characters, e.g. CA1 Quiz.";
    else if (title.length > 40) newErrors.title = "Keep it under 40 characters.";
    else if (
      assessments.some((a) => a.moduleCode === form.moduleCode && a.title.toLowerCase() === title.toLowerCase())
    ) {
      newErrors.title = `${form.moduleCode} already has "${title}".`;
    }

    if (!form.date) newErrors.date = "Pick the CA date.";
    else if (form.date < TODAY) newErrors.date = "The CA date can't be in the past.";

    return newErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      onAddAssessment({ moduleCode: form.moduleCode, title: form.title.trim(), date: form.date });
      setForm(EMPTY_FORM);
    }
  }

  // Counts the sessions for this CA's module that happen in the 7 days before the CA.
  // Cancelled sessions are not counted.
  function countSessionsInWindow(assessment) {
    const windowStart = addDays(assessment.date, -WINDOW_DAYS);
    return sessions.filter((s) => {
      if (s.moduleCode !== assessment.moduleCode || s.status === "Cancelled") return false;
      const slot = slots.find((sl) => sl.id === s.slotId);
      return slot !== undefined && slot.date >= windowStart && slot.date < assessment.date;
    }).length;
  }

  // Text such as "in 7 days", "today" or "done"
  function whenText(date) {
    const days = daysBetween(TODAY, date);
    if (days < 0) return "done";
    if (days === 0) return "today";
    if (days === 1) return "tomorrow";
    return `in ${days} days`;
  }

  // Copy the array before sorting so we never change the props directly. Earliest CA first.
  const sortedAssessments = [...assessments].sort((a, b) => (a.date < b.date ? -1 : 1));

  return (
    <div>
      <form className="card module-form" onSubmit={handleSubmit} noValidate>
        <h2 className="card-title">Add a CA date</h2>
        <p className="muted small">
          CA dates show on every student's and tutor's calendar, with a {WINDOW_DAYS}-day tutoring window before each one.
        </p>
        <div className="ca-form-row">
          <div className="field">
            <label htmlFor="ca-module">Module</label>
            <select
              id="ca-module"
              name="moduleCode"
              value={form.moduleCode}
              onChange={handleChange}
              className={errors.moduleCode ? "invalid" : ""}
            >
              <option value="">-- Module --</option>
              {modules.map((m) => (
                <option key={m.code} value={m.code}>
                  {m.code} - {m.name}
                </option>
              ))}
            </select>
            {errors.moduleCode && <span className="error-text">{errors.moduleCode}</span>}
          </div>

          <div className="field">
            <label htmlFor="ca-title">Assessment</label>
            <input
              id="ca-title"
              name="title"
              value={form.title}
              onChange={handleChange}
              className={errors.title ? "invalid" : ""}
              placeholder="e.g. CA1 Quiz"
            />
            {errors.title && <span className="error-text">{errors.title}</span>}
          </div>

          <div className="field">
            <label htmlFor="ca-date">Date</label>
            <input
              id="ca-date"
              name="date"
              type="date"
              min={TODAY}
              value={form.date}
              onChange={handleChange}
              className={errors.date ? "invalid" : ""}
            />
            {errors.date && <span className="error-text">{errors.date}</span>}
          </div>

          <button type="submit" className="btn btn-primary">
            Add CA date
          </button>
        </div>
      </form>

      {sortedAssessments.length === 0 ? (
        <EmptyState icon="📝" title="No CA dates yet" message="Add the CA dates you got from the module chairs." />
      ) : (
        <section className="card">
          <h2 className="card-title">CA dates ({sortedAssessments.length})</h2>
          <table className="slot-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Module</th>
                <th>Assessment</th>
                <th>Tutoring window</th>
                <th>Sessions in window</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {sortedAssessments.map((a) => {
                const isPast = a.date < TODAY;
                const count = countSessionsInWindow(a);
                return (
                  <tr key={a.id} className={isPast ? "row-past" : ""}>
                    <td>
                      {formatDate(a.date)}
                      <div className="muted small">{whenText(a.date)}</div>
                    </td>
                    <td>
                      <strong>{a.moduleCode}</strong>
                    </td>
                    <td>{a.title}</td>
                    <td className="small">
                      {formatDate(addDays(a.date, -WINDOW_DAYS))} – {formatDate(addDays(a.date, -1))}
                    </td>
                    <td>
                      {count === 0 ? (
                        <span className="badge badge-requested">0 – promote it!</span>
                      ) : (
                        <span className="badge badge-open">{count}</span>
                      )}
                    </td>
                    <td className="right">
                      <button className="btn btn-link danger" onClick={() => onDeleteAssessment(a.id)}>
                        Remove
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>
      )}
    </div>
  );
}

export default CaDateManager;
