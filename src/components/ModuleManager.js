import { useState } from "react";
import EmptyState from "./EmptyState";

// Checks the RP module code format: 1 letter followed by 3 digits, e.g. "C304".
function isValidModuleCode(code) {
  if (code.length !== 4) return false;
  const letter = code[0];
  const digits = code.slice(1);
  const letterOk = letter >= "A" && letter <= "Z";
  // Every one of the last 3 characters must be 0-9 (so "C3.5" or "C1e2" are rejected)
  const digitsOk = digits.split("").every((ch) => ch >= "0" && ch <= "9");
  return letterOk && digitsOk;
}

// Staff Panel > Modules tab.
// Staff add the modules students can get help with, and remove modules nobody uses.
function ModuleManager({ modules, tutorProfiles, sessions, assessments, onAddModule, onDeleteModule }) {
  // Controlled form inputs
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  // One error message per field, e.g. { code: "...", name: "..." }
  const [errors, setErrors] = useState({});

  function validate(cleanCode, cleanName) {
    const newErrors = {};

    if (!isValidModuleCode(cleanCode)) {
      newErrors.code = "Use the RP format: 1 letter + 3 digits, e.g. C304.";
    } else if (modules.some((m) => m.code === cleanCode)) {
      newErrors.code = `${cleanCode} is already in the list.`;
    }

    if (cleanName.length < 3) {
      newErrors.name = "Module name must be at least 3 characters.";
    } else if (cleanName.length > 60) {
      newErrors.name = "Keep the module name under 60 characters.";
    }

    return newErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const cleanCode = code.trim().toUpperCase();
    const cleanName = name.trim();

    const newErrors = validate(cleanCode, cleanName);
    setErrors(newErrors);

    // Only add the module when there are no errors
    if (Object.keys(newErrors).length === 0) {
      onAddModule({ code: cleanCode, name: cleanName });
      setCode("");
      setName("");
    }
  }

  // A module is "in use" if a tutor teaches it, a session is about it, or it has a CA date.
  // Removing it would leave those records pointing to a module that no longer exists.
  function countTutors(moduleCode) {
    return tutorProfiles.filter((p) => p.modulesTaught.some((t) => t.moduleCode === moduleCode)).length;
  }

  function countSessions(moduleCode) {
    return sessions.filter((s) => s.moduleCode === moduleCode).length;
  }

  function isInUse(moduleCode) {
    const hasCa = assessments.some((a) => a.moduleCode === moduleCode);
    return countTutors(moduleCode) > 0 || countSessions(moduleCode) > 0 || hasCa;
  }

  return (
    <div>
      <form className="card module-form" onSubmit={handleSubmit} noValidate>
        <h2 className="card-title">Add a module</h2>
        <div className="module-form-row">
          <div className="field">
            <label htmlFor="module-code">Module code</label>
            <input
              id="module-code"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className={errors.code ? "invalid" : ""}
              placeholder="e.g. C308"
              maxLength={4}
            />
            {errors.code && <span className="error-text">{errors.code}</span>}
          </div>

          <div className="field">
            <label htmlFor="module-name">Module name</label>
            <input
              id="module-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={errors.name ? "invalid" : ""}
              placeholder="e.g. Data Analytics"
            />
            {errors.name && <span className="error-text">{errors.name}</span>}
          </div>

          <button type="submit" className="btn btn-primary">
            Add module
          </button>
        </div>
      </form>

      {modules.length === 0 ? (
        <EmptyState icon="📚" title="No modules yet" message="Add the first module using the form above." />
      ) : (
        <section className="card">
          <h2 className="card-title">Modules ({modules.length})</h2>
          <table className="slot-table">
            <thead>
              <tr>
                <th>Code</th>
                <th>Name</th>
                <th>Tutors</th>
                <th>Sessions</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {modules.map((m) => (
                <tr key={m.code}>
                  <td>
                    <strong>{m.code}</strong>
                  </td>
                  <td>{m.name}</td>
                  <td>{countTutors(m.code)}</td>
                  <td>{countSessions(m.code)}</td>
                  <td className="right">
                    {isInUse(m.code) ? (
                      <span className="hint" title="Modules with tutors, sessions or CA dates can't be removed">
                        In use
                      </span>
                    ) : (
                      <button className="btn btn-link danger" onClick={() => onDeleteModule(m.code)}>
                        Remove
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </div>
  );
}

export default ModuleManager;
