// =============================================================================
// LoginPage.js – log in with student ID (or school email) and password (Part 1)
// -----------------------------------------------------------------------------
// There is no backend yet, so we check the details against the users kept in App state.
// Props:
//   users      = all users (from App state)
//   onLogin    = function from App, called with the user who logged in
//   onNavigate = function from App to switch page (for the "Register" button)
// =============================================================================
import { useState } from "react";

function LoginPage({ users, onLogin, onNavigate }) {
  // ---------------------------------------------------------------------------
  // STATE: one piece of state per input (controlled inputs, Lesson 10)
  // ---------------------------------------------------------------------------
  const [idOrEmail, setIdOrEmail] = useState(""); // what is typed in "Student ID or email"
  const [password, setPassword] = useState(""); // what is typed in "Password"
  const [error, setError] = useState(""); // error message to show ("" = no error)
  const [showPassword, setShowPassword] = useState(false); // "Show password" checkbox

  // ---------------------------------------------------------------------------
  // INPUT HANDLERS (Lesson 10: an onChange handler that receives the event "e")
  // Typing again clears the old error, so "Wrong password" does not stay on
  // screen while the user is fixing it.
  // ---------------------------------------------------------------------------
  function handleIdChange(e) {
    setIdOrEmail(e.target.value);
    setError("");
  }

  function handlePasswordChange(e) {
    setPassword(e.target.value);
    setError("");
  }

  // ---------------------------------------------------------------------------
  // SUBMIT HANDLER (Lesson 11: handling submissions)
  // ---------------------------------------------------------------------------
  function handleSubmit(e) {
    // Stop the browser from reloading the page when the form is submitted.
    e.preventDefault();

    // Ignore spaces around the text and capital letters.
    const input = idOrEmail.trim().toLowerCase();

    // Validation 1: both fields must be filled in.
    if (!input || !password) {
      setError("Enter your student ID or email, and your password.");
      return; // stop here
    }

    // Find the user whose student ID OR email matches what was typed.
    // filter() returns an array; [0] is the first match, or undefined if there is none.
    const user = users.filter((u) => u.studentId === input || u.email.toLowerCase() === input)[0];

    // Validation 2: the user must exist and the password must match.
    // Same message for "no such user" and "wrong password", so nobody can guess which accounts exist.
    if (!user || user.password !== password) {
      setError("Wrong student ID/email or password.");
      return;
    }

    // All good: tell App who logged in (child-to-parent communication, Lesson 12).
    onLogin(user);
  }

  // ---------------------------------------------------------------------------
  // WHAT THIS PAGE RENDERS
  // ---------------------------------------------------------------------------
  return (
    <div className="book-page">
      <div className="page-head">
        <p className="eyebrow">Welcome back</p>
        <h1>
          Log <em>in</em>
        </h1>
        <p className="muted">Use your student ID or school email. Staff use their staff email.</p>
      </div>

      {/* onSubmit runs handleSubmit when the form is submitted (Enter key or the Log in button).
          noValidate turns off the browser's own pop-ups so our messages are used instead. */}
      <form className="card" onSubmit={handleSubmit} noValidate>
        {/* Error box only shows when there is an error (&& operator) */}
        {error && (
          <div className="form-alert" role="alert">
            {error}
          </div>
        )}

        <div className="field">
          {/* htmlFor (not "for") links the label to the input in JSX (Lesson 4) */}
          <label htmlFor="login-id">Student ID or email *</label>
          <input
            id="login-id"
            className={error ? "invalid" : ""}
            value={idOrEmail}
            onChange={handleIdChange}
            placeholder="24012345"
          />
        </div>

        <div className="field">
          <label htmlFor="login-password">Password *</label>
          <input
            id="login-password"
            // Ternary: plain text when "Show password" is ticked, hidden dots otherwise
            type={showPassword ? "text" : "password"}
            className={error ? "invalid" : ""}
            value={password}
            onChange={handlePasswordChange}
          />
          <span className="hint">Demo accounts use the password password123.</span>
        </div>

        {/* Controlled checkbox: checked comes from state, onChange updates it */}
        <label className="checkbox-field">
          <input type="checkbox" checked={showPassword} onChange={(e) => setShowPassword(e.target.checked)} />
          {" "}Show password
        </label>

        <div className="form-actions">
          {/* type="button" so this button does NOT submit the form */}
          <button type="button" className="btn btn-ghost" onClick={() => onNavigate("register")}>
            No account? Register
          </button>
          <button type="submit" className="btn btn-primary">
            Log in
          </button>
        </div>
      </form>
    </div>
  );
}

export default LoginPage;
