import { useState } from "react";
import Avatar from "../components/Avatar";
import Stars from "../components/Stars";
import EmptyState from "../components/EmptyState";
import { averageRating, GRADES } from "../data/seedData";

// Find a Tutor: lists approved tutors with search, module filter and sorting.
function BrowsePage({ users, modules, onViewProfile }) {
  const [search, setSearch] = useState("");
  const [moduleCode, setModuleCode] = useState("");
  const [sortBy, setSortBy] = useState("rating");
  const [topGradeOnly, setTopGradeOnly] = useState(false);

  // Only approved tutors are visible to students.
  const tutors = users.filter((u) => u.role === "tutor" && u.status === "Approved");

  const term = search.trim().toLowerCase();
  const results = tutors
    .filter((t) => {
      const matchesSearch =
        !term ||
        t.name.toLowerCase().includes(term) ||
        t.modules.some((m) => {
          const mod = modules.find((x) => x.code === m.code);
          return m.code.toLowerCase().includes(term) || (mod && mod.name.toLowerCase().includes(term));
        });
      const matchesModule = !moduleCode || t.modules.some((m) => m.code === moduleCode);
      const matchesGrade = !topGradeOnly || t.modules.some((m) => m.grade === "A" && (!moduleCode || m.code === moduleCode));
      return matchesSearch && matchesModule && matchesGrade;
    })
    .sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "grade" && moduleCode) {
        const gradeOf = (t) => GRADES.indexOf(t.modules.find((m) => m.code === moduleCode).grade);
        return gradeOf(a) - gradeOf(b);
      }
      return averageRating(b) - averageRating(a);
    });

  function clearFilters() {
    setSearch("");
    setModuleCode("");
    setSortBy("rating");
    setTopGradeOnly(false);
  }

  return (
    <div>
      <div className="page-head">
        <h1>
          Find a <em>tutor</em>
        </h1>
        <p className="muted">Every tutor here has been checked by staff and scored well in the modules they teach.</p>
      </div>

      <section className="card filter-bar" aria-label="Filter tutors">
        <div className="field">
          <label htmlFor="browse-search">Search</label>
          <input id="browse-search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Name or module, e.g. C304" />
        </div>
        <div className="field">
          <label htmlFor="browse-module">Module</label>
          <select id="browse-module" value={moduleCode} onChange={(e) => setModuleCode(e.target.value)}>
            <option value="">All modules</option>
            {modules.map((m) => (
              <option key={m.code} value={m.code}>
                {m.code} {m.name}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="browse-sort">Sort by</label>
          <select id="browse-sort" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="rating">Top rated</option>
            <option value="name">Name (A–Z)</option>
            <option value="grade" disabled={!moduleCode}>
              Best grade {moduleCode ? "" : "(pick a module)"}
            </option>
          </select>
        </div>
        <label className="checkbox-field">
          <input type="checkbox" checked={topGradeOnly} onChange={(e) => setTopGradeOnly(e.target.checked)} /> A grades only
        </label>
      </section>

      <p className="result-count">
        Showing {results.length} of {tutors.length} tutors
      </p>

      {results.length === 0 ? (
        <EmptyState icon="🔍" title="No tutors match" message="Try another module or clear the filters." actionLabel="Clear filters" onAction={clearFilters} />
      ) : (
        <div className="tutor-grid">
          {results.map((t) => (
            <article key={t.id} className="card tutor-card">
              <div className="tutor-card-top">
                <Avatar name={t.name} color={t.color} />
                <div>
                  <h3 className="tutor-name">
                    {t.name} <span className="verified">Verified</span>
                  </h3>
                  <p className="muted small" style={{ margin: 0 }}>
                    Year {t.year} · {t.diploma.replace("Diploma in ", "")}
                  </p>
                  <Stars rating={averageRating(t)} count={t.reviews.length} />
                </div>
              </div>

              <ul className="module-tags">
                {t.modules.map((m) => (
                  <li key={m.code} className={m.code === moduleCode ? "module-tag highlight" : "module-tag"}>
                    {m.code}
                    <span className="grade">{m.grade}</span>
                  </li>
                ))}
              </ul>

              <p className="tutor-bio">{t.bio}</p>

              <div className="tutor-card-bottom">
                <span className="muted small">Tutoring since {t.joined}</span>
                <button className="btn btn-primary btn-sm" onClick={() => onViewProfile(t.id)}>
                  View profile <span aria-hidden="true">→</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default BrowsePage;
