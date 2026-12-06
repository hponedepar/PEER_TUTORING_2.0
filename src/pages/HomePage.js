import { TODAY } from "../data/mockData";
import { formatDate, daysBetween } from "../data/helpers";

// =============================================================================
// HomePage.js – the landing page (comic-style hero, stats and "How it works" steps)
// -----------------------------------------------------------------------------
// Member 3: every number here is DERIVED from App's data, so it updates
// automatically when sessions, slots or CA dates change.
// Member 1: the "Find a tutor" button goes to the Find a Tutor page.
// =============================================================================
function HomePage({ tutorProfiles, modules, slots, sessions, assessments, onNavigate }) {
  // ----- Derived values (L13: compute, don't store in state) -----
  const verifiedTutors = tutorProfiles.filter((p) => p.status === "Approved").length;
  const openSlots = slots.filter((s) => !s.isBooked && s.date >= TODAY).length;
  const completedSessions = sessions.filter((s) => s.status === "Completed").length;

  // Next 4 CAs that haven't happened yet, soonest first.
  // "YYYY-MM-DD" strings can be compared with <, so the earlier date goes first.
  const upcomingCas = assessments
    .filter((a) => a.date >= TODAY)
    .sort((a, b) => (a.date < b.date ? -1 : 1))
    .filter((a, i) => i < 4); // keep only the first 4

  const stats = [
    { value: verifiedTutors, label: "Verified peer tutors" },
    { value: modules.length, label: "Modules covered" },
    { value: openSlots, label: "Open slots" },
    { value: completedSessions, label: "Sessions completed" },
  ];

  const steps = [
    { icon: "🔎", title: "Find a tutor", text: "Filter seniors by module and see the grade they scored." },
    { icon: "📅", title: "Book a slot", text: "Pick an open time before your CA and say which topic you need help with." },
    { icon: "🔔", title: "Get reminded", text: "Your tutor accepts and you get a reminder the day before." },
    { icon: "⭐", title: "Rate it", text: "Leave a rating so other juniors know who explains well." },
  ];

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-meta">
          <span className="hero-caption">Meanwhile, at Republic Polytechnic…</span>
          <span>{formatDate(TODAY)}</span>
        </div>

        <h1 className="hero-title">
          Learn it from someone who <em>just aced</em> it.
        </h1>

        <div className="hero-bottom">
          <p className="hero-text">
            No more asking around in Telegram groups. Find a senior who scored well in the module, see when
            they're free, and book a session before your CA.
          </p>
          <div className="hero-actions">
            {/* Arrow function so onNavigate is only called when the button is clicked */}
            <button className="btn btn-primary btn-lg" onClick={() => onNavigate("browse")}>
              Find a tutor <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        <div className="hero-sticker" aria-hidden="true">
          <span>
            Book before
            <br />
            your CA!
          </span>
        </div>
      </section>

      {upcomingCas.length > 0 && (
        <section className="card ca-strip">
          <h2 className="card-title">Upcoming CAs: get help before these</h2>
          <ul className="ca-list">
            {upcomingCas.map((a) => {
              const days = daysBetween(TODAY, a.date);
              return (
                <li key={a.id}>
                  <strong>{a.moduleCode}</strong> {a.title}
                  <span className="muted small">
                    {formatDate(a.date)} · {days === 0 ? "today" : `in ${days} day${days > 1 ? "s" : ""}`}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <section className="stats">
        {stats.map((s) => (
          <div key={s.label} className="stat card">
            <span className="stat-value">{s.value}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </section>

      <section>
        <h2 className="section-title">
          How it <em>works</em>
        </h2>
        <div className="steps">
          {steps.map((step, i) => (
            <div key={step.title} className="step card">
              <span className="step-number">
                {/* Add a leading zero: 1 -> "01" */}
                {"0" + (i + 1)}
                <small>/{"0" + steps.length}</small>
              </span>
              <span className="step-icon">{step.icon}</span>
              <h3>{step.title}</h3>
              <p className="muted">{step.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default HomePage;