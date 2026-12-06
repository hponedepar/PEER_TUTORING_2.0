// =============================================================================
// RegisterPage.js – create an account as a Student or a Tutor (Part 1, Member 1)
// -----------------------------------------------------------------------------
// - Every input is a controlled input: its value comes from state and its
//   onChange updates that state (Lesson 10).
// - Tutors also pick the modules they want to teach and the grade they got.
//   Tutor accounts start as "Pending" until staff approve them.
// - Errors only show after the first submit, then update live while the user fixes them.
// Props:
//   users      = all users (to check the student ID / email are not taken)
//   modules    = the module list (for the module dropdowns)
//   onRegister = function from App, called with the new user's details
//   onNavigate = function from App to switch page (for the Cancel button)
// =============================================================================
import { useState } from "react";
import { DIPLOMAS, GRADES, MIN_TUTOR_GRADE, meetsMinGrade } from "../data/seedData";

// ----- Fixed values used by the checks below (they never change, so they are not state) -----
const BIO_MAX = 300;
const BIO_MIN = 20;
const SCHOOL_EMAIL_ENDING = "@myrp.edu.sg";
const DIGITS = "0123456789";
const LETTERS = "abcdefghijklmnopqrstuvwxyz";
const NAME_SYMBOLS = " .'-"; // besides letters, a name may contain spaces, dots, apostrophes and dashes

// The two account types shown as big radio-button cards.
const ROLES = [
  { id: "student", icon: "🎒", title: "Student", text: "Find a senior and book help before your CA." },
  { id: "tutor", icon: "🧑‍🏫", title: "Tutor", text: "Teach modules you aced. Staff approve you first." },
];

// Every field that can have an error. Used to count the errors.
const ERROR_FIELDS = ["name", "studentId", "email", "password", "confirmPassword", "diploma", "year", "modules", "bio", "agree"];

// Keep only the digits of some text, e.g. "24a01-2345" -> "24012345".
// Used so the Student ID box only accepts numbers (like Lesson 8, Activity 3).
function onlyDigits(text) {
  return text
    .split("") // "24a" -> ["2", "4", "a"]
    .filter((ch) => DIGITS.includes(ch)) // -> ["2", "4"]
    .join(""); // -> "24"
}

// true if the name only uses letters and the allowed symbols, and starts with a letter.
function isValidName(name) {
  const lower = name.toLowerCase();
  const badCharacters = lower.split("").filter((ch) => !LETTERS.includes(ch) && !NAME_SYMBOLS.includes(ch));
  return LETTERS.includes(lower[0]) && badCharacters.length === 0;
}

// true if the email looks like "something@myrp.edu.sg" (no spaces, only one @).
function isSchoolEmail(email) {
  return (
    email.endsWith(SCHOOL_EMAIL_ENDING) &&
    email.length > SCHOOL_EMAIL_ENDING.length &&
    !email.includes(" ") &&
    email.split("@").length === 2
  );
}

