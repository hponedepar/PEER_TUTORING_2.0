// One session card; the dashboard passes the buttons in as children
function TutorSessionCard({ session, children }) {
  // e.g. "Requested" -> "requested", "No-show" -> "no-show" (matches the CSS class names)
  const statusClass = session.status.toLowerCase();

  return (
    <article className={`card session-card status-${statusClass}`}>
      <div className="session-title-row">
        <h3>{session.topic}</h3>
        <span className={`badge badge-${statusClass}`}>{session.status}</span>
      </div>

      <p className="session-when">
        📅 {session.date} &nbsp;·&nbsp; 🕒 {session.startTime} - {session.endTime}
      </p>

      <div className="session-details">
        <p>
          <span className="detail-label">Student</span> 🎓 {session.studentName}
        </p>
        <p>
          <span className="detail-label">Tutor</span> 🧑‍🏫 {session.tutorName}
        </p>
        <p>
          <span className="detail-label">Module</span> 📘 {session.moduleCode} · {session.moduleName}
        </p>
      </div>

      {/* Only show the student's note if they wrote one */}
      {session.notes !== "" && <p className="session-notes">💬 "{session.notes}"</p>}

      <div className="session-actions">{children}</div>
    </article>
  );
}

export default TutorSessionCard;
