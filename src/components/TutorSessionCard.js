import StatusBadge from "./StatusBadge";

// One session card; the dashboard passes the buttons in as children
function TutorSessionCard({ session, children }) {
  return (
    <article className="card session-card">
      <h3>
        {session.topic} <StatusBadge status={session.status} />
      </h3>
      <p>Module: {session.moduleCode}</p>
      <div className="session-actions">{children}</div>
    </article>
  );
}

export default TutorSessionCard;
