import { useState } from "react";
import Avatar from "./Avatar";
import EmptyState from "./EmptyState";

// Tutors tab of the Staff Panel: staff approve or reject tutor applications.
// Rendered inside StaffPanelPage. Props: users, onSetTutorStatus(id, status, reason), onViewProfile(id)
function StaffTutorsTab({ users, onSetTutorStatus, onViewProfile }) {
  const [filter, setFilter] = useState("Pending");
  const [rejectingId, setRejectingId] = useState(null);
  const [reason, setReason] = useState("");
  const [reasonError, setReasonError] = useState("");

  const tutors = users.filter((u) => u.role === "tutor");
  const filters = ["Pending", "Approved", "Rejected", "All"];
  const countOf = (status) => (status === "All" ? tutors.length : tutors.filter((t) => t.status === status).length);
  const shown = filter === "All" ? tutors : tutors.filter((t) => t.status === filter);

  function startReject(id) {
    setRejectingId(id);
    setReason("");
    setReasonError("");
  }

  function confirmReject(id) {
    if (reason.trim().length < 5) {
      setReasonError("Give the tutor a short reason (at least 5 characters).");
      return;
    }
    onSetTutorStatus(id, "Rejected", reason.trim());
    setRejectingId(null);
  }

  return (
    <div>
      <div className="segmented" role="tablist" aria-label="Filter tutors by status">
        {filters.map((f) => (
          <button key={f} role="tab" aria-selected={filter === f} className={filter === f ? "segment active" : "segment"} onClick={() => setFilter(f)}>
            {f} ({countOf(f)})
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <EmptyState icon="✅" title={`No ${filter.toLowerCase()} tutors`} message={filter === "Pending" ? "All caught up. New applications appear here." : "Nothing to show here."} />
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
            {shown.map((t) => (
              <tr key={t.id}>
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
                <td className="small">{t.joined}</td>
                <td>
                  <span className={`badge badge-${t.status.toLowerCase()}`}>{t.status}</span>
                  {t.status === "Rejected" && t.rejectReason && <div className="muted small">{t.rejectReason}</div>}
                </td>
                <td className="right">
                  {rejectingId === t.id ? (
                    <div className="reason-box">
                      <div className="decline-box">
                        <input
                          aria-label={`Reason for rejecting ${t.name}`}
                          className={reasonError ? "invalid" : ""}
                          value={reason}
                          onChange={(e) => setReason(e.target.value)}
                          placeholder="e.g. Grade could not be verified"
                          autoFocus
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
                      {t.status !== "Approved" && (
                        <button className="btn btn-success btn-sm" onClick={() => onSetTutorStatus(t.id, "Approved")}>
                          Approve
                        </button>
                      )}
                      {t.status === "Pending" && (
                        <button className="btn btn-danger-ghost btn-sm" onClick={() => startReject(t.id)}>
                          Reject
                        </button>
                      )}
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
