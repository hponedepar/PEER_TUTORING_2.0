import Avatar from "../components/Avatar";
import StatusBadge from "../components/StatusBadge";
import EmptyState from "../components/EmptyState";

// Reference page: every reusable piece of the comic design system in one place.
// Copy the markup you need into your own page. All styles live in src/index.css.
function StyleGuidePage({ onToast }) {
  const colours = ["--ink", "--paper", "--accent", "--yellow", "--lime", "--sky", "--success", "--danger"];

  return (
    <div>
      <div className="page-head">
        <h1>Style guide</h1>
        <p className="muted">The building blocks of the comic design system. Class names are shown under each one.</p>
      </div>

      <section className="card">
        <h2 className="card-title">Colours</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          {colours.map((c) => (
            <div key={c} style={{ textAlign: "center" }}>
              <div style={{ width: 72, height: 48, background: `var(${c})`, border: "var(--line)", borderRadius: "var(--radius-sm)" }} />
              <code className="small">{c}</code>
            </div>
          ))}
        </div>
      </section>

      <section className="card">
        <h2 className="card-title">Headings</h2>
        <h2 className="section-title">
          Section title with <em>highlight</em>
        </h2>
        <p className="muted small">.section-title, wrap a word in &lt;em&gt; for the highlighter</p>
        <p className="eyebrow">Eyebrow label</p>
        <p className="muted small">.eyebrow · .muted · .small</p>
      </section>

      <section className="card">
        <h2 className="card-title">Buttons</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
          <button className="btn btn-primary">Primary</button>
          <button className="btn btn-ghost">Ghost</button>
          <button className="btn btn-success">Success</button>
          <button className="btn btn-danger">Danger</button>
          <button className="btn btn-danger-ghost">Danger ghost</button>
          <button className="btn btn-primary btn-sm">Small</button>
          <button className="btn btn-primary btn-lg">Large</button>
          <button className="btn btn-link">Link</button>
        </div>
        <p className="muted small">.btn + .btn-primary / -ghost / -success / -danger / -danger-ghost / -link, sizes .btn-sm / .btn-lg</p>
      </section>

      <section className="card">
        <h2 className="card-title">Status badges</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {["Requested", "Accepted", "Completed", "Cancelled"].map((s) => (
            <StatusBadge key={s} status={s} />
          ))}
        </div>
        <p className="muted small">&lt;StatusBadge status="Accepted" /&gt;</p>
      </section>

      <section className="card">
        <h2 className="card-title">Avatars</h2>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <Avatar name="Alex Tan" size="sm" color="#2563eb" />
          <Avatar name="Priya Kumar" size="md" color="#db2777" />
          <Avatar name="Wei Ming" size="lg" color="#059669" />
        </div>
        <p className="muted small">&lt;Avatar name="Alex Tan" size="sm | md | lg" color="#2563eb" /&gt;</p>
      </section>

      <section className="card">
        <h2 className="card-title">Form fields</h2>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="sg-name">Name *</label>
            <input id="sg-name" placeholder="Your name" />
          </div>
          <div className="field">
            <label htmlFor="sg-module">Module *</label>
            <select id="sg-module">
              <option>-- Select a module --</option>
              <option>C304 Cloud Development</option>
            </select>
          </div>
        </div>
        <div className="field">
          <label htmlFor="sg-notes">Notes</label>
          <textarea id="sg-notes" rows="3" placeholder="Anything the tutor should know" />
          <span className="hint">Hint text goes here (.hint)</span>
        </div>
        <label className="checkbox-field">
          <input type="checkbox" /> Remind me by email
        </label>
        <p className="notice">A notice box for warnings (.notice)</p>
        <div className="form-actions">
          <button type="button" className="btn btn-ghost">
            Cancel
          </button>
          <button type="button" className="btn btn-primary" onClick={() => onToast("Saved! This is a toast.")}>
            Submit
          </button>
        </div>
        <p className="muted small">.field · .form-grid (2 columns) · .checkbox-field · .form-actions</p>
      </section>

      <section className="card">
        <h2 className="card-title">Toasts</h2>
        <div style={{ display: "flex", gap: 10 }}>
          <button className="btn btn-success btn-sm" onClick={() => onToast("Success toast")}>
            Success
          </button>
          <button className="btn btn-ghost btn-sm" onClick={() => onToast("Info toast", "info")}>
            Info
          </button>
          <button className="btn btn-danger btn-sm" onClick={() => onToast("Error toast", "error")}>
            Error
          </button>
        </div>
        <p className="muted small">Call showToast(message, "success" | "info" | "error") from App.js</p>
      </section>

      <EmptyState icon="📭" title="Empty state" message="Shown when a list has nothing in it." actionLabel="Do something" onAction={() => onToast("Clicked", "info")} />
    </div>
  );
}

export default StyleGuidePage;
