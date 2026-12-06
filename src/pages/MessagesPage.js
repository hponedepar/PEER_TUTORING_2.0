// MEMBER 2 (Alvin): Messages page (whole file)
// Part of my allocation: Booking, reminders & chat.

import { useState } from "react";

import EmptyState from "../components/EmptyState";
import ConversationList from "../components/ConversationList";
import ChatBox from "../components/ChatBox";

const MESSAGE_LIMIT = 500;

function MessagesPage({ currentUser, users, messages, selectedChatId, onSelectChat, onSend, onNavigate }) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  // ---- helper functions (written first, then used below) ----

  function findUser(id) {
    for (let i = 0; i < users.length; i++) {
      if (users[i].id === id) return users[i];
    }
    return null;
  }

  // Everyone the current user has sent to or received from: one object per person.
  const conversations = [];

  function findConversation(userId) {
    for (let i = 0; i < conversations.length; i++) {
      if (conversations[i].user.id === userId) return conversations[i];
    }
    return null;
  }

  // ---- build the conversation list ----
  // Messages are stored oldest first, so each thread is already in order
  // and the last message added to a conversation is its newest one.
  for (let i = 0; i < messages.length; i++) {
    const m = messages[i];
    let otherId = null;
    if (m.fromId === currentUser.id) otherId = m.toId;
    if (m.toId === currentUser.id) otherId = m.fromId;

    // Only messages I sent or received belong in my list.
    if (otherId !== null) {
      let convo = findConversation(otherId);
      if (convo === null) {
        convo = { user: findUser(otherId), lastMessage: null, unread: 0, thread: [] };
        conversations.push(convo);
      }
      convo.thread.push(m);
      convo.lastMessage = m;
      if (m.toId === currentUser.id && !m.read) convo.unread++;
    }
  }

  // A chat opened from a "Message tutor" button may not have any messages yet.
  if (selectedChatId !== "" && selectedChatId !== currentUser.id && findConversation(selectedChatId) === null) {
    conversations.push({ user: findUser(selectedChatId), lastMessage: null, unread: 0, thread: [] });
  }

  // The open chat, or null until the student picks one.
  const active = findConversation(selectedChatId);

  let totalUnread = 0;
  for (let i = 0; i < conversations.length; i++) {
    totalUnread += conversations[i].unread;
  }

  // ---- event handlers ----

  // Picking a chat: clear the box, then tell App (which opens it and marks it read).
  function handleSelect(userId) {
    setText("");
    setError("");
    onSelectChat(userId);
  }

  function handleTextChange(value) {
    setText(value);
    setError("");
  }

  // Check the message, then ask App to add it.
  function handleSend() {
    if (text === "") {
      setError("Type a message first.");
      return;
    }
    if (text.length > MESSAGE_LIMIT) {
      setError("Messages must be " + MESSAGE_LIMIT + " characters or fewer.");
      return;
    }
    onSend(active.user.id, text);
    setText("");
    setError("");
  }

  // ---- choose what to show ----
  let content;

  if (conversations.length === 0) {
    content = (
      <div>
        <div className="page-head">
          <h1>Messages</h1>
        </div>
        <EmptyState
          icon="💬"
          title="No conversations yet"
          message="Make a booking or message a tutor to start chatting."
          actionLabel="Go to Booking"
          onAction={() => onNavigate("book")}
        />
      </div>
    );
  } else {
    content = (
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
            <ConversationList conversations={conversations} activeId={selectedChatId} currentUserId={currentUser.id} onSelect={handleSelect} />
          </section>

          {active === null ? (
            <section className="card chat-pick">
              <EmptyState icon="💬" title="Pick a conversation" message="Choose someone on the left to read and reply." />
            </section>
          ) : (
            <ChatBox
              otherUser={active.user}
              thread={active.thread}
              currentUserId={currentUser.id}
              text={text}
              error={error}
              limit={MESSAGE_LIMIT}
              onTextChange={handleTextChange}
              onSend={handleSend}
            />
          )}
        </div>
      </div>
    );
  }

  return content;
}

export default MessagesPage;
