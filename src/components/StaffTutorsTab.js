// =============================================================================
// StaffTutorsTab.js – "Tutors" tab of the Staff Panel (Part 1, Member 1)
// Staff approve or reject tutor applications, and can revoke an approved tutor.
// -----------------------------------------------------------------------------
// Rendered inside AdminPage. Props:
//   users            = all users (from App state). We only use the tutors.
//   onSetTutorStatus = function(id, status, reason) from App that changes a tutor's status
//   onViewProfile    = function(id) from App that opens a tutor's profile
// =============================================================================
import { useState } from "react";
import Avatar from "./Avatar";
import EmptyState from "./EmptyState";

// The filter buttons along the top. Static data, so it lives outside the component.
const FILTERS = ["Pending", "Approved", "Rejected", "All"];

function StaffTutorsTab({ users, onSetTutorStatus, onViewProfile }) {
  // ---------------------------------------------------------------------------
  // STATE (local to this tab – no other component needs it)
  // ---------------------------------------------------------------------------
  const [filter, setFilter] = useState("Pending"); // which filter button is selected
  const [rejectingId, setRejectingId] = useState(null); // id of the tutor whose reason box is open
  const [reason, setReason] = useState(""); // text typed in the reason box (controlled input)
  const [reasonError, setReasonError] = useState(""); // validation message for the reason box

  // ---------------------------------------------------------------------------
  // DERIVED VALUES (worked out from props/state, so no useState needed)
  // ---------------------------------------------------------------------------
  const tutors = users.filter((u) => u.role === "tutor");

  // How many tutors have a status, e.g. countOf("Pending") -> 2. Used in the filter labels.
  function countOf(status) {
    if (status === "All") {
      return tutors.length;
    }
    return tutors.filter((t) => t.status === status).length;
  }

  // The tutors to show in the table for the selected filter.
  let shown = tutors;
  if (filter !== "All") {
    shown = tutors.filter((t) => t.status === filter);
  }

  // ---------------------------------------------------------------------------
  // EVENT HANDLERS
  // ---------------------------------------------------------------------------

  // Open the reason box for one tutor and clear anything typed before.
  function startReject(id) {
    setRejectingId(id);
    setReason("");
    setReasonError("");
  }

  // Check the reason, then tell App to reject the tutor.
  function confirmReject(id) {
    if (reason.trim().length < 5) {
      setReasonError("Give the tutor a short reason (at least 5 characters).");
      return; // stop here: the reason is too short
    }
    onSetTutorStatus(id, "Rejected", reason.trim());
    setRejectingId(null); // close the reason box
  }

  // ---------------------------------------------------------------------------
  // WHAT THIS TAB RENDERS
  // ---------------------------------------------------------------------------
  return (
    <div>
      {/* ----- Filter buttons: Pending (2) · Approved (5) · Rejected (0) · All (7) ----- */}
      <div className="segmented" role="tablist" aria-label="Filter tutors by status">
        {FILTERS.map((f) => (
          <button
            key={f}
            role="tab"
            aria-selected={filter === f}
            className={filter === f ? "segment active" : "segment"}
            onClick={() => setFilter(f)}
          >
            {f} ({countOf(f)})
          </button>
        ))}
      </div>

      {/* ----- Empty state OR the table (ternary operator) ----- */}
      {shown.length === 0 ? (
        <EmptyState
          icon="✅"
          title={`No ${filter.toLowerCase()} tutors`}
          message={filter === "Pending" ? "All caught up. New applications appear here." : "Nothing to show here."}
        />
      ) : (
        <table className="slot-table">
          <thead>
            <tr>
              <th>Tutor</th>
              <th>Modules &amp; grades</th>
              <th>Applied</th>
              <th>Status</th>
              <th className="right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {/* One table row per tutor. The tutor id is the key. */}
            {shown.map((t) => (
              <tr key={t.id}>
                {/* Column 1: avatar, name (click to open profile), student ID and year */}
                <td>
                  <div style={{ display: "flex", gap: "0.6rem", alignItems: "center" }}>
                    <Avatar name={t.name} color={t.color} size="sm" />
                    <div>
                      <button className="btn btn-link" style={{ padding: 0 }} onClick={() => onViewProfile(t.id)}>
                        {t.name}
                      </button>
                      <div className="muted small">
                        {t.studentId} · Year {t.year}
                      </div>
                    </div>
                  </div>
                </td>

                {/* Column 2: each module the tutor wants to teach, with their grade */}
                <td>
                  <ul className="module-tags" style={{ margin: 0 }}>
                    {t.modules.map((m) => (
                      <li key={m.code} className="module-tag">
                        {m.code}
                        <span className="grade">{m.grade}</span>
                      </li>
                    ))}
                  </ul>
                </td>

                {/* Column 3: date the tutor applied */}
                <td className="small">{t.joined}</td>

                {/* Column 4: status badge, plus the reason if the tutor was rejected */}
                <td>
                  <span className={`badge badge-${t.status.toLowerCase()}`}>{t.status}</span>
                  {t.status === "Rejected" && t.rejectReason && <div className="muted small">{t.rejectReason}</div>}
                </td>

                {/* Column 5: action buttons. If this tutor's reason box is open, show it instead. */}
                <td className="right">
                  {rejectingId === t.id ? (
                    <div className="reason-box">
                      <div className="decline-box">
                        {/* Controlled input: value comes from state, onChange updates state (Lesson 10) */}
                        <input
                          aria-label={`Reason for rejecting ${t.name}`}
                          className={reasonError ? "invalid" : ""}
                          value={reason}
                          onChange={(e) => setReason(e.target.value)}
                          placeholder="e.g. Grade could not be verified"
                        />
                        <button className="btn btn-danger btn-sm" onClick={() => confirmReject(t.id)}>
                          Reject
                        </button>
                        <button className="btn btn-ghost btn-sm" onClick={() => setRejectingId(null)}>
                          Cancel
                        </button>
                      </div>
                      {reasonError && <span className="error-text">{reasonError}</span>}
                    </div>
                  ) : (
                    <div style={{ display: "flex", gap: "0.4rem", justifyContent: "flex-end", flexWrap: "wrap" }}>
                      {/* Approve: for Pending and Rejected tutors */}
                      {t.status !== "Approved" && (
                        <button className="btn btn-success btn-sm" onClick={() => onSetTutorStatus(t.id, "Approved")}>
                          Approve
                        </button>
                      )}
                      {/* Reject: for Pending tutors (opens the reason box) */}
                      {t.status === "Pending" && (
                        <button className="btn btn-danger-ghost btn-sm" onClick={() => startReject(t.id)}>
                          Reject
                        </button>
                      )}
                      {/* Revoke: for Approved tutors (also needs a reason) */}
                      {t.status === "Approved" && (
                        <button className="btn btn-danger-ghost btn-sm" onClick={() => startReject(t.id)}>
                          Revoke
                        </button>
                      )}
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default StaffTutorsTab;
