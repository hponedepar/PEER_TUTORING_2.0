import { useState } from "react";

// Staff Panel > CA dates tab: add, edit and remove CA dates
function CaDateManager({ assessments, modules, onAddAssessment, onEditAssessment, onDeleteAssessment }) {
  // Form inputs
  const [moduleCode, setModuleCode] = useState("");
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [error, setError] = useState("");
  // Id of the CA date being edited ("" = adding a new one)
  const [editingId, setEditingId] = useState("");

  // Empty the form and go back to "add" mode
  function resetForm() {
    setModuleCode("");
    setTitle("");
    setDate("");
    setError("");
    setEditingId("");
  }

  // Edit button: copy the CA date's values into the form
  function startEdit(assessment) {
    setModuleCode(assessment.moduleCode);
    setTitle(assessment.title);
    setDate(assessment.date);
    setError("");
    setEditingId(assessment.id);
  }

  // Cancel button: stop editing without saving
  function handleCancel(event) {
    event.preventDefault();
    resetForm();
  }

  // Remove button: stop editing first if this is the CA date being edited
  function handleDelete(assessmentId) {
    if (assessmentId === editingId) {
      resetForm();
    }
    onDeleteAssessment(assessmentId);
  }

  // Validate, then add or save the CA date
  function handleSubmit(event) {
    event.preventDefault();
    // Same module + title already used by ANOTHER CA date (skip the one being edited)
    const sameTitle = assessments.filter(
      (a) => a.moduleCode === moduleCode && a.title === title && a.id !== editingId
    );

    if (moduleCode === "" || title === "" || date === "") {
      setError("Please choose a module, type the assessment and pick a date.");
    } else if (sameTitle.length > 0) {
      setError(`${moduleCode} already has "${title}".`);
    } else {
      if (editingId !== "") {
        onEditAssessment({ id: editingId, moduleCode, title, date });
      } else {
        onAddAssessment({ moduleCode, title, date });
      }
      resetForm();
    }
  }

  return (
    <section className="card">
      {/* Add / edit CA date form */}
      <form onSubmit={handleSubmit} className={editingId !== "" ? "editing" : ""}>
        <select value={moduleCode} onChange={(event) => setModuleCode(event.target.value)}>
          <option value="">-- Module --</option>
          {modules.map((m) => (
            <option key={m.code} value={m.code}>{m.code}</option>
          ))}
        </select>
        <input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="e.g. CA1 Quiz" />
        <input type="date" value={date} onChange={(event) => setDate(event.target.value)} />
        <button className="btn btn-primary">{editingId !== "" ? "💾 Save changes" : "Add CA date"}</button>
        {editingId !== "" && <button className="btn btn-ghost" onClick={handleCancel}>Cancel</button>}
        {error && <p className="error-text">{error}</p>}
      </form>

      {/* List of CA dates */}
      <ul className="item-list">
        {assessments.map((a) => (
          <li key={a.id} className={a.id === editingId ? "item-row editing" : "item-row"}>
            <span className="item-text">
              {a.date} · <strong>{a.moduleCode}</strong> · {a.title}
            </span>
            <span className="item-actions">
              <button className="btn btn-ghost btn-sm" onClick={() => startEdit(a)}>✏️ Edit</button>
              <button className="btn btn-danger-ghost btn-sm" onClick={() => handleDelete(a.id)}>❌ Remove</button>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default CaDateManager;
