// =============================================================================
// StatusBadge.js – coloured pill for a status, e.g. Requested, Accepted, Completed.
// -----------------------------------------------------------------------------
// Props:
//   status = the status text. It also picks the colour:
//            "No-show" -> CSS class "badge-no-show" (see index.css)
// =============================================================================
function StatusBadge({ status }) {
  return <span className={`badge badge-${status.toLowerCase()}`}>{status}</span>;
}

export default StatusBadge;
