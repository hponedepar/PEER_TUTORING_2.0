import { useEffect } from "react";

// Feedback message that pops up after an action and hides itself after 3.5s.
function Toast({ message, type, onClose }) {
  // Run once when the toast appears (App gives each toast a new key).
  useEffect(() => {
    const timer = setTimeout(onClose, 3500);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className={`toast toast-${type}`} role="status">
      <span>{message}</span>
      <button className="toast-close" onClick={onClose} aria-label="Close message">
        &times;
      </button>
    </div>
  );
}

export default Toast;
