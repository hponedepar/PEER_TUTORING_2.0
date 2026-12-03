// Coloured pill for a session status: Requested, Accepted, Completed or Cancelled.
function StatusBadge({ status, label }) {
  return <span className={`badge badge-${status.toLowerCase()}`}>{label ? label : status}</span>;
}

export default StatusBadge;
