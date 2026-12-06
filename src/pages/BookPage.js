// MEMBER 2 (Alvin): Booking page (whole file)
// Part of my allocation: Booking, reminders & chat.

import { useState } from "react";

import Avatar from "../components/Avatar";
import EmptyState from "../components/EmptyState";
import SlotPicker from "../components/SlotPicker";
import CaHint from "../components/CaHint";
import { TODAY } from "../data/mockData";
import { formatDate } from "../data/helpers";

const TOPIC_LIMIT = 60;
const NOTES_LIMIT = 200;

// Booking page (Member 2).
// The student picks a tutor, a module and a time slot, adds a topic, notes and reminders, then sends a request.
// Props from App.js:
//   currentUser, users, tutorProfiles, modules, assessments, slots, sessions - shared data
//   selectedTutorId / onSelectTutor - which tutor profile is chosen (kept in App so other pages can set it)
//   onBook(booking)  - creates the session; returns true if it worked
//   onMessage(id)    - opens the Messages page with that user
//   onNavigate(page) - switch page
function BookPage({ currentUser, users, tutorProfiles, modules, assessments, slots, sessions, selectedTutorId, onSelectTutor, onBook, onMessage, onNavigate }) {
  const [moduleCode, setModuleCode] = useState("");
  const [slotId, setSlotId] = useState("");
  const [topic, setTopic] = useState("");
  const [notes, setNotes] = useState("");
  const [remindEmail, setRemindEmail] = useState(true);
  const [remindSms, setRemindSms] = useState(false);
  const [remindTiming, setRemindTiming] = useState("1 day before");

  // Only show errors after the student has pressed "Send request" once.
  const [triedSubmit, setTriedSubmit] = useState(false);
  // The booking that was just made (shows the success screen).
  const [lastBooking, setLastBooking] = useState(null);

  // ---- helper functions (written first, then used below) ----

  // Find one item in a list by its id. Returns null if not found.
  function findById(list, id) {
    for (let i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return null;
  }

  // Find a module by its code, e.g. "C304".
  function findModule(code) {
    for (let i = 0; i < modules.length; i++) {
      if (modules[i].code === code) return modules[i];
    }
    return null;
  }

  // The earliest CA for this module that hasn't happened yet.
  function findNextCa(code) {
    let next = null;
    for (let i = 0; i < assessments.length; i++) {
      const a = assessments[i];
      if (a.moduleCode === code && a.date >= TODAY) {
        if (next === null || a.date < next.date) next = a;
      }
    }
    return next;
  }

  // Does the student already have a session that overlaps this slot?
  // Sessions only store a slotId, so look up each session's slot to get its date and times.
  function findClash(chosenSlot) {
    for (let i = 0; i < sessions.length; i++) {
      const s = sessions[i];
      if (s.studentId === currentUser.id && s.status !== "Cancelled") {
        const sessionSlot = findById(slots, s.slotId);
        if (sessionSlot !== null) {
          const overlaps =
            sessionSlot.date === chosenSlot.date &&
            sessionSlot.startTime < chosenSlot.endTime &&
            chosenSlot.startTime < sessionSlot.endTime;
          if (overlaps) return sessionSlot;
        }
      }
    }
    return null;
  }

  // ---- work out what to show ----

  // Only approved tutors can be booked. Join each profile with its user to get the name.
  const tutorOptions = [];
  for (let i = 0; i < tutorProfiles.length; i++) {
    const profile = tutorProfiles[i];
    if (profile.status === "Approved") {
      tutorOptions.push({ profile: profile, user: findById(users, profile.userId) });
    }
  }

  const tutorProfile = findById(tutorProfiles, selectedTutorId);
  const tutorUser = tutorProfile === null ? null : findById(users, tutorProfile.userId);

  // The tutor's slots from today onwards, earliest first.
  const tutorSlots = [];
  for (let i = 0; i < slots.length; i++) {
    if (slots[i].tutorId === selectedTutorId && slots[i].date >= TODAY) {
      tutorSlots.push(slots[i]);
    }
  }
  tutorSlots.sort((a, b) => (a.date + a.startTime < b.date + b.startTime ? -1 : 1));

  let openSlotCount = 0;
  for (let i = 0; i < tutorSlots.length; i++) {
    if (!tutorSlots[i].isBooked) openSlotCount++;
  }

  const slot = findById(slots, slotId);
  const module = findModule(moduleCode);
  const ca = findNextCa(moduleCode);

  // ---- validation ----

  // Check the form. Returns an object like { slot: "Pick a time slot." } (empty = no problems).
  function validate() {
    const errors = {};
    if (selectedTutorId === "") errors.tutor = "Choose a tutor.";
    if (moduleCode === "") errors.module = "Choose the module you need help with.";
    if (slotId === "") {
      errors.slot = "Pick a time slot.";
    } else if (slot !== null) {
      const clash = findClash(slot);
      if (clash !== null) {
        errors.slot = "You already have a session at " + clash.startTime + " on " + formatDate(clash.date) + ". Pick another slot.";
      }
    }
    if (topic === "") {
      errors.topic = "Tell your tutor what topic you need help with.";
    } else if (topic.length > TOPIC_LIMIT) {
      errors.topic = "Topic must be " + TOPIC_LIMIT + " characters or fewer.";
    }
    if (notes.length > NOTES_LIMIT) errors.notes = "Notes must be " + NOTES_LIMIT + " characters or fewer.";
    return errors;
  }

  // Count how many problems the errors object has (0 = the form is OK).
  function countErrors(errorList) {
    let count = 0;
    if (errorList.tutor) count++;
    if (errorList.module) count++;
    if (errorList.slot) count++;
    if (errorList.topic) count++;
    if (errorList.notes) count++;
    return count;
  }

  // Only check the form after the student has pressed "Send request" once.
  let errors = {};
  if (triedSubmit) errors = validate();
  const errorCount = countErrors(errors);

  // ---- event handlers ----
  function handleTutorChange(newTutorId) {
    onSelectTutor(newTutorId);
    // A different tutor teaches different modules and has different slots, so reset both.
    setModuleCode("");
    setSlotId("");
  }

  function handleSubmit(e) {
    e.preventDefault();
    setTriedSubmit(true);

    // Stop here if there is any problem.
    if (countErrors(validate()) > 0) return;

    const booking = {
      tutorId: selectedTutorId,
      slotId: slotId,
      moduleCode: moduleCode,
      topic: topic,
      notes: notes,
      reminders: { email: remindEmail, sms: remindSms, timing: remindTiming },
    };

    const worked = onBook(booking);
    if (worked) {
      setLastBooking({ ...booking, slot: slot, tutorUser: tutorUser, module: module });
      resetForm();
    }
  }

  function resetForm() {
    setModuleCode("");
    setSlotId("");
    setTopic("");
    setNotes("");
    setRemindEmail(true);
    setRemindSms(false);
    setRemindTiming("1 day before");
    setTriedSubmit(false);
  }

  // ---- choose what to show (like App.js does with "content") ----
  let content;

  if (currentUser.role !== "student") {
    // Only students can book.
    content = (
      <div className="book-page">
        <div className="page-head">
          <h1>
            <em>Booking</em>
          </h1>
        </div>
        <EmptyState
          icon="🎓"
          title="Booking is for students"
          message={"You're viewing as " + currentUser.name + " (" + currentUser.role + "). Switch to a student in the top-right to try booking."}
        />
      </div>
    );
  } else if (lastBooking !== null) {
    // Success screen after booking.
    const b = lastBooking;
    content = (
      <div className="book-page">
        <div className="page-head">
          <h1>
            Request <em>sent!</em>
          </h1>
          <p>{b.tutorUser.name} will accept or decline soon. We'll let you know either way.</p>
        </div>

        <section className="card">
          <h2 className="card-title">Your request</h2>
          <div className="book-with">
            <Avatar name={b.tutorUser.name} size="md" />
            <div>
              <strong>{b.tutorUser.name}</strong>
              <div className="muted small">
                {b.module.code} {b.module.name}
              </div>
            </div>
          </div>
          <div className="summary">
            <strong>{b.topic}</strong>
            <div>
              {formatDate(b.slot.date)}, {b.slot.startTime} – {b.slot.endTime}
            </div>
          </div>
          <p className="session-reminder">{describeReminders(b.reminders)}</p>
          {b.notes !== "" && <p className="session-notes">"{b.notes}"</p>}

          <div className="form-actions">
            <button type="button" className="btn btn-ghost" onClick={() => onMessage(b.tutorUser.id)}>
              Message {b.tutorUser.name}
            </button>
            <button type="button" className="btn btn-primary" onClick={() => setLastBooking(null)}>
              Make another booking
            </button>
          </div>
        </section>
      </div>
    );
  } else {
    // The booking form.
    content = (
      <div className="book-page">
        <div className="page-head">
          <p className="eyebrow">Peer tutoring</p>
          <h1>
            <em>Booking</em>
          </h1>
          <p>Pick a time that works for you. The tutor will confirm it.</p>
        </div>

        <form onSubmit={handleSubmit}>
          {errorCount > 0 && (
            <div className="form-alert">
              Please fix {errorCount === 1 ? "1 problem" : errorCount + " problems"} below.
            </div>
          )}

          {/* ---- 1. tutor + module ---- */}
          <section className="card">
            <h2 className="card-title">1 · Who and what</h2>

            <div className="form-grid">
              <div className="field">
                <label htmlFor="book-tutor">Tutor *</label>
                <select
                  id="book-tutor"
                  value={selectedTutorId}
                  className={errors.tutor ? "invalid" : ""}
                  onChange={(e) => handleTutorChange(e.target.value)}
                >
                  <option value="">-- Select a tutor --</option>
                  {tutorOptions.map((t) => (
                    <option key={t.profile.id} value={t.profile.id}>
                      {t.user.name}
                    </option>
                  ))}
                </select>
                {errors.tutor && <span className="error-text">{errors.tutor}</span>}
              </div>

              <div className="field">
                <label htmlFor="book-module">Module *</label>
                <select
                  id="book-module"
                  value={moduleCode}
                  className={errors.module ? "invalid" : ""}
                  disabled={tutorProfile === null}
                  onChange={(e) => setModuleCode(e.target.value)}
                >
                  <option value="">{tutorProfile === null ? "-- Choose a tutor first --" : "-- Select a module --"}</option>
                  {tutorProfile !== null &&
                    tutorProfile.modulesTaught.map((m) => (
                      <option key={m.moduleCode} value={m.moduleCode}>
                        {m.moduleCode} {findModule(m.moduleCode).name} · {m.grade}
                      </option>
                    ))}
                </select>
                {errors.module && <span className="error-text">{errors.module}</span>}
              </div>
            </div>

            {tutorUser !== null && (
              <div className="book-with">
                <Avatar name={tutorUser.name} size="sm" />
                <div>
                  <strong>{tutorUser.name}</strong> <span className="verified">Approved</span>
                  <div className="muted small">{tutorUser.email}</div>
                </div>
              </div>
            )}

            {moduleCode !== "" && ca !== null && <CaHint ca={ca} slotDate={slot === null ? "" : slot.date} moduleCode={moduleCode} />}
          </section>

          {/* ---- 2. time slot ---- */}
          <section className="card">
            <h2 className="card-title">2 · Pick a slot</h2>

            {tutorUser === null && <p className="muted">Choose a tutor above to see their open slots.</p>}

            {tutorUser !== null && openSlotCount === 0 && (
              <EmptyState
                icon="📅"
                title={"No open slots for " + tutorUser.name}
                message="All their slots are taken right now. Send them a message to ask for another time."
                actionLabel={"Message " + tutorUser.name}
                onAction={() => onMessage(tutorUser.id)}
              />
            )}

            {tutorUser !== null && openSlotCount > 0 && (
              <>
                <p className="result-count">
                  {openSlotCount} open {openSlotCount === 1 ? "slot" : "slots"}
                </p>
                <SlotPicker slots={tutorSlots} selectedSlotId={slotId} caDate={ca === null ? "" : ca.date} onSelect={setSlotId} invalid={errors.slot} />
              </>
            )}
            {errors.slot && <p className="error-text slot-error">{errors.slot}</p>}
          </section>

          {/* ---- 3. topic, notes + reminders ---- */}
          <section className="card">
            <h2 className="card-title">3 · Topic, notes and reminders</h2>

            <div className="field">
              <label htmlFor="book-topic">Topic *</label>
              <input
                id="book-topic"
                value={topic}
                className={errors.topic ? "invalid" : ""}
                placeholder="e.g. React props and state"
                onChange={(e) => setTopic(e.target.value)}
              />
              <div className="field-footer">
                {errors.topic ? <span className="error-text">{errors.topic}</span> : <span className="hint">Shown to your tutor on their dashboard.</span>}
                <span className={topic.length > TOPIC_LIMIT ? "char-count over" : "char-count"}>
                  {topic.length}/{TOPIC_LIMIT}
                </span>
              </div>
            </div>

            <div className="field">
              <label htmlFor="book-notes">Anything else your tutor should know?</label>
              <textarea
                id="book-notes"
                rows="3"
                value={notes}
                className={errors.notes ? "invalid" : ""}
                placeholder="e.g. I keep mixing up props and state"
                onChange={(e) => setNotes(e.target.value)}
              />
              <div className="field-footer">
                {errors.notes ? <span className="error-text">{errors.notes}</span> : <span className="hint">Optional, but it helps your tutor prepare.</span>}
                <span className={notes.length > NOTES_LIMIT ? "char-count over" : "char-count"}>
                  {notes.length}/{NOTES_LIMIT}
                </span>
              </div>
            </div>

            <div className="field">
              <span className="label">Remind me</span>
              <div className="reminder-options">
                <label className="checkbox-field">
                  <input type="checkbox" checked={remindEmail} onChange={(e) => setRemindEmail(e.target.checked)} /> Email ({currentUser.email})
                </label>
                <label className="checkbox-field">
                  <input type="checkbox" checked={remindSms} onChange={(e) => setRemindSms(e.target.checked)} /> SMS
                </label>
              </div>
              {(remindEmail || remindSms) && (
                <select value={remindTiming} onChange={(e) => setRemindTiming(e.target.value)} className="reminder-timing">
                  <option>1 day before</option>
                  <option>3 hours before</option>
                  <option>1 hour before</option>
                </select>
              )}
              {!remindEmail && !remindSms && <span className="hint warn">You won't get any reminder for this session.</span>}
            </div>
          </section>

          {/* ---- summary + submit ---- */}
          {tutorUser !== null && module !== null && slot !== null && (
            <div className="summary">
              <strong>
                {module.code} with {tutorUser.name}
              </strong>
              <div>
                {formatDate(slot.date)}, {slot.startTime} – {slot.endTime}
              </div>
            </div>
          )}

          <div className="form-actions">
            <button type="button" className="btn btn-ghost" onClick={() => onNavigate("home")}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Send request
            </button>
          </div>
        </form>
      </div>
    );
  }

  return content;
}

// "Email + SMS reminder, 1 day before" (or "No reminders")
function describeReminders(reminders) {
  let text = "🔕 No reminders";
  if (reminders.email && reminders.sms) text = "🔔 Email + SMS reminder, " + reminders.timing;
  else if (reminders.email) text = "🔔 Email reminder, " + reminders.timing;
  else if (reminders.sms) text = "🔔 SMS reminder, " + reminders.timing;
  return text;
}

export default BookPage;
