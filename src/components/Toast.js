// =============================================================================
// Toast.js – the feedback message that pops up after an action
// e.g. "Profile updated." or "You have logged out."
// -----------------------------------------------------------------------------
// App.js decides WHEN a toast shows (it keeps the message in state).
// This component only decides HOW it looks.
// The message stays until the user clicks × or moves to another page
// (App clears the toast whenever the page changes).
//
// Props:
//   message = the text to show
//   type    = "success" | "info" | "error" (picks the colour through the CSS class)
//   onClose = function from App that hides the toast
// =============================================================================
function Toast({ message, type, onClose }) {
  return (
    // Template literal builds the class name, e.g. "toast toast-success"
    <div className={`toast toast-${type}`} role="status">
      <span>{message}</span>

      {/* onClose is a function passed down as a prop (Lesson 6) */}
      <button className="toast-close" onClick={onClose} aria-label="Close message">
        &times;
      </button>
    </div>
  );
}

export default Toast;
