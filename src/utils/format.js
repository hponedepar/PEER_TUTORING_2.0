// Used by the Messages page (ChatBox and ConversationList) to show when a message was sent.
// "2026-11-29T23:02:00" -> "11:02 PM" if today, otherwise "29 Nov"
export function formatMessageTime(isoString) {
  const sent = new Date(isoString);
  const now = new Date();
  if (sent.toDateString() === now.toDateString()) {
    return sent.toLocaleTimeString("en-SG", { hour: "numeric", minute: "2-digit" });
  }
  return sent.toLocaleDateString("en-SG", { day: "numeric", month: "short" });
}
