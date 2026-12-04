import { useEffect } from "react";

import EmptyState from "../components/EmptyState";
import ConversationList from "../components/ConversationList";
import ChatBox from "../components/ChatBox";

// Messages page (Member 2): chat between students and tutors.
// Props from App.js:
//   currentUser, users, messages - shared data
//   selectedChatId / onSelectChat - which chat is open (kept in App so "Message tutor" buttons can open one)
//   onSend(toId, text)  - adds a message
//   onRead(otherId)     - marks that person's messages to you as read
//   onNavigate(page)
function MessagesPage({ currentUser, users, messages, selectedChatId, onSelectChat, onSend, onRead, onNavigate }) {
  // ---- build the conversation list ----
  // Everyone the current user has sent to or received from, plus the selected person (a brand-new chat).
  const conversations = [];

  function findConversation(userId) {
    for (let i = 0; i < conversations.length; i++) {
      if (conversations[i].user.id === userId) return conversations[i];
    }
    return null;
  }

  function findUser(id) {
    for (let i = 0; i < users.length; i++) {
      if (users[i].id === id) return users[i];
    }
    return null;
  }

  for (let i = 0; i < messages.length; i++) {
    const m = messages[i];
    let otherId = null;
    if (m.fromId === currentUser.id) otherId = m.toId;
    if (m.toId === currentUser.id) otherId = m.fromId;
    if (otherId === null) continue; // not my message

    let convo = findConversation(otherId);
    if (convo === null) {
      convo = { user: findUser(otherId), lastMessage: null, unread: 0, thread: [] };
      conversations.push(convo);
    }
    convo.thread.push(m);
    if (convo.lastMessage === null || m.sentAt > convo.lastMessage.sentAt) convo.lastMessage = m;
    if (m.toId === currentUser.id && !m.read) convo.unread++;
  }

  // A chat opened from a "Message tutor" button may not have any messages yet.
  if (selectedChatId !== "" && selectedChatId !== currentUser.id && findConversation(selectedChatId) === null) {
    conversations.push({ user: findUser(selectedChatId), lastMessage: null, unread: 0, thread: [] });
  }

  // Newest conversation first; empty new chats go to the top.
  conversations.sort((a, b) => {
    const timeA = a.lastMessage === null ? "9999" : a.lastMessage.sentAt;
    const timeB = b.lastMessage === null ? "9999" : b.lastMessage.sentAt;
    return timeA > timeB ? -1 : 1;
  });

  for (let i = 0; i < conversations.length; i++) {
    conversations[i].thread.sort((a, b) => (a.sentAt < b.sentAt ? -1 : 1));
  }

  // Open the selected chat, or the newest one if nothing is selected.
  let active = findConversation(selectedChatId);
  if (active === null && conversations.length > 0) active = conversations[0];
  const activeId = active === null ? "" : active.user.id;
  const activeUnread = active === null ? 0 : active.unread;

  // When an open chat has unread messages, mark them as read.
  useEffect(() => {
    if (activeId !== "" && activeUnread > 0) onRead(activeId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeId, activeUnread]);

  // ---- nothing to show ----
  if (conversations.length === 0) {
    return (
      <div>
        <div className="page-head">
          <h1>Messages</h1>
        </div>
        <EmptyState
          icon="💬"
          title="No conversations yet"
          message="Book a session or message a tutor to start chatting."
          actionLabel="Book a session"
          onAction={() => onNavigate("book")}
        />
      </div>
    );
  }

  let totalUnread = 0;
  for (let i = 0; i < conversations.length; i++) totalUnread += conversations[i].unread;

  return (
    <div>
      <div className="page-head">
        <h1>
          Your <em>messages</em>
        </h1>
        <p className="muted">
          {conversations.length} {conversations.length === 1 ? "conversation" : "conversations"}
          {totalUnread > 0 && " · " + totalUnread + " unread"}
        </p>
      </div>

      <div className="messages-layout">
        <section className="card conversation-panel">
          <ConversationList conversations={conversations} activeId={activeId} currentUserId={currentUser.id} onSelect={onSelectChat} />
        </section>

        <ChatBox otherUser={active.user} thread={active.thread} currentUserId={currentUser.id} onSend={(text) => onSend(activeId, text)} />
      </div>
    </div>
  );
}

export default MessagesPage;
