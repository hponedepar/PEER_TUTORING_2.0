import { useState } from "react";

// Staff Panel > Modules tab: add and remove modules
function ModuleManager({ modules, onAddModule, onDeleteModule }) {
  // Form inputs
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  // Validate and add a module
  function handleSubmit(e) {
    e.preventDefault();
    const sameCode = modules.filter((m) => m.code === code);

    if (code.length !== 4 || name === "") {
      setError("Type a 4-character code (e.g. C304) and a name.");
    } else if (sameCode.length > 0) {
      setError(`${code} is already in the list.`);
    } else {
      onAddModule({ code: code, name: name });
      setError("");
      setCode("");
      setName("");
    }
  }

  return (
    <section className="card">
      {/* Add module form */}
      <form onSubmit={handleSubmit}>
        <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="e.g. C308" />
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Data Analytics" />
        <button className="btn btn-primary">Add module</button>
        {error && <p className="error-text">{error}</p>}
      </form>

      {/* List of modules */}
      <ul>
        {modules.map((m) => (
          <li key={m.code}>
            {m.code} · {m.name}{" "}
            <button className="btn btn-link danger" onClick={() => onDeleteModule(m.code)}>Remove</button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default ModuleManager;
