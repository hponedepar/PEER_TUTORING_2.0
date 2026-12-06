// MEMBER 2 (Alvin): CA timing hint used by the Booking page (whole file)
// Part of my allocation: Booking, reminders & chat.

import { formatDate } from "../data/helpers";

// Tells the student how their chosen slot lines up with the module's next CA.
// Props:
//   ca       - { title, date } of the module's next CA (from the assessments list)
//   slotDate - "YYYY-MM-DD" of the chosen slot, or "" if none picked yet
//   moduleCode
// Dates are "YYYY-MM-DD" text, so comparing them with < and === works like comparing dates.
function CaHint({ ca, slotDate, moduleCode }) {
  const caText = moduleCode + " " + ca.title + " on " + formatDate(ca.date);

  let message;
  if (slotDate === "") {
    message = "📌 " + caText + ". Pick a slot before then.";
  } else if (slotDate < ca.date) {
    message = "✅ Good timing! This session is before " + caText + ".";
  } else if (slotDate === ca.date) {
    message = "⚠️ This session is on the same day as " + caText + ".";
  } else {
    message = "⚠️ This session is after " + caText + ". Pick an earlier slot if you need help for the CA.";
  }

  return <p className="ca-hint">{message}</p>;
}

export default CaHint;
