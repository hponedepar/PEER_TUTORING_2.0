// =============================================================================
// EmptyState.js – friendly box shown when a list has nothing to display
// (e.g. "No tutors match") or when a page is locked ("Staff only").
// -----------------------------------------------------------------------------
// Props:
//   icon        = emoji at the top (default "📭")
//   title       = heading text
//   message     = optional smaller text under the heading
//   actionLabel = optional button text
//   onAction    = optional function called when the button is clicked
// The button only renders if BOTH actionLabel and onAction are given.
// =============================================================================
function EmptyState({ icon = "📭", title, message, actionLabel, onAction }) {
  return (
    <div className="empty-state">
      <div className="empty-icon">{icon}</div>
      <h3>{title}</h3>

      {/* && operator: only render the <p> when there is a message */}
      {message && <p>{message}</p>}

      {actionLabel && onAction && (
        <button className="btn btn-primary" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export default EmptyState;
