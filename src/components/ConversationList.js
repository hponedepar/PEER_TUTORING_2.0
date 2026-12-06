// MEMBER 2 (Alvin): chat list used by the Messages page (whole file)
// Part of my allocation: Booking, reminders & chat.

import Avatar from "./Avatar";

// Left column of the Messages page: one row per person you've chatted with.
// Props:
//   conversations - [{ user, lastMessage, unread }]
//   activeId      - id of the open chat ("" if none)
//   currentUserId - to show "You: " in front of your own last message
//   onSelect      - function(userId)
function ConversationList({ conversations, activeId, currentUserId, onSelect }) {
  return (
    <ul className="conversation-list">
      {conversations.map((c) => {
        let preview = "No messages yet. Say hi!";
        if (c.lastMessage !== null) {
          preview = c.lastMessage.fromId === currentUserId ? "You: " + c.lastMessage.text : c.lastMessage.text;
        }

        return (
          <li key={c.user.id}>
            <button className={c.user.id === activeId ? "conversation active" : "conversation"} onClick={() => onSelect(c.user.id)}>
              <Avatar name={c.user.name} size="sm" />
              <span className="conversation-text">
                <span className="conversation-top">
                  <strong>{c.user.name}</strong>
                  {c.lastMessage !== null && <span className="muted">{c.lastMessage.timeLabel}</span>}
                </span>
                <span className="conversation-preview">{preview}</span>
              </span>
              {c.unread > 0 && <span className="unread-badge">{c.unread}</span>}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export default ConversationList;
