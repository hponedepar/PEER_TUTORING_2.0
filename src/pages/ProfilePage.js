import { useState } from "react";
import Avatar from "../components/Avatar";
import Stars from "../components/Stars";
import EmptyState from "../components/EmptyState";
import { averageRating, moduleLabel } from "../data/seedData";

const BIO_MAX = 300;

// Shows one user's profile. If it is the logged-in user's own profile they can edit their bio.
function ProfilePage({ users, modules, userId, currentUserId, onUpdateUser, onNavigate, onToast }) {
  const [editing, setEditing] = useState(false);
  const [bioDraft, setBioDraft] = useState("");
  const [bioError, setBioError] = useState("");

  const user = users.find((u) => u.id === userId);

  if (!user) {
    return (
      <EmptyState
        icon="🙋"
        title="You're not signed up yet"
        message="Register as a student or tutor to get your own profile."
        actionLabel="Register now"
        onAction={() => onNavigate("register")}
      />
    );
  }

  const isMine = user.id === currentUserId;
  const isTutor = user.role === "tutor";
  const isStaff = user.role === "staff";

  function startEdit() {
    setBioDraft(user.bio);
    setBioError("");
    setEditing(true);
  }

  function saveBio(e) {
    e.preventDefault();
    const bio = bioDraft.trim();
    if (isTutor && bio.length < 20) return setBioError("Tutors need a bio of at least 20 characters.");
    if (bio.length > BIO_MAX) return setBioError(`Keep it under ${BIO_MAX} characters.`);
    onUpdateUser(user.id, { bio });
    setEditing(false);
    onToast("Profile updated.");
  }

  function reapply() {
    onUpdateUser(user.id, { status: "Pending", rejectReason: "" });
    onToast("Application sent again. Staff will take another look.", "info");
  }

  return (
    <div>
      <section className="card profile-head">
        <Avatar name={user.name} color={user.color} size="lg" />
        <div className="profile-info">
          <p className="eyebrow">{isStaff ? "Staff" : isTutor ? "Peer tutor" : "Student"}</p>
          <h1>
            {user.name} {isTutor && user.status === "Approved" && <span className="verified">Verified</span>}
            {isTutor && user.status !== "Approved" && <span className={`badge badge-${user.status.toLowerCase()}`}>{user.status}</span>}
          </h1>
          {isTutor && <Stars rating={averageRating(user)} count={user.reviews.length} />}
          <p className="profile-location">
            {isStaff ? `Joined ${user.joined}` : `Year ${user.year} · ${user.diploma} · Joined ${user.joined}`}
          </p>
          {isMine && <p className="muted small">{user.email}</p>}
          {isMine && !editing && (
            <button className="btn btn-ghost btn-sm" onClick={startEdit}>
              Edit bio
            </button>
          )}
          {!isMine && (
            <button className="btn btn-link" onClick={() => onNavigate("browse")}>
              ← Back to tutors
            </button>
          )}
        </div>
      </section>

      {isMine && isTutor && user.status === "Pending" && (
        <p className="notice">⏳ Your tutor application is waiting for staff approval. You'll appear in Find a Tutor once approved.</p>
      )}
      {isMine && isTutor && user.status === "Rejected" && (
        <div className="notice">
          <strong>Your tutor application was not approved.</strong>
          {user.rejectReason && <p style={{ margin: "0.3rem 0" }}>Reason: {user.rejectReason}</p>}
          <button className="btn btn-primary btn-sm" onClick={reapply}>
            Apply again
          </button>
        </div>
      )}

      {editing && (
        <form className="card" onSubmit={saveBio} noValidate style={{ marginTop: "1.6rem" }}>
          <h2 className="card-title">Edit bio</h2>
          <div className="field">
            <label htmlFor="profile-bio">Bio</label>
            <textarea id="profile-bio" rows="3" className={bioError ? "invalid" : ""} value={bioDraft} onChange={(e) => setBioDraft(e.target.value)} />
            <div className="field-footer">
              {bioError ? <span className="error-text">{bioError}</span> : <span className="hint">Tell others how you like to learn or teach.</span>}
              <span className={bioDraft.length > BIO_MAX ? "char-count over" : "char-count"}>
                {bioDraft.length}/{BIO_MAX}
              </span>
            </div>
          </div>
          <div className="form-actions">
            <button type="button" className="btn btn-ghost" onClick={() => setEditing(false)}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save
            </button>
          </div>
        </form>
      )}

      <div className="profile-grid" style={{ marginTop: "1.6rem" }}>
        <section className="card">
          <h2 className="card-title">{isTutor ? "Modules I teach" : "About"}</h2>
          {isTutor ? (
            <ul className="module-list">
              {user.modules.map((m) => (
                <li key={m.code}>
                  <span>{moduleLabel(m.code, modules)}</span>
                  <span className="grade-pill">Grade {m.grade}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted">{user.bio || "No bio yet."}</p>
          )}
        </section>

        <section className="card">
          {isTutor ? (
            <>
              <h2 className="card-title">About me</h2>
              <p>{user.bio}</p>
              <h2 className="card-title" style={{ marginTop: "1rem" }}>
                Reviews
              </h2>
              {user.reviews.length === 0 ? (
                <p className="muted">No reviews yet.</p>
              ) : (
                <ul className="review-list">
                  {user.reviews.map((r, i) => (
                    <li key={i} className="review">
                      <div className="review-head">
                        <strong>{r.by}</strong>
                        <span className="stars-icons">{"★".repeat(r.rating) + "☆".repeat(5 - r.rating)}</span>
                      </div>
                      <p>{r.text}</p>
                      <span className="muted small">{r.date}</span>
                    </li>
                  ))}
                </ul>
              )}
            </>
          ) : (
            <>
              <h2 className="card-title">Next step</h2>
              <p>Find a senior who aced your module and book a session before your CA.</p>
              <button className="btn btn-primary" onClick={() => onNavigate("browse")}>
                Find a tutor <span aria-hidden="true">→</span>
              </button>
            </>
          )}
        </section>
      </div>
    </div>
  );
}

export default ProfilePage;
