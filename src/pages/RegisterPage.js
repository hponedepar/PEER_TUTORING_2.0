import { useState } from "react";
import { DIPLOMAS, GRADES, MIN_TUTOR_GRADE, meetsMinGrade } from "../data/seedData";

const BIO_MAX = 300;
const BIO_MIN = 20;

const emptyForm = {
  role: "student",
  name: "",
  studentId: "",
  email: "",
  password: "",
  diploma: "",
  year: "",
  modules: [{ code: "", grade: "" }],
  bio: "",
  agree: false,
};

// Check every field and return { fieldName: "message" } for the ones that fail.
function validate(form, users) {
  const errors = {};
  const name = form.name.trim();
  const email = form.email.trim().toLowerCase();

  if (!name) errors.name = "Enter your full name.";
  else if (!/^[A-Za-z][A-Za-z .'-]{1,49}$/.test(name)) errors.name = "Use 2 to 50 letters (spaces, . ' - allowed).";

  if (!/^\d{8}$/.test(form.studentId)) errors.studentId = "Student ID is 8 digits, e.g. 24012345.";
  else if (users.some((u) => u.studentId === form.studentId)) errors.studentId = "This student ID is already registered.";

  if (!email) errors.email = "Enter your school email.";
  else if (!/^[^\s@]+@myrp\.edu\.sg$/.test(email)) errors.email = "Use your RP email ending in @myrp.edu.sg.";
  else if (users.some((u) => u.email.toLowerCase() === email)) errors.email = "This email is already registered.";

  if (form.password.length < 8) errors.password = "Password needs at least 8 characters.";

  if (!form.diploma) errors.diploma = "Choose your diploma.";
  if (!form.year) errors.year = "Choose your year of study.";

  if (form.role === "tutor") {
    const rows = form.modules;
    const codes = rows.map((r) => r.code).filter(Boolean);
    if (rows.some((r) => !r.code || !r.grade)) errors.modules = "Pick a module and the grade you got for every row.";
    else if (new Set(codes).size !== codes.length) errors.modules = "Each module can only be listed once.";
    else if (rows.some((r) => !meetsMinGrade(r.grade))) errors.modules = `You need at least ${MIN_TUTOR_GRADE} in a module to tutor it.`;

    const bio = form.bio.trim();
    if (bio.length < BIO_MIN) errors.bio = `Tell juniors about yourself in at least ${BIO_MIN} characters.`;
    else if (bio.length > BIO_MAX) errors.bio = `Keep it under ${BIO_MAX} characters.`;
  }

  if (!form.agree) errors.agree = "You need to agree to the code of conduct.";
  return errors;
}

function RegisterPage({ users, modules, onRegister, onNavigate }) {
  const [form, setForm] = useState(emptyForm);
  const [submitted, setSubmitted] = useState(false);

  // Errors only show after the first submit, then update live as the user fixes them.
  const errors = submitted ? validate(form, users) : {};
  const errorCount = Object.keys(errors).length;

  function setField(field, value) {
    setForm({ ...form, [field]: value });
  }

  function setModuleRow(index, field, value) {
    const rows = form.modules.map((row, i) => (i === index ? { ...row, [field]: value } : row));
    setForm({ ...form, modules: rows });
  }

  function addModuleRow() {
    setForm({ ...form, modules: [...form.modules, { code: "", grade: "" }] });
  }

  function removeModuleRow(index) {
    setForm({ ...form, modules: form.modules.filter((_, i) => i !== index) });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(validate(form, users)).length > 0) return;

    onRegister({
      role: form.role,
      name: form.name.trim(),
      studentId: form.studentId,
      email: form.email.trim().toLowerCase(),
      password: form.password,
      diploma: form.diploma,
      year: Number(form.year),
      modules: form.role === "tutor" ? form.modules : [],
      bio: form.role === "tutor" ? form.bio.trim() : "",
    });
  }

  const roles = [
    { id: "student", icon: "🎒", title: "Student", text: "Find a senior and book help before your CA." },
    { id: "tutor", icon: "🧑‍🏫", title: "Tutor", text: "Teach modules you aced. Staff approve you first." },
  ];

  return (
    <div className="book-page">
      <div className="page-head">
        <p className="eyebrow">Join PeerTutor RP</p>
        <h1>
          Create your <em>account</em>
        </h1>
        <p className="muted">Sign up as a student to get help, or as a tutor to give it.</p>
      </div>

      <form className="card" onSubmit={handleSubmit} noValidate>
        {errorCount > 0 && (
          <div className="form-alert" role="alert">
            Please fix {errorCount} {errorCount === 1 ? "problem" : "problems"} below.
          </div>
        )}

        <h2 className="card-title">I want to…</h2>
        <div className="role-options" role="radiogroup" aria-label="Account type">
          {roles.map((r) => (
            <label key={r.id} className={form.role === r.id ? "role-option active" : "role-option"}>
              <input type="radio" name="role" value={r.id} checked={form.role === r.id} onChange={() => setField("role", r.id)} />
              <span className="role-icon" aria-hidden="true">
                {r.icon}
              </span>
              <strong>{r.title}</strong>
              <span className="muted small">{r.text}</span>
            </label>
          ))}
        </div>

        <h2 className="card-title" style={{ marginTop: "1.6rem" }}>
          About you
        </h2>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="reg-name">Full name *</label>
            <input id="reg-name" className={errors.name ? "invalid" : ""} value={form.name} onChange={(e) => setField("name", e.target.value)} placeholder="Alex Tan" />
            {errors.name && <span className="error-text">{errors.name}</span>}
          </div>
          <div className="field">
            <label htmlFor="reg-id">Student ID *</label>
            <input
              id="reg-id"
              className={errors.studentId ? "invalid" : ""}
              value={form.studentId}
              maxLength={8}
              inputMode="numeric"
              onChange={(e) => setField("studentId", e.target.value.replace(/\D/g, ""))}
              placeholder="24012345"
            />
            {errors.studentId && <span className="error-text">{errors.studentId}</span>}
          </div>
        </div>

        <div className="field">
          <label htmlFor="reg-email">School email *</label>
          <input id="reg-email" type="email" className={errors.email ? "invalid" : ""} value={form.email} onChange={(e) => setField("email", e.target.value)} placeholder="24012345@myrp.edu.sg" />
          {errors.email ? <span className="error-text">{errors.email}</span> : <span className="hint">Reminders and booking updates go here.</span>}
        </div>

        <div className="field">
          <label htmlFor="reg-password">Password *</label>
          <input id="reg-password" type="password" className={errors.password ? "invalid" : ""} value={form.password} onChange={(e) => setField("password", e.target.value)} />
          {errors.password ? <span className="error-text">{errors.password}</span> : <span className="hint">At least 8 characters. You'll use this to log in.</span>}
        </div>

        <div className="form-grid">
          <div className="field">
            <label htmlFor="reg-diploma">Diploma *</label>
            <select id="reg-diploma" className={errors.diploma ? "invalid" : ""} value={form.diploma} onChange={(e) => setField("diploma", e.target.value)}>
              <option value="">-- Select your diploma --</option>
              {DIPLOMAS.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
            {errors.diploma && <span className="error-text">{errors.diploma}</span>}
          </div>
          <div className="field">
            <label htmlFor="reg-year">Year of study *</label>
            <select id="reg-year" className={errors.year ? "invalid" : ""} value={form.year} onChange={(e) => setField("year", e.target.value)}>
              <option value="">-- Select year --</option>
              <option value="1">Year 1</option>
              <option value="2">Year 2</option>
              <option value="3">Year 3</option>
            </select>
            {errors.year && <span className="error-text">{errors.year}</span>}
          </div>
        </div>

        {form.role === "tutor" && (
          <fieldset className="tutor-fields">
            <legend>Tutor details</legend>

            <div className="field">
              <span className="label">Modules you can teach *</span>
              {form.modules.map((row, i) => (
                <div key={i} className="module-row">
                  <select aria-label={`Module ${i + 1}`} className={errors.modules && !row.code ? "invalid" : ""} value={row.code} onChange={(e) => setModuleRow(i, "code", e.target.value)}>
                    <option value="">-- Select a module --</option>
                    {modules.map((m) => (
                      <option key={m.code} value={m.code}>
                        {m.code} {m.name}
                      </option>
                    ))}
                  </select>
                  <select aria-label={`Grade for module ${i + 1}`} value={row.grade} onChange={(e) => setModuleRow(i, "grade", e.target.value)}>
                    <option value="">Grade</option>
                    {GRADES.map((g) => (
                      <option key={g}>{g}</option>
                    ))}
                  </select>
                  {form.modules.length > 1 && (
                    <button type="button" className="btn btn-link danger" onClick={() => removeModuleRow(i)} aria-label={`Remove module ${i + 1}`}>
                      ✕
                    </button>
                  )}
                </div>
              ))}
              {errors.modules ? <span className="error-text">{errors.modules}</span> : <span className="hint">You need at least {MIN_TUTOR_GRADE} in a module to teach it.</span>}
              {form.modules.length < modules.length && (
                <button type="button" className="btn btn-ghost btn-sm add-row" onClick={addModuleRow}>
                  + Add another module
                </button>
              )}
            </div>

            <div className="field">
              <label htmlFor="reg-bio">Short bio *</label>
              <textarea id="reg-bio" rows="3" className={errors.bio ? "invalid" : ""} value={form.bio} onChange={(e) => setField("bio", e.target.value)} placeholder="How do you like to explain things?" />
              <div className="field-footer">
                {errors.bio ? <span className="error-text">{errors.bio}</span> : <span className="hint">Shown on your tutor card.</span>}
                <span className={form.bio.length > BIO_MAX ? "char-count over" : "char-count"}>
                  {form.bio.length}/{BIO_MAX}
                </span>
              </div>
            </div>

            <p className="notice">Tutor accounts start as Pending. Staff check your grades before you appear in Find a Tutor.</p>
          </fieldset>
        )}

        <label className="checkbox-field agree">
          <input type="checkbox" checked={form.agree} onChange={(e) => setField("agree", e.target.checked)} /> I agree to be respectful and turn up for sessions I book or accept.
        </label>
        {errors.agree && <span className="error-text">{errors.agree}</span>}

        <div className="form-actions">
          <button type="button" className="btn btn-ghost" onClick={() => onNavigate("home")}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            {form.role === "tutor" ? "Apply as tutor" : "Create account"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default RegisterPage;
