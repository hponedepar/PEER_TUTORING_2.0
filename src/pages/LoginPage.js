import { useState } from "react";

// Log in with student ID or school email + password.
// There is no backend yet, so we check against the users kept in App state.
function LoginPage({ users, onLogin, onNavigate }) {
  const [idOrEmail, setIdOrEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const input = idOrEmail.trim().toLowerCase();
    if (!input || !password) return setError("Enter your student ID or email, and your password.");

    const user = users.find((u) => u.studentId === input || u.email.toLowerCase() === input);
    // Same message for "no such user" and "wrong password", so nobody can guess which accounts exist.
    if (!user || user.password !== password) return setError("Wrong student ID/email or password.");

    onLogin(user);
  }

  return (
    <div className="book-page">
      <div className="page-head">
        <p className="eyebrow">Welcome back</p>
        <h1>
          Log <em>in</em>
        </h1>
        <p className="muted">Use your student ID or school email. Staff use their staff email.</p>
      </div>

      <form className="card" onSubmit={handleSubmit} noValidate>
        {error && (
          <div className="form-alert" role="alert">
            {error}
          </div>
        )}

        <div className="field">
          <label htmlFor="login-id">Student ID or email *</label>
          <input id="login-id" className={error ? "invalid" : ""} value={idOrEmail} onChange={(e) => setIdOrEmail(e.target.value)} placeholder="24012345" />
        </div>

        <div className="field">
          <label htmlFor="login-password">Password *</label>
          <input id="login-password" type="password" className={error ? "invalid" : ""} value={password} onChange={(e) => setPassword(e.target.value)} />
          <span className="hint">Demo accounts use the password password123.</span>
        </div>

        <div className="form-actions">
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
