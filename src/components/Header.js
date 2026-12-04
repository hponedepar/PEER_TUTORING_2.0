// Top navigation bar with the scrolling ticker, logo and page links.
// `pages` comes from App.js: [{ id, label, badge? }]
// `currentUser` is the logged-in user (or undefined), shown with a Log out button.
function Header({ pages, page, onNavigate, currentUser, onLogout }) {
  const tickerItems = ["Peer tutoring by RP students, for RP students", "Book before your CA"];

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

        {currentUser && (
          <div className="user-switch">
            <span className="user-switch-label">Hi, {currentUser.name}</span>
            <button className="btn btn-ghost btn-sm" onClick={onLogout}>
              Log out
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
