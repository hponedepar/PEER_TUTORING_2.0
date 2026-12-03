import { useState } from "react";

// Staff Panel > CA dates tab: add and remove CA dates
function CaDateManager({ assessments, modules, onAddAssessment, onDeleteAssessment }) {
  // Form inputs
  const [moduleCode, setModuleCode] = useState("");
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [error, setError] = useState("");

  // Validate and add a CA date
  function handleSubmit(event) {
    event.preventDefault();
    const sameTitle = assessments.filter((a) => a.moduleCode === moduleCode && a.title === title);

    if (moduleCode === "" || title === "" || date === "") {
      setError("Please choose a module, type the assessment and pick a date.");
    } else if (sameTitle.length > 0) {
      setError(`${moduleCode} already has "${title}".`);
    } else {
      onAddAssessment({ moduleCode, title, date });
      setError("");
      setModuleCode("");
      setTitle("");
      setDate("");
    }
  }

  return (
    <section className="card">
      {/* Add CA date form */}
      <form onSubmit={handleSubmit}>
        <select value={moduleCode} onChange={(event) => setModuleCode(event.target.value)}>
          <option value="">-- Module --</option>
          {modules.map((m) => (
            <option key={m.code} value={m.code}>{m.code}</option>
          ))}
        </select>
        <input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="e.g. CA1 Quiz" />
        <input type="date" value={date} onChange={(event) => setDate(event.target.value)} />
        <button className="btn btn-primary">Add CA date</button>
        {error && <p className="error-text">{error}</p>}
      </form>

      {/* List of CA dates */}
      <ul>
        {assessments.map((a) => (
          <li key={a.id}>
            {a.date} · {a.moduleCode} · {a.title}{" "}
            <button className="btn btn-link danger" onClick={() => onDeleteAssessment(a.id)}>Remove</button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default CaDateManager;