// -----------------------------------------------------------------------------
// validate(form, users)
// Check every field and return an object like { name: "Enter your full name." }
// with one message for each field that fails. An empty object {} means no errors.
// -----------------------------------------------------------------------------
function validate(form, users) {
  const errors = {};
  const name = form.name.trim();
  const email = form.email.trim().toLowerCase();

  // Full name: 2 to 50 characters, letters and a few symbols only.
  if (!name) {
    errors.name = "Enter your full name.";
  } else if (name.length < 2 || name.length > 50 || !isValidName(name)) {
    errors.name = "Use 2 to 50 letters (spaces, . ' - allowed).";
  }

  // Student ID: exactly 8 digits, and not already used by someone else.
  if (form.studentId.length !== 8) {
    errors.studentId = "Student ID is 8 digits, e.g. 24012345.";
  } else if (users.filter((u) => u.studentId === form.studentId).length > 0) {
    errors.studentId = "This student ID is already registered.";
  }

  // Email: must be an RP student email, and not already used.
  if (!email) {
    errors.email = "Enter your school email.";
  } else if (!isSchoolEmail(email)) {
    errors.email = "Use your RP email ending in @myrp.edu.sg.";
  } else if (users.filter((u) => u.email.toLowerCase() === email).length > 0) {
    errors.email = "This email is already registered.";
  }

  // Password: at least 8 characters.
  if (form.password.length < 8) {
    errors.password = "Password needs at least 8 characters.";
  }

  // Confirm password: must be filled in and match the password exactly (catches typos).
  if (!form.confirmPassword) {
    errors.confirmPassword = "Type your password again.";
  } else if (form.confirmPassword !== form.password) {
    errors.confirmPassword = "Passwords don't match.";
  }

  // Dropdowns must have something picked.
  if (!form.diploma) {
    errors.diploma = "Choose your diploma.";
  }
  if (!form.year) {
    errors.year = "Choose your year of study.";
  }

  // Extra checks for tutors only.
  if (form.role === "tutor") {
    const rows = form.moduleRows;
    const codes = rows.map((r) => r.code);
    // A row is incomplete if its module or grade is still empty.
    const incompleteRows = rows.filter((r) => !r.code || !r.grade);
    // A code is a repeat if it was already seen earlier in the list.
    const repeatedCodes = codes.filter((code, i) => codes.indexOf(code) !== i);
    // Grades lower than the minimum grade.
    const lowGrades = rows.filter((r) => !meetsMinGrade(r.grade));

    if (incompleteRows.length > 0) {
      errors.modules = "Pick a module and the grade you got for every row.";
    } else if (repeatedCodes.length > 0) {
      errors.modules = "Each module can only be listed once.";
    } else if (lowGrades.length > 0) {
      errors.modules = `You need at least ${MIN_TUTOR_GRADE} in a module to tutor it.`;
    }

    const bio = form.bio.trim();
    if (bio.length < BIO_MIN) {
      errors.bio = `Tell juniors about yourself in at least ${BIO_MIN} characters.`;
    } else if (bio.length > BIO_MAX) {
      errors.bio = `Keep it under ${BIO_MAX} characters.`;
    }
  }

  // The code of conduct checkbox must be ticked.
  if (!form.agree) {
    errors.agree = "You need to agree to the code of conduct.";
  }

  return errors;
}

// How many fields in an errors object have a message.
function countErrors(errors) {
  return ERROR_FIELDS.filter((field) => errors[field]).length;
}

