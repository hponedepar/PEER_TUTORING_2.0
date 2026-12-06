// =============================================================================
// Header.js – top navigation bar (scrolling ticker, logo and page links)
// -----------------------------------------------------------------------------
// Props (all come from App.js):
//   pages       = the nav links to show: [{ id, label, badge? }]
//   page        = id of the page that is open now (that link is highlighted)
//   onNavigate  = function to call with a page id when a link is clicked
//   currentUser = the logged-in user, or undefined when logged out
//   onLogout    = function to call when "Log out" is clicked
// =============================================================================
function Header({ pages, page, onNavigate, currentUser, onLogout }) {
  // Text that scrolls across the top of the page.
  const tickerItems = ["Peer tutoring by RP students, for RP students", "Book before your CA"];

  // The ticker list is repeated 4 times (spread syntax joins the copies into one array)
  // so the CSS scrolling animation loops without a gap.
  const tickerLoop = [...tickerItems, ...tickerItems, ...tickerItems, ...tickerItems];

  return (
    <header className="header">
      {/* ----- Scrolling ticker ----- */}
      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {/* map() turns each string into a <span>. The index i is used as the key. */}
          {tickerLoop.map((item, i) => (
            <span key={i} className="ticker-item">
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="container header-inner">
        {/* ----- Logo: clicking it goes back to the Home page ----- */}
        <button className="logo" onClick={() => onNavigate("home")}>
          <span className="logo-mark">PT</span>
          <span className="logo-word">
            PeerTutor<em>/RP</em>
          </span>
        </button>

        {/* ----- Nav links: one button per page in the `pages` array ----- */}
        <nav className="nav">
          {pages.map((link, i) => (
            <button
              key={link.id}
              // Ternary operator: the open page gets the extra "active" class.
              className={page === link.id ? "nav-link active" : "nav-link"}
              onClick={() => onNavigate(link.id)}
            >
              {/* Small number in front of the link: 1 -> "01", 2 -> "02" */}
              <span className="nav-index">{String(i + 1).padStart(2, "0")}</span>
              {link.label}
              {/* Red badge only when there is something waiting (&& operator) */}
              {link.badge > 0 && <span className="nav-badge">{link.badge}</span>}
            </button>
          ))}
        </nav>

        {/* ----- Logged-in user's name and Log out button (only when logged in) ----- */}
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
