import { useState } from "react";

// Staff Panel > Modules tab: add, edit and remove modules
function ModuleManager({ modules, onAddModule, onEditModule, onDeleteModule }) {
  // Form inputs
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  // Code of the module being edited ("" = adding a new one)
  const [editingCode, setEditingCode] = useState("");

  // Empty the form and go back to "add" mode
  function resetForm() {
    setCode("");
    setName("");
    setError("");
    setEditingCode("");
  }

  // Edit button: copy the module's values into the form
  function startEdit(module) {
    setCode(module.code);
    setName(module.name);
    setError("");
    setEditingCode(module.code);
  }

  // Cancel button: stop editing without saving
  function handleCancel(event) {
    event.preventDefault();
    resetForm();
  }

  // Remove button: stop editing first if this is the module being edited
  function handleDelete(moduleCode) {
    if (moduleCode === editingCode) {
      resetForm();
    }
    onDeleteModule(moduleCode);
  }

  // Validate, then add or save the module
  function handleSubmit(event) {
    event.preventDefault();
    const sameCode = modules.filter((m) => m.code === code);

    if (code.length !== 4 || name === "") {
      setError("Type a 4-character code (e.g. C304) and a name.");
    } else if (editingCode !== "") {
      // Only the name changes; the code stays the same (CA dates use it)
      onEditModule({ code: editingCode, name });
      resetForm();
    } else if (sameCode.length > 0) {
      setError(`${code} is already in the list.`);
    } else {
      onAddModule({ code, name });
      resetForm();
    }
  }

  return (
    <section className="card">
      {/* Add / edit module form */}
      <form onSubmit={handleSubmit} className={editingCode !== "" ? "editing" : ""}>
        {/* The code box is locked while editing */}
        <input
          value={code}
          onChange={(event) => setCode(event.target.value)}
          placeholder="e.g. C308"
          disabled={editingCode !== ""}
        />
        <input value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Data Analytics" />
        <button className="btn btn-primary">{editingCode !== "" ? "💾 Save changes" : "Add module"}</button>
        {editingCode !== "" && <button className="btn btn-ghost" onClick={handleCancel}>Cancel</button>}
        {error && <p className="error-text">{error}</p>}
      </form>

      {/* List of modules */}
      <ul className="item-list">
        {modules.map((m) => (
          <li key={m.code} className={m.code === editingCode ? "item-row editing" : "item-row"}>
            <span className="item-text">
              <strong>{m.code}</strong> · {m.name}
            </span>
            <span className="item-actions">
              <button className="btn btn-ghost btn-sm" onClick={() => startEdit(m)}>✏️ Edit</button>
              <button className="btn btn-danger-ghost btn-sm" onClick={() => handleDelete(m.code)}>❌ Remove</button>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default ModuleManager;
