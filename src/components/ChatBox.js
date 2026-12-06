// MEMBER 2 (Alvin): chat window used by the Messages page (whole file)
// Part of my allocation: Booking, reminders & chat.

import Avatar from "./Avatar";

// Right column of the Messages page: the chat with one person.
// The text and error live in MessagesPage, so this component only shows them and reports changes.
// Props:
//   otherUser     - the person you're chatting with
//   thread        - messages between you two, oldest first
//   currentUserId - to put your own bubbles on the right
//   text, error   - what is typed and its error message ("" if none)
//   limit         - most characters allowed
//   onTextChange  - function(newText)
//   onSend        - function() called when the form is submitted
function ChatBox({ otherUser, thread, currentUserId, text, error, limit, onTextChange, onSend }) {
  const suggestions = [
    "Hi " + otherUser.name + "! Are you free before my CA?",
    "Could we go through a past paper together?",
    "Is the session online or on campus?",
  ];

  // Pressing Enter in the input, or clicking Send, submits the form.
  function handleSubmit(e) {
    e.preventDefault();
    onSend();
  }

  function roleLabel(user) {
    if (user.role === "tutor") return "Peer tutor · " + user.email;
    if (user.role === "admin") return "RP staff · " + user.email;
    return "Student · " + user.email;
  }

  return (
    <section className="card chat-box">
      <div className="chat-head">
        <Avatar name={otherUser.name} size="sm" />
        <div>
          <h2 className="chat-name">{otherUser.name}</h2>
          <p className="muted small">{roleLabel(otherUser)}</p>
        </div>
      </div>

      <div className="chat-thread">
        {thread.length === 0 && (
          <div className="chat-empty">
            <p className="muted">No messages yet. Try one of these:</p>
            <div className="chat-suggestions">
              {suggestions.map((s) => (
                <button key={s} type="button" className="chip" onClick={() => onTextChange(s)}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {thread.map((m) => {
          const mine = m.fromId === currentUserId;
          return (
            <div key={m.id} className={mine ? "bubble-row mine" : "bubble-row"}>
              <div className="bubble">
                <p>{m.text}</p>
                <span className="bubble-meta">
                  {m.timeLabel}
                  {mine && (m.read ? " · Seen" : " · Sent")}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <form className="chat-form" onSubmit={handleSubmit}>
        <input
          value={text}
          className={error ? "invalid" : ""}
          placeholder={"Message " + otherUser.name + "..."}
          onChange={(e) => onTextChange(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">
          Send
        </button>
      </form>
      <div className="chat-footer field-footer">
        {error ? <span className="error-text">{error}</span> : <span className="hint">Press Enter or Send</span>}
        <span className={text.length > limit ? "char-count over" : "char-count"}>
          {text.length}/{limit}
        </span>
      </div>
    </section>
  );
}

export default ChatBox;
