// =============================================================================
// HomePage.js – the landing page (comic-style hero, stats and "How it works" steps)
// -----------------------------------------------------------------------------
// Props:
//   onNavigate = function from App.js to switch page, e.g. onNavigate("browse")
// This page has no state: it only shows fixed content.
// =============================================================================
function HomePage({ onNavigate }) {
  // Numbers for the stat cards. Placeholder values: replace with real data.
  const stats = [
    { value: 0, label: "Verified peer tutors" },
    { value: 0, label: "Modules covered" },
    { value: 0, label: "Open slots" },
    { value: 0, label: "Sessions completed" },
  ];

  // The four "How it works" cards. An array of objects, rendered with map() below.
  const steps = [
    { icon: "🔎", title: "Find a tutor", text: "Filter seniors by module and see the grade they scored." },
    { icon: "📅", title: "Book a slot", text: "Pick an open time before your CA." },
    { icon: "🔔", title: "Get reminded", text: "Get a reminder the day before." },
    { icon: "⭐", title: "Rate it", text: "Leave a rating so other juniors know who explains well." },
  ];

  return (
    <div className="home">
      {/* ----- Hero: big title, intro text and the "Find a tutor" button ----- */}
      <section className="hero">
        <div className="hero-meta">
          <span className="hero-caption">Meanwhile, at Republic Polytechnic…</span>
        </div>

        <h1 className="hero-title">
          Learn it from someone who <em>just aced</em> it.
        </h1>

        <div className="hero-bottom">
          <p className="hero-text">Placeholder intro text. Explain what the app does here.</p>
          <div className="hero-actions">
            {/* Arrow function so onNavigate is only called when the button is clicked */}
            <button className="btn btn-primary btn-lg" onClick={() => onNavigate("browse")}>
              Find a tutor <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        {/* Decorative sticker. <br /> is self-closing in JSX (Lesson 3). */}
        <div className="hero-sticker" aria-hidden="true">
          <span>
            Book before
            <br />
            your CA!
          </span>
        </div>
      </section>

      {/* ----- Stat cards: one card per item in `stats` ----- */}
      <section className="stats">
        {stats.map((s) => (
          <div key={s.label} className="stat card">
            <span className="stat-value">{s.value}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </section>

      {/* ----- How it works: one card per item in `steps` ----- */}
      <section>
        <h2 className="section-title">
          How it <em>works</em>
        </h2>
        <div className="steps">
          {/* i is the position in the array (0, 1, 2, 3), used for the step number */}
          {steps.map((step, i) => (
            <div key={step.title} className="step card">
              <span className="step-number">
                {/* padStart adds a leading zero: 1 -> "01" */}
                {String(i + 1).padStart(2, "0")}
                <small>/{String(steps.length).padStart(2, "0")}</small>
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
