// Example landing page showing the comic hero, stats and step cards.
// Replace the placeholder text and numbers with real data.
function HomePage({ onNavigate }) {
  const stats = [
    { value: 0, label: "Verified peer tutors" },
    { value: 0, label: "Modules covered" },
    { value: 0, label: "Open slots" },
    { value: 0, label: "Sessions completed" },
  ];

  const steps = [
    { icon: "🔎", title: "Find a tutor", text: "Filter seniors by module and see the grade they scored." },
    { icon: "📅", title: "Book a slot", text: "Pick an open time before your CA." },
    { icon: "🔔", title: "Get reminded", text: "Get a reminder the day before." },
    { icon: "⭐", title: "Rate it", text: "Leave a rating so other juniors know who explains well." },
  ];

  return (
    <div className="home">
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
            <button className="btn btn-primary btn-lg" onClick={() => onNavigate("styles")}>
              See the style guide <span aria-hidden="true">→</span>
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
