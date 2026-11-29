// Coloured pill for a session status: Requested, Accepted, Completed or Cancelled.
function StatusBadge({ status }) {
  return <span className={`badge badge-${status.toLowerCase()}`}>{status}</span>;
}

export default StatusBadge;