function RegisterPage({ users, modules, onRegister, onNavigate }) {
  // ---------------------------------------------------------------------------
  // STATE: one simple piece of state per input (Lesson 9: keep state simple,
  // specific and separated).
  // ---------------------------------------------------------------------------
  const [role, setRole] = useState("student"); // "student" | "tutor"
  const [name, setName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState(""); // the password typed a second time
  const [showPassword, setShowPassword] = useState(false); // "Show password" checkbox
  const [diploma, setDiploma] = useState("");
  const [year, setYear] = useState("");
  // Tutor only: an array of objects, one per module row, e.g. [{ code: "C304", grade: "A" }]
  const [moduleRows, setModuleRows] = useState([{ code: "", grade: "" }]);
  const [bio, setBio] = useState(""); // tutor only
  const [agree, setAgree] = useState(false); // code of conduct checkbox
  const [submitted, setSubmitted] = useState(false); // has the user pressed submit at least once?

  // ---------------------------------------------------------------------------
  // DERIVED VALUES (Lesson 13): worked out every render, not stored in state.
  // ---------------------------------------------------------------------------

  // Put all the inputs into one object so validate() can check them together.
  const form = {
    role: role,
    name: name,
    studentId: studentId,
    email: email,
    password: password,
    confirmPassword: confirmPassword,
    diploma: diploma,
    year: year,
    moduleRows: moduleRows,
    bio: bio,
    agree: agree,
  };

  // Errors only show after the first submit. Before that, use an empty object (no errors).
  let errors = {};
  if (submitted) {
    errors = validate(form, users);
  }
  const errorCount = countErrors(errors);

  // ---------------------------------------------------------------------------
  // EVENT HANDLERS for the tutor's module rows.
  // The rows are an array in state, so we never change it directly. Each handler
  // makes a NEW array with map / filter / spread, using the previous state (Lesson 9).
  // ---------------------------------------------------------------------------

  // Change the module picked in row number `index`.
  function changeRowCode(index, code) {
    setModuleRows((prevRows) => prevRows.map((row, i) => (i === index ? { ...row, code: code } : row)));
  }

  // Change the grade picked in row number `index`.
  function changeRowGrade(index, grade) {
    setModuleRows((prevRows) => prevRows.map((row, i) => (i === index ? { ...row, grade: grade } : row)));
  }

  // Add an empty row at the end.
  function addModuleRow() {
    setModuleRows((prevRows) => [...prevRows, { code: "", grade: "" }]);
  }

  // Remove row number `index` (keep every row whose position is different).
  function removeModuleRow(index) {
    setModuleRows((prevRows) => prevRows.filter((row, i) => i !== index));
  }

  // ---------------------------------------------------------------------------
  // SUBMIT HANDLER (Lesson 11)
  // ---------------------------------------------------------------------------
  function handleSubmit(e) {
    e.preventDefault(); // stop the browser from reloading the page
    setSubmitted(true); // from now on, errors are shown

    // Stop here if anything is wrong. The messages appear on the next render.
    if (countErrors(validate(form, users)) > 0) {
      return;
    }

    // Everything is valid: send a clean copy of the details up to App (child-to-parent).
    onRegister({
      role: role,
      name: name.trim(),
      studentId: studentId,
      email: email.trim().toLowerCase(),
      password: password,
      diploma: diploma,
      year: Number(year), // the <select> gives a string, e.g. "2" -> 2
      modules: role === "tutor" ? moduleRows : [],
      bio: role === "tutor" ? bio.trim() : "",
    });
  }

  // ---------------------------------------------------------------------------
  // WHAT THIS PAGE RENDERS
  // ---------------------------------------------------------------------------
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
        {/* Summary box at the top: "Please fix 3 problems below." */}
        {errorCount > 0 && (
          <div className="form-alert" role="alert">
            Please fix {errorCount} {errorCount === 1 ? "problem" : "problems"} below.
          </div>
        )}

        {/* ----- Step 1: choose Student or Tutor (radio buttons made with map) ----- */}
        <h2 className="card-title">I want to…</h2>
        <div className="role-options" role="radiogroup" aria-label="Account type">
          {ROLES.map((r) => (
            <label key={r.id} className={role === r.id ? "role-option active" : "role-option"}>
              {/* Controlled radio: checked when it matches the role state */}
              <input type="radio" name="role" value={r.id} checked={role === r.id} onChange={() => setRole(r.id)} />
              <span className="role-icon" aria-hidden="true">
                {r.icon}
              </span>
              <strong>{r.title}</strong>
              <span className="muted small">{r.text}</span>
            </label>
          ))}
        </div>

        {/* ----- Step 2: details everyone fills in ----- */}
        <h2 className="card-title" style={{ marginTop: "1.6rem" }}>
          About you
        </h2>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="reg-name">Full name *</label>
            <input
              id="reg-name"
              className={errors.name ? "invalid" : ""}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Alex Tan"
            />
            {/* The error message only renders when there is one (&& operator) */}
            {errors.name && <span className="error-text">{errors.name}</span>}
          </div>
          <div className="field">
            <label htmlFor="reg-id">Student ID *</label>
            <input
              id="reg-id"
              className={errors.studentId ? "invalid" : ""}
              value={studentId}
              maxLength={8}
              inputMode="numeric"
              // Only digits are kept, so letters typed here simply do not appear.
              onChange={(e) => setStudentId(onlyDigits(e.target.value))}
              placeholder="24012345"
            />
            {errors.studentId && <span className="error-text">{errors.studentId}</span>}
          </div>
        </div>

        <div className="field">
          <label htmlFor="reg-email">School email *</label>
          <input
            id="reg-email"
            type="email"
            className={errors.email ? "invalid" : ""}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="24012345@myrp.edu.sg"
          />
          {/* Ternary: show the error if there is one, otherwise a hint */}
          {errors.email ? (
            <span className="error-text">{errors.email}</span>
          ) : (
            <span className="hint">Reminders and booking updates go here.</span>
          )}
        </div>

        <div className="field">
          <label htmlFor="reg-password">Password *</label>
          <input
            id="reg-password"
            // Ternary: plain text when "Show password" is ticked, hidden dots otherwise
            type={showPassword ? "text" : "password"}
            className={errors.password ? "invalid" : ""}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {errors.password ? (
            <span className="error-text">{errors.password}</span>
          ) : (
            <span className="hint">At least 8 characters. You'll use this to log in.</span>
          )}
        </div>

        <div className="field">
          <label htmlFor="reg-confirm-password">Confirm password *</label>
          <input
            id="reg-confirm-password"
            type={showPassword ? "text" : "password"}
            className={errors.confirmPassword ? "invalid" : ""}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          {/* Only shows after the first submit, like the other errors */}
          {errors.confirmPassword && <span className="error-text">{errors.confirmPassword}</span>}
        </div>

        {/* One checkbox shows or hides both password boxes */}
        <label className="checkbox-field">
          <input type="checkbox" checked={showPassword} onChange={(e) => setShowPassword(e.target.checked)} />
          {" "}Show password
        </label>

        <div className="form-grid">
          <div className="field">
            <label htmlFor="reg-diploma">Diploma *</label>
            <select
              id="reg-diploma"
              className={errors.diploma ? "invalid" : ""}
              value={diploma}
              onChange={(e) => setDiploma(e.target.value)}
            >
              <option value="">-- Select your diploma --</option>
              {DIPLOMAS.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
            {errors.diploma && <span className="error-text">{errors.diploma}</span>}
          </div>
          <div className="field">
            <label htmlFor="reg-year">Year of study *</label>
            <select
              id="reg-year"
              className={errors.year ? "invalid" : ""}
              value={year}
              onChange={(e) => setYear(e.target.value)}
            >
              <option value="">-- Select year --</option>
              <option value="1">Year 1</option>
              <option value="2">Year 2</option>
              <option value="3">Year 3</option>
            </select>
            {errors.year && <span className="error-text">{errors.year}</span>}
          </div>
        </div>

        {/* ----- Step 3: tutor details (only rendered when "Tutor" is picked) ----- */}
        {role === "tutor" && (
          <fieldset className="tutor-fields">
            <legend>Tutor details</legend>

            <div className="field">
              <span className="label">Modules you can teach *</span>

              {/* One row (module dropdown + grade dropdown) per item in moduleRows */}
              {moduleRows.map((row, i) => (
                <div key={i} className="module-row">
                  <select
                    aria-label={`Module ${i + 1}`}
                    className={errors.modules && !row.code ? "invalid" : ""}
                    value={row.code}
                    onChange={(e) => changeRowCode(i, e.target.value)}
                  >
                    <option value="">-- Select a module --</option>
                    {modules.map((m) => (
                      <option key={m.code} value={m.code}>
                        {m.code} {m.name}
                      </option>
                    ))}
                  </select>
                  <select
                    aria-label={`Grade for module ${i + 1}`}
                    value={row.grade}
                    onChange={(e) => changeRowGrade(i, e.target.value)}
                  >
                    <option value="">Grade</option>
                    {GRADES.map((g) => (
                      <option key={g}>{g}</option>
                    ))}
                  </select>

                  {/* The ✕ button only shows when there is more than one row */}
                  {moduleRows.length > 1 && (
                    <button
                      type="button"
                      className="btn btn-link danger"
                      onClick={() => removeModuleRow(i)}
                      aria-label={`Remove module ${i + 1}`}
                    >
                      ✕
                    </button>
                  )}
                </div>
              ))}

              {errors.modules ? (
                <span className="error-text">{errors.modules}</span>
              ) : (
                <span className="hint">You need at least {MIN_TUTOR_GRADE} in a module to teach it.</span>
              )}

              {/* Stop adding rows once every module already has a row */}
              {moduleRows.length < modules.length && (
                <button type="button" className="btn btn-ghost btn-sm add-row" onClick={addModuleRow}>
                  + Add another module
                </button>
              )}
            </div>

            <div className="field">
              <label htmlFor="reg-bio">Short bio *</label>
              <textarea
                id="reg-bio"
                rows="3"
                className={errors.bio ? "invalid" : ""}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="How do you like to explain things?"
              />
              <div className="field-footer">
                {errors.bio ? (
                  <span className="error-text">{errors.bio}</span>
                ) : (
                  <span className="hint">Shown on your tutor card.</span>
                )}
                {/* Live character counter, red when over the limit */}
                <span className={bio.length > BIO_MAX ? "char-count over" : "char-count"}>
                  {bio.length}/{BIO_MAX}
                </span>
              </div>
            </div>

            <p className="notice">Tutor accounts start as Pending. Staff check your grades before you appear in Find a Tutor.</p>
          </fieldset>
        )}

        {/* ----- Code of conduct checkbox (controlled with `checked`) ----- */}
        <label className="checkbox-field agree">
          <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
          {" "}I agree to be respectful and turn up for sessions I book or accept.
        </label>
        {errors.agree && <span className="error-text">{errors.agree}</span>}

        {/* ----- Buttons ----- */}
        <div className="form-actions">
          <button type="button" className="btn btn-ghost" onClick={() => onNavigate("home")}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            {role === "tutor" ? "Apply as tutor" : "Create account"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default RegisterPage;
