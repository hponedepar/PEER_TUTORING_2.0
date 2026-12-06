// =============================================================================
// ProfilePage.js – one user's profile (Part 1, Member 1)
// -----------------------------------------------------------------------------
// - Anyone can view a tutor's profile (modules, grades, bio and reviews).
// - On your OWN profile you can edit your bio, and a tutor sees the status of
//   their application (Pending / Rejected with the reason / Apply again).
// Props:
//   users         = all users (from App state)
//   modules       = the module list (to show "C304 Cloud Development")
//   userId        = id of the user whose profile to show
//   currentUserId = id of the logged-in user (null when logged out)
//   backPage      = page the Back button returns to: "browse" (default) or "admin"
//   onUpdateUser  = function(id, changes) from App that saves changes to a user
//   onNavigate    = function from App to switch page
//   onToast       = function from App to show a feedback message
// =============================================================================
import { useState } from "react";
import Avatar from "../components/Avatar";
import Stars from "../components/Stars";
import EmptyState from "../components/EmptyState";
import { averageRating, moduleLabel } from "../data/seedData";

// Longest bio allowed (a fixed value, so it lives outside the component).
const BIO_MAX = 300;

// The five star positions, used to draw each review's stars.
const STAR_POSITIONS = [1, 2, 3, 4, 5];

function ProfilePage({ users, modules, userId, currentUserId, backPage = "browse", onUpdateUser, onNavigate, onToast }) {
  // ---------------------------------------------------------------------------
  // STATE (only for the "Edit bio" form)
  // ---------------------------------------------------------------------------
  const [editing, setEditing] = useState(false); // is the Edit bio form open?
  const [bioDraft, setBioDraft] = useState(""); // text in the bio box while editing
  const [bioError, setBioError] = useState(""); // validation message ("" = none)

  // The user to show. filter()[0] gives undefined if nobody has this id.
  const user = users.filter((u) => u.id === userId)[0];

  // Nobody to show (e.g. "My Profile" while logged out): show an empty state instead.
  // This is an early return – conditional rendering with an if statement (Lesson 4).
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

  // ---------------------------------------------------------------------------
  // DERIVED VALUES
  // ---------------------------------------------------------------------------
  const isMine = user.id === currentUserId; // am I looking at my own profile?
  const isTutor = user.role === "tutor";
  const isStaff = user.role === "staff";

  // The small label above the name.
  let roleLabel = "Student";
  if (isStaff) {
    roleLabel = "Staff";
  } else if (isTutor) {
    roleLabel = "Peer tutor";
  }

  // The line under the name. Staff do not have a year or diploma.
  let detailsLine = `Year ${user.year} · ${user.diploma} · Joined ${user.joined}`;
  if (isStaff) {
    detailsLine = `Joined ${user.joined}`;
  }

  // Text for the Back button: staff who came from the Staff Panel go back there.
  let backLabel = "← Back to tutors";
  if (backPage === "admin") {
    backLabel = "← Back to Staff Panel";
  }

  // ---------------------------------------------------------------------------
  // EVENT HANDLERS
  // ---------------------------------------------------------------------------

  // Open the Edit bio form, filled in with the current bio.
  function startEdit() {
    setBioDraft(user.bio);
    setBioError("");
    setEditing(true);
  }

  // Check the new bio, then ask App to save it.
  function saveBio(e) {
    e.preventDefault(); // stop the page from reloading
    const bio = bioDraft.trim();

    if (isTutor && bio.length < 20) {
      setBioError("Tutors need a bio of at least 20 characters.");
      return;
    }
    if (bio.length > BIO_MAX) {
      setBioError(`Keep it under ${BIO_MAX} characters.`);
      return;
    }

    onUpdateUser(user.id, { bio: bio }); // child-to-parent: App updates the users state
    setEditing(false);
    onToast("Profile updated.");
  }

  // A rejected tutor sends their application again (status goes back to Pending).
  function reapply() {
    onUpdateUser(user.id, { status: "Pending", rejectReason: "" });
    onToast("Application sent again. Staff will take another look.", "info");
  }

  // ---------------------------------------------------------------------------
  // WHAT THIS PAGE RENDERS
  // ---------------------------------------------------------------------------
  return (
    <div>
      {/* ----- Top card: avatar, name, badges, details and buttons ----- */}
      <section className="card profile-head">
        <Avatar name={user.name} color={user.color} size="lg" />
        <div className="profile-info">
          <p className="eyebrow">{roleLabel}</p>
          <h1>
            {user.name}{" "}
            {/* Approved tutors get a "Verified" tag; other tutors show their status badge */}
            {isTutor && user.status === "Approved" && <span className="verified">Verified</span>}
            {isTutor && user.status !== "Approved" && (
              <span className={`badge badge-${user.status.toLowerCase()}`}>{user.status}</span>
            )}
          </h1>
          {isTutor && <Stars rating={averageRating(user)} count={user.reviews.length} />}
          <p className="profile-location">{detailsLine}</p>

          {/* Only I can see my email and the Edit bio button */}
          {isMine && <p className="muted small">{user.email}</p>}
          {isMine && !editing && (
            <button className="btn btn-ghost btn-sm" onClick={startEdit}>
              Edit bio
            </button>
          )}
          {!isMine && (
            <button className="btn btn-link" onClick={() => onNavigate(backPage)}>
              {backLabel}
            </button>
          )}
        </div>
      </section>

      {/* ----- Application status notices (only on my own tutor profile) ----- */}
      {isMine && isTutor && user.status === "Pending" && (
        <p className="notice">
          ⏳ Your tutor application is waiting for staff approval. You'll appear in Find a Tutor once approved.
        </p>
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

      {/* ----- Edit bio form (only while editing) ----- */}
      {editing && (
        <form className="card" onSubmit={saveBio} noValidate style={{ marginTop: "1.6rem" }}>
          <h2 className="card-title">Edit bio</h2>
          <div className="field">
            <label htmlFor="profile-bio">Bio</label>
            {/* Controlled textarea: value from state, onChange updates state */}
            <textarea
              id="profile-bio"
              rows="3"
              className={bioError ? "invalid" : ""}
              value={bioDraft}
              onChange={(e) => setBioDraft(e.target.value)}
            />
            <div className="field-footer">
              {/* Show the error if there is one, otherwise a hint */}
              {bioError ? (
                <span className="error-text">{bioError}</span>
              ) : (
                <span className="hint">Tell others how you like to learn or teach.</span>
              )}
              {/* Live character counter. It turns red when the bio is too long. */}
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

      {/* ----- Two cards side by side ----- */}
      <div className="profile-grid" style={{ marginTop: "1.6rem" }}>
        {/* Left card: a tutor's modules, or a student's "About" text */}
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

        {/* Right card: a tutor's bio and reviews, or a "Next step" card for students */}
        <section className="card">
          {isTutor ? (
            // <> </> is a React Fragment: groups elements without adding an extra <div> (Lesson 6)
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
                  {/* Reviews have no id, so the index i is used as the key */}
                  {user.reviews.map((r, i) => (
                    <li key={i} className="review">
                      <div className="review-head">
                        <strong>{r.by}</strong>
                        <span className="stars-icons">
                          {STAR_POSITIONS.map((position) => (position <= r.rating ? "★" : "☆")).join("")}
                        </span>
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
