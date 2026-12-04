// Top navigation bar with the scrolling ticker, logo and page links.
// `pages` comes from App.js: [{ id, label, badge? }]
// Member 2: `users` + `currentUserId` + `onSwitchUser` power the "Viewing as" switch (no real login until CA2).
function Header({ pages, page, onNavigate, users, currentUserId, onSwitchUser }) {
  const tickerItems = ["Peer tutoring by RP students, for RP students", "Book before your CA"];

  // Show the role next to each name so it's clear who you are switching to.
  function roleLabel(role) {
    if (role === "tutor") return "Tutor";
    if (role === "admin") return "Staff";
    return "Student";
  }

  return (
    <header className="header">
      <div className="ticker" aria-hidden="true">
        {/* The list is repeated twice so the scroll loops without a gap. */}
        <div className="ticker-track">
          {[...tickerItems, ...tickerItems, ...tickerItems, ...tickerItems].map((item, i) => (
            <span key={i} className="ticker-item">
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="container header-inner">
        <button className="logo" onClick={() => onNavigate("home")}>
          <span className="logo-mark">PT</span>
          <span className="logo-word">
            PeerTutor<em>/RP</em>
          </span>
        </button>

        <nav className="nav">
          {pages.map((link, i) => (
            <button
              key={link.id}
              className={page === link.id ? "nav-link active" : "nav-link"}
              onClick={() => onNavigate(link.id)}
            >
              <span className="nav-index">{String(i + 1).padStart(2, "0")}</span>
              {link.label}
              {link.badge > 0 && <span className="nav-badge">{link.badge}</span>}
            </button>
          ))}
        </nav>

        {users && (
          <div className="user-switch">
            <label className="user-switch-label" htmlFor="user-switch">
              Viewing as
            </label>
            <select id="user-switch" value={currentUserId} onChange={(e) => onSwitchUser(e.target.value)}>
              {users.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name} ({roleLabel(u.role)})
                </option>
              ))}
            </select>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
