import Avatar from "./Avatar";
import StatusBadge from "./StatusBadge";
import { formatDate } from "../data/helpers";

// One session, as the STUDENT sees it on My Sessions (Member 3).
// The buttons are different for each tab (Cancel, Rate this session...),
// so My Sessions passes them in as `children`.
function SessionCard({ session, tutor, module, slot, children }) {
  // e.g. "status-completed" gives the coloured strip on the left of the card
  const statusClass = `status-${session.status.toLowerCase()}`;

  return (
    <article className={`card session-card ${statusClass}`}>
      <div className="session-main">
        <Avatar name={tutor ? tutor.name : "?"} size="sm" />
        <div className="session-info">
          <div className="session-title-row">
            <h3>{session.topic}</h3>
            <StatusBadge status={session.status} />
          </div>

          <p className="muted small">
            <strong>{session.moduleCode}</strong> {module ? module.name : ""} &middot; Tutor:{" "}
            {tutor ? tutor.name : "Unknown"}
          </p>

          <p className="session-when">
            📅 {slot ? `${formatDate(slot.date)}, ${slot.startTime} - ${slot.endTime}` : "Slot no longer available"}
          </p>

          {session.notes && <p className="session-notes">"{session.notes}"</p>}

          {session.status === "Requested" && (
            <p className="session-reminder">⏳ Waiting for your tutor to accept.</p>
          )}
          {session.status === "Accepted" && (
            <p className="session-reminder">✅ Confirmed! You'll get a reminder the day before.</p>
          )}
          {session.status === "Cancelled" && session.cancelReason && (
            <p className="session-cancel">{session.cancelReason}</p>
          )}
          {session.status === "No-show" && (
            <p className="session-cancel">You missed this session.</p>
          )}
        </div>
      </div>

      {children && <div className="session-actions">{children}</div>}
    </article>
  );
}

export default SessionCard;