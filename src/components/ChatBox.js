import { useState, useEffect, useRef } from "react";

import Avatar from "./Avatar";
import { formatMessageTime } from "../utils/format";

const MESSAGE_LIMIT = 500;

// Right column of the Messages page: the chat with one person.
// Props:
//   otherUser     - the person you're chatting with
//   thread        - messages between you two, oldest first
//   currentUserId - to put your own bubbles on the right
//   onSend        - function(text)
function ChatBox({ otherUser, thread, currentUserId, onSend }) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const threadRef = useRef(null);

  const firstName = otherUser.name.split(" ")[0];
  const suggestions = [
    "Hi " + firstName + "! Are you free before my CA?",
    "Could we go through a past paper together?",
    "Is the session online or on campus?",
  ];

  // Scroll to the newest message whenever the thread changes.
  useEffect(() => {
    if (threadRef.current) {
      threadRef.current.scrollTop = threadRef.current.scrollHeight;
    }
  }, [thread.length, otherUser.id]);

  // Clear the box when switching to a different chat.
  useEffect(() => {
    setText("");
    setError("");
  }, [otherUser.id]);

  function send() {
    const trimmed = text.trim();
    if (trimmed === "") {
      setError("Type a message first.");
      return;
    }
    if (trimmed.length > MESSAGE_LIMIT) {
      setError("Messages must be " + MESSAGE_LIMIT + " characters or fewer.");
      return;
    }
    onSend(trimmed);
    setText("");
    setError("");
  }

  function handleSubmit(e) {
    e.preventDefault();
    send();
  }

  // Enter sends, Shift+Enter makes a new line.
  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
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

      <div className="chat-thread" ref={threadRef}>
        {thread.length === 0 && (
          <div className="chat-empty">
            <p className="muted">No messages yet. Try one of these:</p>
            <div className="chat-suggestions">
              {suggestions.map((s) => (
                <button key={s} type="button" className="chip" onClick={() => setText(s)}>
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
                  {formatMessageTime(m.sentAt)}
                  {mine && (m.read ? " · Seen" : " · Sent")}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <form className="chat-form" onSubmit={handleSubmit}>
        <textarea
          rows="2"
          value={text}
          className={error ? "invalid" : ""}
          placeholder={"Message " + firstName + "..."}
          aria-label={"Message " + otherUser.name}
          onChange={(e) => {
            setText(e.target.value);
            if (error) setError("");
          }}
          onKeyDown={handleKeyDown}
        />
        <button type="submit" className="btn btn-primary">
          Send
        </button>
      </form>
      <div className="chat-footer field-footer">
        {error ? <span className="error-text">{error}</span> : <span className="hint">Enter to send · Shift+Enter for a new line</span>}
        <span className={text.length > MESSAGE_LIMIT ? "char-count over" : "char-count"}>
          {text.length}/{MESSAGE_LIMIT}
        </span>
      </div>
    </section>
  );
}

export default ChatBox;
