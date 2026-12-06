// =============================================================================
// BrowsePage.js – "Find a Tutor" (Part 1, Member 1)
// Lists approved tutors as cards, with a search box, module filter, sorting
// and an "A grades only" checkbox.
// -----------------------------------------------------------------------------
// Props:
//   users         = all users (from App state). Only approved tutors are shown.
//   modules       = the module list (from App state) for the Module dropdown
//   onViewProfile = function(id) from App that opens a tutor's profile
// =============================================================================
import { useState } from "react";
import Avatar from "../components/Avatar";
import Stars from "../components/Stars";
import EmptyState from "../components/EmptyState";
import { averageRating, GRADES } from "../data/seedData";

function BrowsePage({ users, modules, onViewProfile }) {
  // ---------------------------------------------------------------------------
  // STATE: one piece of state per filter control (all controlled inputs)
  // ---------------------------------------------------------------------------
  const [search, setSearch] = useState(""); // text in the search box
  const [moduleCode, setModuleCode] = useState(""); // selected module ("" = all modules)
  const [sortBy, setSortBy] = useState("rating"); // "rating" | "name" | "grade"
  const [topGradeOnly, setTopGradeOnly] = useState(false); // the "A grades only" checkbox

  // ---------------------------------------------------------------------------
  // DERIVED VALUES (Lesson 13): the list on screen is worked out from the
  // props and the filter state every render, so it is NOT stored in state.
  // ---------------------------------------------------------------------------

  // Only approved tutors are visible to students.
  const tutors = users.filter((u) => u.role === "tutor" && u.status === "Approved");

  // The search text, without spaces around it and in lower case.
  const term = search.trim().toLowerCase();

  // Does this tutor match the search text? Checks the name, module codes and module names.
  function matchesSearch(tutor) {
    if (!term) {
      return true; // empty search box: everyone matches
    }
    if (tutor.name.toLowerCase().includes(term)) {
      return true;
    }
    // Keep only the tutor's modules whose code or name contains the search text.
    const matchingModules = tutor.modules.filter((m) => {
      const mod = modules.filter((x) => x.code === m.code)[0]; // full module details
      const nameMatches = mod && mod.name.toLowerCase().includes(term);
      return m.code.toLowerCase().includes(term) || nameMatches;
    });
    return matchingModules.length > 0;
  }

  // Does this tutor teach the selected module?
  function matchesModule(tutor) {
    if (!moduleCode) {
      return true; // "All modules" selected
    }
    return tutor.modules.filter((m) => m.code === moduleCode).length > 0;
  }

  // If "A grades only" is ticked: does the tutor have an A (in the selected module, if one is picked)?
  function matchesGrade(tutor) {
    if (!topGradeOnly) {
      return true;
    }
    const aGrades = tutor.modules.filter((m) => m.grade === "A" && (!moduleCode || m.code === moduleCode));
    return aGrades.length > 0;
  }

  // The tutor's grade position in the selected module (0 = "A", the best).
  function gradePosition(tutor) {
    const mod = tutor.modules.filter((m) => m.code === moduleCode)[0];
    return GRADES.indexOf(mod.grade);
  }

  // Step 1: keep only the tutors that pass all three checks.
  const results = tutors.filter((t) => matchesSearch(t) && matchesModule(t) && matchesGrade(t));

  // Step 2: sort the results. filter() already made a NEW array, so sorting it
  // does not change the users state. sort() puts a before b when the function returns a negative number.
  results.sort((a, b) => {
    if (sortBy === "name") {
      return a.name < b.name ? -1 : 1; // A to Z
    }
    if (sortBy === "grade" && moduleCode) {
      return gradePosition(a) - gradePosition(b); // best grade first
    }
    return averageRating(b) - averageRating(a); // highest rating first
  });

  // ---------------------------------------------------------------------------
  // EVENT HANDLERS
  // ---------------------------------------------------------------------------

  // Change the selected module. "Best grade" sorting only works when a module is
  // picked, so going back to "All modules" also switches the sort back to "Top rated".
  function changeModule(newModuleCode) {
    setModuleCode(newModuleCode);
    if (newModuleCode === "" && sortBy === "grade") {
      setSortBy("rating");
    }
  }

  // Put every filter back to its starting value.
  function clearFilters() {
    setSearch("");
    setModuleCode("");
    setSortBy("rating");
    setTopGradeOnly(false);
  }

  // ---------------------------------------------------------------------------
  // WHAT THIS PAGE RENDERS
  // ---------------------------------------------------------------------------
  return (
    <div>
      <div className="page-head">
        <h1>
          Find a <em>tutor</em>
        </h1>
        <p className="muted">Every tutor here has been checked by staff and scored well in the modules they teach.</p>
      </div>

      {/* ----- Filter bar ----- */}
      <section className="card filter-bar" aria-label="Filter tutors">
        {/* Search box: controlled input (value from state, onChange updates state) */}
        <div className="field">
          <label htmlFor="browse-search">Search</label>
          <input
            id="browse-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Name or module, e.g. C304"
          />
        </div>

        {/* Module dropdown: one <option> per module, made with map() */}
        <div className="field">
          <label htmlFor="browse-module">Module</label>
          <select id="browse-module" value={moduleCode} onChange={(e) => changeModule(e.target.value)}>
            <option value="">All modules</option>
            {modules.map((m) => (
              <option key={m.code} value={m.code}>
                {m.code} {m.name}
              </option>
            ))}
          </select>
        </div>

        {/* Sort dropdown. "Best grade" only works once a module is picked, so it is disabled until then. */}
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

        {/* Checkbox: a controlled checkbox uses `checked` and e.target.checked (true/false) */}
        <label className="checkbox-field">
          <input type="checkbox" checked={topGradeOnly} onChange={(e) => setTopGradeOnly(e.target.checked)} />
          {" "}A grades only
        </label>
      </section>

      <p className="result-count">
        Showing {results.length} of {tutors.length} tutors
      </p>

      {/* ----- Empty state OR the tutor cards (ternary operator) ----- */}
      {results.length === 0 ? (
        <EmptyState
          icon="🔍"
          title="No tutors match"
          message="Try another module or clear the filters."
          actionLabel="Clear filters"
          onAction={clearFilters}
        />
      ) : (
        <div className="tutor-grid">
          {/* One card per tutor. The tutor id is the key. */}
          {results.map((t) => (
            <article key={t.id} className="card tutor-card">
              <div className="tutor-card-top">
                <Avatar name={t.name} color={t.color} />
                <div>
                  <h3 className="tutor-name">
                    {t.name} <span className="verified">Verified</span>
                  </h3>
                  <p className="muted small" style={{ margin: 0 }}>
                    {/* "Diploma in Information Technology" -> "Information Technology" */}
                    Year {t.year} · {t.diploma.replace("Diploma in ", "")}
                  </p>
                  <Stars rating={averageRating(t)} count={t.reviews.length} />
                </div>
              </div>

              {/* Module tags. The selected module is highlighted. */}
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
