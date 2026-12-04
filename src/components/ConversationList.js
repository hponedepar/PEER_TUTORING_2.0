import Avatar from "./Avatar";
import { formatMessageTime } from "../utils/format";

// Left column of the Messages page: one row per person you've chatted with.
// Props:
//   conversations - [{ user, lastMessage, unread }] already sorted newest first
//   activeId      - id of the open chat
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
                  {c.lastMessage !== null && <span className="muted">{formatMessageTime(c.lastMessage.sentAt)}</span>}
                </span>
                <span className="conversation-preview">{preview}</span>
              </span>
              {c.unread > 0 && (
                <span className="unread-badge" aria-label={c.unread + " unread"}>
                  {c.unread}
                </span>
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export default ConversationList;
