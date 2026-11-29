import Avatar from "./Avatar";
import StatusBadge from "./StatusBadge";
import { formatDate } from "../data/helpers";

// One session request, as the tutor sees it on the Tutor Dashboard.
// The action buttons (Accept, Decline, Mark as completed...) are different for each
// status, so the dashboard passes them in as `children`.
function TutorSessionCard({ session, student, module, slot, children }) {
  // e.g. "status-no-show" gives the coloured strip on the left of the card
  const statusClass = `status-${session.status.toLowerCase()}`;

  return (
    <article className={`card session-card ${statusClass}`}>
      <div className="session-main">
        <Avatar name={student ? student.name : "?"} color="#475569" size="sm" />
        <div className="session-info">
          <div className="session-title-row">
            <h3>{session.topic}</h3>
            <StatusBadge status={session.status} />
          </div>

          <p className="muted small">
            <strong>{session.moduleCode}</strong> {module ? module.name : ""} &middot; Student:{" "}
            {student ? student.name : "Unknown"}
          </p>

          <p className="session-when">
            📅 {slot ? `${formatDate(slot.date)}, ${slot.startTime} - ${slot.endTime}` : "Slot no longer available"}
          </p>

          {session.notes && <p className="session-notes">“{session.notes}”</p>}

          {session.status === "Cancelled" && session.cancelReason && (
            <p className="session-cancel">{session.cancelReason}</p>
          )}
          {session.status === "No-show" && <p className="session-cancel">Student did not turn up for this session.</p>}

          {session.status === "Accepted" && (
            <p className="session-reminder">
              🔔 {session.lastReminderAt ? `Last reminder sent ${formatDate(session.lastReminderAt)}` : "No reminder sent yet"}
            </p>
          )}
        </div>
      </div>

      {children && <div className="session-actions">{children}</div>}
    </article>
  );
}

export default TutorSessionCard;
